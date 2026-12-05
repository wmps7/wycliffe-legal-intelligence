import {topics, research, language} from './law.mjs';
import {modelEnabled, modelTimeoutMs} from './capabilities.mjs';

const copy = {
  en: {
    jurisdiction: 'Mainland Tanzania',
    title: 'Ask Cliffe about Tanzanian law',
    intro: 'Describe your question and find the relevant Acts, amendments and judgment sources.',
    label: 'Your question',
    placeholder: 'Example: What should I check after losing my job?',
    privacy: 'Leave out names, case numbers and personal details.',
    submit: 'Send',
    'model-label': 'Send this question to the configured AI service if local search finds no match.',
    'results-title': 'Research guide',
    listen: 'Read answer aloud',
    stop: 'Stop reading',
    deadline: 'What is the deadline?',
    reset: 'Start a new question',
    'source-label': 'Sources',
    'topic-label': 'Browse by topic',
    footer: 'Legal research guide. Specific cases require an advocate’s advice.'
  },
  sw: {
    jurisdiction: 'Tanzania Bara',
    title: 'Muulize Cliffe kuhusu sheria za Tanzania',
    intro: 'Andika swali lako ili kupata sheria, marekebisho na vyanzo vya hukumu vinavyohusika.',
    label: 'Swali lako',
    placeholder: 'Mfano: Ni mambo gani niangalie baada ya kufukuzwa kazi?',
    privacy: 'Acha majina, namba za mashauri na taarifa binafsi.',
    submit: 'Tuma',
    'model-label': 'Tuma swali kwa huduma ya AI iwapo utafutaji wa ndani hautapata jibu.',
    'results-title': 'Mwongozo wa utafiti',
    listen: 'Soma jibu kwa sauti',
    stop: 'Acha kusoma',
    deadline: 'Muda gani wa kufungua?',
    reset: 'Anza swali jipya',
    'source-label': 'Vyanzo',
    'topic-label': 'Chagua mada',
    footer: 'Mwongozo wa utafiti wa sheria. Kwa shauri lako, pata ushauri wa wakili.'
  }
};

const get = (id) => document.getElementById(id);
const question = get('question');
const results = get('results');
let lang = 'en';
let last = null;
let languageSelected = false;
let submission = 0;
let context = '';
let displayed = '';
let reading = null;
const speaker = window.speechSynthesis;
get('model-option').hidden = !modelEnabled;

function localVoice() {
  return speaker?.getVoices().find((voice) => voice.localService && voice.lang.toLowerCase().split('-')[0] === lang);
}

function updateListen() {
  const button = get('listen');
  button.hidden = !displayed || !localVoice();
  button.textContent = reading ? copy[lang].stop : copy[lang].listen;
}

function stopReading() {
  if (reading) {
    reading = null;
    speaker.cancel();
  }
  updateListen();
}

speaker?.addEventListener('voiceschanged', updateListen);
get('listen').addEventListener('click', () => {
  if (reading) return stopReading();
  const voice = localVoice();
  if (!voice || !displayed) return;
  const utterance = new SpeechSynthesisUtterance(displayed);
  utterance.lang = voice.lang;
  utterance.voice = voice;
  utterance.onend = utterance.onerror = () => {
    if (reading !== utterance) return;
    reading = null;
    updateListen();
  };
  reading = utterance;
  speaker.speak(utterance);
  updateListen();
});

function render(reply) {
  if (!['conversation','calculation'].includes(reply.kind)) context = reply.topicKeys?.length === 1 ? reply.topicKeys[0] : '';
  get('results-title').textContent = !reply.sources.length ? 'Cliffe' : copy[lang]['results-title'];
  get('source-label').hidden = !reply.sources.length;
  get('sources').hidden = !reply.sources.length;
  displayed = reply.answer;
  stopReading();
  get('follow-up').hidden = !context;
  const choices = get('choices');
  choices.hidden = !reply.choices?.length;
  choices.replaceChildren(...(reply.choices ?? []).map((key) => {
    const topic = topics.find((candidate) => candidate.key === key);
    return topicButton(topic);
  }));
  get('answer').replaceChildren(...reply.answer.split('\n\n').map((paragraph) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    return p;
  }));
  get('sources').replaceChildren(...reply.sources.map(({title, url}) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = title;
    li.append(link);
    return li;
  }));
  results.hidden = false;
}

async function show(input, topic, prior = context) {
  const current = ++submission;
  last = {input, topic, prior};
  const reply = research(input, lang, topic, prior);
  render(reply);
  if (!modelEnabled || !get('model-consent').checked || reply.kind !== 'uncovered' || reply.outsideScope) return;
  try {
    const response = await fetch('./api/research', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question:input, language:lang, consent:true}), signal:AbortSignal.timeout(modelTimeoutMs + 900)
    });
    if (!response.ok) return;
    const assisted = await response.json();
    if (current === submission && assisted.kind === 'research') render(assisted);
  } catch { /* Retain the original research guide. */ }
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  const {placeholder, stop, ...labels} = copy[lang];
  question.placeholder = placeholder;
  for (const [id, text] of Object.entries(labels)) get(id).textContent = text;
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  }
  get('topic-list').replaceChildren(...topics.map(topicButton));
  updateListen();
}

function topicButton(topic) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = topic[lang];
  button.addEventListener('click', () => {
    question.value = topic[lang];
    void show('', topic, '');
    results.scrollIntoView({block: 'nearest'});
  });
  return button;
}

get('deadline').addEventListener('click', () => {
  question.value = copy[lang].deadline;
  void show(question.value, null);
});

get('reset').addEventListener('click', () => {
  submission++;
  context = '';
  last = null;
  displayed = '';
  stopReading();
  question.value = '';
  results.hidden = true;
  question.focus();
});

for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => {
    languageSelected = true;
    setLanguage(button.dataset.lang);
    if (last) show(last.input, last.topic, last.prior);
  });
}
question.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  event.preventDefault();
  if (question.value.trim()) get('form').requestSubmit();
});
get('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = question.value.trim();
  if (!input) return;
  if (!languageSelected) {
    const detected = language(input);
    if (!context || detected === 'sw' || ['conversation','calculation'].includes(research(input, detected).kind)) setLanguage(detected);
  }
  show(input);
});
setLanguage(lang);
