const TANZLII = 'https://tanzlii.org/';
const OAG = 'https://oagmis.oag.go.tz/portal/acts';
const MONTHS = 'January February March April May June July August September October November December'.split(' ');

function decode(text = '') {
  const entities = {amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '};
  return text.replace(/<[^>]*>/g,' ').replace(/&(amp|quot|apos|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi,(all,key) => {
    const code = key.startsWith('#x') ? Number.parseInt(key.slice(2),16) :
      key.startsWith('#') ? Number(key.slice(1)) : 0;
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : (entities[key] ?? all);
  }).replace(/\s+/g,' ').trim();
}

function isoDate(text) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const parts = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(text);
  const month = parts && MONTHS.indexOf(parts[2]) + 1;
  return month ? [parts[3],String(month).padStart(2,'0'),parts[1].padStart(2,'0')].join('-') : '';
}

export function extractTanzLii(html) {
  const rows = [];
  for (const row of html.matchAll(/<tr\b[^>]*class="document-row"[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const link = /<a\s+href="(\/en\/akn\/tz\/[^"]+)"[^>]*\bdata-key-link="document"[^>]*>([\s\S]*?)<\/a>/i.exec(row[1]);
    if (!link) continue;
    const path = link[1];
    const type = path.includes('/judgment/') ? 'judgment' :
      path.includes('/officialGazette/') ? 'gazette' :
      path.includes('/act/gn/') ? 'notice' : path.includes('/act/') ? 'act' : '';
    const title = decode(link[2]);
    if (!type || !title) continue;
    const date = isoDate(decode(/<td\s+class="cell-date[^"]*"[^>]*>([\s\S]*?)<\/td>/i.exec(row[1])?.[1]));
    const reference = decode(/<td\s+class="cell-citation"[^>]*>([\s\S]*?)<\/td>/i.exec(row[1])?.[1]);
    if (date) rows.push({type,title,date,reference,url:new URL(path,TANZLII).href,source:'TanzLII'});
  }
  return rows;
}

export function extractOag(payload) {
  return (Array.isArray(payload?.data) ? payload.data : []).flatMap(row => {
    const id = String(row.id);
    const title = typeof row.shortTitle === 'string' ? decode(row.shortTitle) : '';
    const date = isoDate(String(row.publicationDate || ''));
    if (!/^\d+$/.test(id) || !title || !date) return [];
    return [{
      type:'act',title,date,reference:String(row.enactmentNo || ''),
      commencement:isoDate(String(row.commencementDate || '')),
      url:OAG + '/' + id,source:'Office of the Attorney General'
    }];
  });
}

function order(rows) {
  const seen = new Set();
  return rows.sort((a,b) => b.date.localeCompare(a.date)).filter(item => {
    const ref = item.reference.toLowerCase().replace(/^act\s+/,'');
    const key = item.type === 'act' && ref ? item.type + ':' + ref : item.url;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function loadUpdates(fetcher = fetch) {
  const portal = new URL(OAG + '-ajax');
  portal.search = new URLSearchParams({draw:'1',start:'0',length:'20'});
  const sources = [
    ['oag',portal,async r => extractOag(await r.json())],
    ['tanzlii',TANZLII,async r => extractTanzLii(await r.text())]
  ];
  const results = await Promise.allSettled(sources.map(async ([,url,parse]) => {
    const response = await fetcher(url,{signal:AbortSignal.timeout(9000),cf:{cacheTtlByStatus:{'200-299':600,'400-599':0}}});
    if (!response.ok) throw Error('Source request failed');
    const items = await parse(response);
    if (!items.length) throw Error('Source returned no readable results');
    return items;
  }));
  return {
    fetchedAt:new Date().toISOString(),
    sources:Object.fromEntries(sources.map(([name],i) => [name,results[i].status === 'fulfilled'])),
    items:order(results.flatMap(r => r.status === 'fulfilled' ? r.value : [])).slice(0,50)
  };
}
