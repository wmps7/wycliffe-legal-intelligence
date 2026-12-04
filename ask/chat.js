'use strict';
const get = id => document.getElementById(id);
const form = get('ask');
const question = get('question');
const send = get('send');
const conversation = get('conversation');
const api = window.WYCLIFFE_AI.apiBase.replace(/\/$/, '');
const configured = Boolean(api) || location.hostname.endsWith('.workers.dev');
let pending = false;
let language = 'en';
let assisted = false;
const copy = {
  en: {
    jurisdiction: 'Mainland Tanzania', heading: 'Ask a legal question',
    intro: 'Research cases and legislation. Get a direct answer with links to the authorities.',
    'nav-ask': 'Ask', 'nav-updates': 'Updates', 'nav-sources': 'Sources', 'example-label': 'Try an example', 'privacy-label': 'What to leave out', 'conversation-label': 'Conversation', another: 'Ask another question',
    'question-label': 'Your question', 'mode-label': 'Answer style', send: 'Ask Wycliffe AI',
    clear: 'Clear conversation',
    privacy: 'Use general or anonymised facts. If AI assistance is available, Cloudflare processes your question. Leave out names, contact details and confidential case information.',
    disclaimer: 'For legal research. Check the original authorities before acting or filing.',
    placeholder: 'Describe the legal issue in general terms.', working: 'Searching legal sources…',
    catalog: 'Free source lookup. Answers cover the checked topics, with links to research other questions.', directory: 'Where to check',
    options: ['Automatic', 'Quick answer', 'Full analysis'], sources: 'Authorities cited',
    examples: ['Filing a defence','Choosing the right court','Notice before suing the Government'],
    prompts: ['What is the deadline to file a written statement of defence in an ordinary civil suit in Mainland Tanzania?', 'What facts determine which court hears a contract claim in Mainland Tanzania?', 'When is notice required before suing the Government in Mainland Tanzania?'],
    you: 'You', setup: 'The research server is awaiting activation.',
    connecting: 'Checking the research server…', unavailable: 'The research server is unavailable. Try again later.',
    errors: { access:'Enter the correct pilot access code.', limit:'Too many requests. Try again in a minute.', input:'Enter a legal question using general or anonymised facts.', upstream:'Research is temporarily unavailable. Your question is still in the form.' }
  },
  sw: {
    jurisdiction: 'Tanzania Bara', heading: 'Uliza swali la kisheria',
    intro: 'Tafuta kesi na sheria. Pata jibu lenye viungo vya vyanzo vya sheria.',
    'nav-ask': 'Uliza', 'nav-updates': 'Taarifa mpya', 'nav-sources': 'Vyanzo', 'example-label': 'Jaribu mfano', 'privacy-label': 'Taarifa za kuacha', 'conversation-label': 'Mazungumzo', another: 'Uliza swali lingine',
    'question-label': 'Swali lako', 'mode-label': 'Aina ya jibu', send: 'Uliza Wycliffe AI',
    clear: 'Futa mazungumzo',
    privacy: 'Tumia maelezo ya jumla au ficha utambulisho. Huduma ya AI ikipatikana, Cloudflare itachakata swali lako. Usiweke majina, mawasiliano au taarifa za siri za kesi.',
    disclaimer: 'Kwa utafiti wa kisheria. Hakiki vyanzo kabla ya kuchukua hatua au kuwasilisha nyaraka mahakamani.',
    placeholder: 'Eleza suala la kisheria kwa ujumla.', working: 'Inatafuta vyanzo vya sheria…',
    catalog: 'Utafutaji wa vyanzo bila malipo. Majibu yanahusu mada zilizohakikiwa, pamoja na viungo vya utafiti wa maswali mengine.', directory: 'Mahali pa kuhakiki',
    options: ['Chagua kiotomatiki','Jibu fupi','Uchambuzi kamili'], sources: 'Vyanzo vilivyotajwa',
    examples: ['Kuwasilisha utetezi','Kuchagua mahakama sahihi','Notisi kabla ya kuishtaki Serikali'],
    prompts: ['Muda wa kuwasilisha hati ya utetezi katika shauri la kawaida la madai Tanzania Bara ni upi?', 'Ni mambo gani yanaamua mahakama yenye mamlaka ya kusikiliza madai ya mkataba Tanzania Bara?', 'Notisi inahitajika lini kabla ya kuishtaki Serikali Tanzania Bara?'],
    you: 'Wewe', setup: 'Huduma ya utafiti inasubiri kuanzishwa.',
    connecting: 'Inaangalia kama huduma ya utafiti inapatikana…', unavailable: 'Huduma ya utafiti haipatikani kwa sasa. Jaribu tena baadaye.',
    errors: { access:'Weka msimbo sahihi wa majaribio.', limit:'Maombi ni mengi. Jaribu tena baada ya dakika moja.', input:'Andika swali la kisheria kwa kutumia maelezo ya jumla au kwa kuficha utambulisho.', upstream:'Huduma haipatikani kwa sasa. Swali lako bado lipo kwenye fomu.' }
  }
};

const examples = [...document.querySelectorAll('[data-example]')];
const translated = ['jurisdiction','heading','intro','question-label','mode-label','clear','privacy','disclaimer','nav-ask','nav-updates','nav-sources','example-label','privacy-label','conversation-label'];
function render() {
  const t = copy[language];
  document.documentElement.lang = language;
  translated.forEach(id => get(id).textContent = t[id]);
  get('language').textContent = language === 'en' ? 'Kiswahili' : 'English';
  get('language').setAttribute('aria-label', language === 'en' ? 'Badili lugha iwe Kiswahili' : 'Switch language to English');
  [...get('mode').options].forEach((o,i) => o.textContent = t.options[i]);
  examples.forEach((b,i) => b.textContent = t.examples[i]);
  question.placeholder = t.placeholder;
  send.textContent = pending ? t.working : t.send;
  send.disabled = pending;
  get('availability').hidden = assisted;
  get('availability').textContent = assisted ? '' : t.catalog;
}

function element(tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  return el;
}

function message(role, text, sources = [], kind = '') {
  const card = element('article');
  card.className = role === 'user' ? 'message question' : 'message';
  const t = copy[language];
  card.append(element('h2', role === 'user' ? t.you : 'Wycliffe AI'));
  text.split(/\n\s*\n/).forEach(part => card.append(element('p',part)));
  if (sources.length) {
    const box = element('div');
    box.className = 'sources';
    const list = element('ol');
    sources.forEach(source => {
      const url = new URL(source.url);
      if (url.protocol !== 'https:') return;
      const link = element('a', source.title || url.hostname);
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const item = element('li');
      item.append(link);
      list.append(item);
    });
    box.append(element('strong',kind === 'directory' ? t.directory : t.sources),list);
    card.append(box);
  }
  if (role !== 'user') {
    const again = element('button',t.another);
    again.type = 'button';
    again.className = 'ask-again';
    again.addEventListener('click',() => question.focus());
    card.append(again);
  }
  conversation.append(card);
  return card;
}

async function check() {
  if (!configured) return;
  try {
    const response = await fetch(api + '/api/status', {signal: AbortSignal.timeout(8000)});
    if (!response.ok) throw new Error();
    const config = await response.json();
    assisted = config.ready === true;
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(config.whatsapp || '')) {
      get('whatsapp').href = config.whatsapp;
      get('whatsapp').hidden = false;
    }
  } catch { assisted = false; }
  render();
}

get('language').onclick = () => { language = language === 'en' ? 'sw' : 'en'; get('feedback').textContent = ''; render(); };
examples.forEach((b,i) => b.onclick = () => { question.value = copy[language].prompts[i]; question.focus(); });
get('clear').onclick = () => {
  if (pending) return;
  conversation.replaceChildren();
  get('conversation-panel').hidden = true;
  get('clear').hidden = true;
  get('feedback').textContent = '';
  question.value = '';
  question.focus();
};

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (pending) return;
  const text = question.value.trim();
  if (!text) { question.focus(); return; }
  pending = true;
  get('feedback').textContent = '';
  render();
  try {
    const mode = get('mode').value;
    const local = window.WYCLIFFE_UPDATE_REPLY?.(text,language) || wliFreeAnswer(text,language,mode);
    let result = local;
    if (assisted && local.kind === 'verified') {
      try {
        const response = await fetch(api + '/api/ask', {
          method:'POST', headers:{'Content-Type':'application/json'}, signal:AbortSignal.timeout(18000),
          body:JSON.stringify({question:text, language, mode})
        });
        if (response.ok) result = await response.json();
      } catch { /* The checked notes remain available when the AI quota is exhausted. */ }
    }
    get('conversation-panel').hidden = false;
    message('user',text);
    const answer = message('assistant',result.answer,result.sources,result.kind);
    question.value = '';
    get('clear').hidden = false;
    answer.tabIndex = -1;
    answer.focus();
  } catch (error) {
    const errors = copy[language].errors;
    get('feedback').textContent = errors[error.message] || errors.upstream;
  } finally { pending = false; render(); }
});

function markSection() {
  const links = [...get('section-nav').querySelectorAll('a')];
  const current = links.find(link => link.hash === location.hash) || links[0];
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange',markSection);
markSection();

get('workspace').href = 'https://wmps7.github.io/wycliffe-legal-intelligence/#wycliffe-ai';
render();
check();
