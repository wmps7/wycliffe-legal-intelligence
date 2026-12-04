'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const list = $('update-list');
  const status = $('updates-status');
  const refresh = $('refresh-updates');
  const category = $('update-type');
  const filter = $('filter-updates');
  const more = $('show-updates');
  const worker = window.WYCLIFFE_AI.apiBase.replace(/\/$/,'');
  const routes = { act:'act', notice:'notice', gazette:'gazette', judgment:'judgment' };
  let shown = 8;
  let feed;
  let latest = false;
  let loading = false;
  let unavailable = false;

  const text = () => document.documentElement.lang === 'sw' ? {
    title:'Taarifa mpya za sheria Tanzania', filterLabel:'Chuja taarifa', typeLabel:'Aina ya taarifa', sourcesTitle:'Vyanzo vya utafiti', sourceLabels:['Matangazo ya Mahakama','Sheria ndogo','Orodha ya sheria ya Mwanasheria Mkuu','Kumbukumbu za Gazeti la Serikali'], refresh:'Sasisha', filter:'Tafuta jina au nukuu', more:'Onyesha zaidi',
    loading:'Inakagua vyanzo…', none:'Hakuna taarifa inayolingana.', missing:'Taarifa hazipatikani hapa. Tumia viungo vya vyanzo vilivyo hapa chini.',
    all:'Taarifa zote', act:'Sheria', notice:'Matangazo ya Serikali', gazette:'Magazeti ya Serikali', judgment:'Hukumu',
    live:'Vyanzo vilikaguliwa', partial:'Chanzo kimoja hakipatikani kwa sasa.', snapshot:'Nakala iliyohifadhiwa', effective:'Kuanza kutumika',
    search:'Tafuta sheria au hukumu katika TanzLII', placeholder:'Jina la sheria, nukuu ya kesi au maneno muhimu', submit:'Tafuta TanzLII'
  } : {
    title:'Tanzania legal updates', filterLabel:'Filter updates', typeLabel:'Type of update', sourcesTitle:'Research sources', sourceLabels:['Judiciary announcements','Subsidiary legislation','Attorney General’s Acts catalogue','Gazette archive'], refresh:'Refresh', filter:'Find a title or citation', more:'Show more',
    loading:'Checking sources…', none:'No updates match your filter.', missing:'The feed is unavailable here. Open the source links below.',
    all:'All updates', act:'Acts', notice:'Government Notices', gazette:'Gazettes', judgment:'Judgments',
    live:'Sources checked', partial:'One source is temporarily unavailable.', snapshot:'Saved source listings', effective:'Commencement',
    search:'Search for any statute or judgment on TanzLII', placeholder:'Act title, case citation or legal keywords', submit:'Search TanzLII'
  };

  function safeUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' && !url.username && !url.password && ['tanzlii.org','oagmis.oag.go.tz'].includes(url.host)) return url.href;
    } catch { /* Skip malformed records. */ }
    return '';
  }

  function render() {
    const copy = text();
    $('updates-heading').textContent = copy.title;
    refresh.textContent = copy.refresh;
    $('updates-filter').textContent = copy.filterLabel;
    $('update-type-label').textContent = copy.typeLabel;
    $('sources-heading').textContent = copy.sourcesTitle;
    ['judiciary-source','subsidiary-source','acts-source','gazette-source'].forEach((id,i) => $(id).textContent = copy.sourceLabels[i]);
    refresh.disabled = loading;
    filter.placeholder = copy.filter;
    filter.setAttribute('aria-label',copy.filter);
    more.textContent = copy.more;
    document.querySelector('label[for="authority-query"]').textContent = copy.search;
    $('authority-query').placeholder = copy.placeholder;
    $('authority-submit').textContent = copy.submit;
    for (const option of category.options) option.textContent = copy[option.value];
    if (loading) status.textContent = copy.loading;
    else if (unavailable) status.textContent = copy.missing;
    else if (feed) {
      const checked = new Date(feed.fetchedAt);
      status.textContent = (latest ? copy.live : copy.snapshot) + ' · ' +
        new Intl.DateTimeFormat(document.documentElement.lang === 'sw' ? 'sw-TZ' : 'en-TZ',{dateStyle:'medium',timeStyle:'short',timeZone:'Africa/Dar_es_Salaam'}).format(checked) +
        (latest && Object.values(feed.sources).some(ok => !ok) ? '. ' + copy.partial : '');
    }

    const query = filter.value.trim().toLowerCase();
    const items = (feed?.items || []).filter(item =>
      Object.hasOwn(routes,item.type) && (category.value === 'all' || category.value === item.type) &&
      (item.title + ' ' + item.reference).toLowerCase().includes(query) && safeUrl(item.url));
    list.replaceChildren();
    for (const item of items.slice(0,shown)) {
      const li = document.createElement('li');
      const heading = document.createElement('a');
      heading.href = safeUrl(item.url);
      heading.target = '_blank';
      heading.rel = 'noopener noreferrer';
      heading.textContent = item.title;
      const meta = document.createElement('small');
      meta.textContent = [copy[item.type],item.source,item.reference,item.date,item.commencement && copy.effective + ' ' + item.commencement].filter(Boolean).join(' · ');
      li.append(heading,meta);
      list.append(li);
    }
    if (feed && !items.length) {
      const li = document.createElement('li');
      li.textContent = copy.none;
      list.append(li);
    }
    more.hidden = items.length <= shown;
  }

  async function load() {
    if (loading) return;
    loading = true;
    unavailable = false;
    render();
    for (const url of [worker + '/api/updates','updates-snapshot.json']) {
      try {
        const response = await fetch(url,{signal:AbortSignal.timeout(11000)});
        if (!response.ok) continue;
        const candidate = await response.json();
        if (!Array.isArray(candidate.items) || !candidate.items.length || Number.isNaN(Date.parse(candidate.fetchedAt))) continue;
        feed = candidate;
        latest = url.endsWith('/api/updates');
        break;
      } catch { /* Fall back to the packaged source snapshot. */ }
    }
    unavailable = !feed;
    loading = false;
    render();
  }

  window.WYCLIFFE_UPDATE_REPLY = (question, language) => {
    const topic = question.toLowerCase();
    if (!/\b(?:new|latest|recent|current updates|mapya|mpya|mpya za|karibuni)\b/.test(topic) ||
        !/\b(?:laws?|acts?|legislation|legal|judg\w+|gazettes?|government notices?|sheria|hukumu|matangazo|gazeti|magazeti)\b/.test(topic)) return null;
    if (/\b(?:zanzibar|unguja|pemba)\b/.test(topic)) return null;
    const type = /judg\w+|hukumu/.test(topic) ? 'judgment' :
      /gazett\w+|gazeti|magazeti/.test(topic) ? 'gazette' :
      /government notice|matangazo/.test(topic) ? 'notice' :
      /\b(?:acts?|legislation|laws?|sheria)\b/.test(topic) ? 'act' : '';
    const items = (feed?.items || []).filter(item => (!type || item.type === type) && safeUrl(item.url)).slice(0,5);
    if (!items.length) return null;
    const sw = language === 'sw';
    const lead = latest
      ? (sw ? 'Hizi ni taarifa za karibuni zilizoorodheshwa na vyanzo vilivyokaguliwa.' : 'These are recent listings from the sources checked.')
      : (sw ? 'Hizi ni taarifa katika nakala iliyohifadhiwa. Hakiki taarifa za sasa kwenye chanzo.' : 'These listings come from the saved snapshot. Check the source for newer entries.');
    const rows = items.map((item,i) => (i+1) + '. ' + item.title + ' (' + item.date + ')');
    const dates = sw ? 'Kwa sheria, tarehe ya kuchapishwa inaweza kutofautiana na tarehe ya kuanza kutumika.' :
      'For an Act, the publication date and commencement date may differ.';
    return {answer:[lead,rows.join('\n'),dates].join('\n\n'),sources:items.map(({title,url}) => ({title,url})),kind:'updates'};
  };

  refresh.addEventListener('click',load);
  filter.addEventListener('input',() => {shown = 8; render();});
  category.addEventListener('change',() => {shown = 8; render();});
  more.addEventListener('click',() => {shown += 8; render();});
  $('language').addEventListener('click',render);
  load();
})();
