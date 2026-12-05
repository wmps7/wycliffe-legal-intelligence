import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createHmac} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
import {directory, research, topics} from './public/law.mjs';
import {configuration, createCliffe} from './server.mjs';

const env = {
  WHATSAPP_ENABLED:'1',
  META_APP_SECRET:'example app secret',
  META_VERIFY_TOKEN:'example verify token',
  META_PHONE_NUMBER_ID:'123123',
  META_ACCESS_TOKEN:'example access token',
  META_GRAPH_VERSION:'v25.0',
  CLIFFE_PUBLIC_URL:'https://example.test/'
};

async function serve(app, action) {
  app.listen(0, '127.0.0.1');
  await once(app, 'listening');
  const origin = 'http://127.0.0.1:' + app.address().port;
  try {
    await action(origin);
  } finally {
    const closing = once(app, 'close');
    app.close();
    await closing;
  }
}

test('Mainland scope, reviewed authorities, and language selection', () => {
  assert.equal(topics.length, 14);
  assert.match(research('Nimefukuzwa kazi, nifanye nini?').answer, /Sheria ya Ajira/);
  assert.match(research('What should I check after losing my job?').sources[1].title, /2025/);
  assert.match(research('requirements for a valid contract').answer, /Section 10/);
  assert.equal(research('mkataba wa ardhi ya kijiji').sources[0].title.includes('114'), true);
  for (const topic of topics) assert.deepEqual(research('', 'en', topic).sources, topic.sources);
  assert.equal(research('Land dispute in Zanzibar').kind, 'jurisdiction');
  assert.match(research('criminal appeal procedure').sources[0].title, /Criminal Procedure Act/);
  assert.equal(research('random question').kind, 'uncovered');
  assert.match(directory('Kiswahili'), /Orodha ya vyanzo/);
  assert.match(directory('Ardhi ya kijiji'), /Cap 114/);
  assert.doesNotMatch(directory('I was fired yesterday'), /fair procedure|Employment and Labour Relations Act/);
});

test('prototype strings remain ordinary user input', () => {
  for (const input of ['constructor', '__proto__', 'toString']) assert.match(directory(input), /Send a topic/);
});

test('disabled by default, refuses partial Meta configuration', async () => {
  assert.throws(() => configuration({WHATSAPP_ENABLED:'1'}), /Meta credential/);
  await serve(createCliffe({env:{}}), async (base) => {
    const homepage = await fetch(base);
    assert.match(await homepage.text(), /Ask Cliffe/);
    assert.equal((await fetch(base + '/webhook/whatsapp')).status, 404);
    assert.equal((await fetch(base + '/healthz').then((reply) => reply.json())).whatsappConfigured, false);
  });
});

test('WhatsApp challenge, raw-body authentication, phone filter and deduplication', async () => {
  const sent = [];
  const app = createCliffe({env, databasePath:':memory:', send: async (item) => {
    sent.push(item);
    return new Response('', {status:200});
  }});
  await serve(app, async (base) => {
    const url = base + '/webhook/whatsapp';
    const verified = await fetch(url + '?' + new URLSearchParams({'hub.mode':'subscribe','hub.challenge':'hello','hub.verify_token':env.META_VERIFY_TOKEN}));
    assert.equal(verified.status, 200);
    assert.equal(await verified.text(), 'hello');
    assert.equal((await fetch(url + '?hub.mode=subscribe&hub.challenge=hello&hub.verify_token=no')).status, 403);

    const message = (id, from, body, timestamp = Math.floor(Date.now()/1000)) => ({id:'wamid.'+id, from, text:{body}, timestamp:String(timestamp), type:'text'});
    const entry = (phone_number_id, messages) => ({changes:[{field:'messages',value:{metadata:{phone_number_id},messages}}]});
    const body = JSON.stringify({
      object:'whatsapp_business_account',
      entry:[
        entry('456', [message('other', '255734567891', 'Employment')]),
        entry(env.META_PHONE_NUMBER_ID, [
          message('employ', '255734567892', 'Employment'),
          message('late', '255734567899', 'Land', 10),
          message('talaka', '255734567893', 'Talaka')
        ])
      ]
    });
    const signature = 'sha256=' + createHmac('sha256', env.META_APP_SECRET).update(body).digest('hex');
    const post = (signature) => fetch(url, {method:'POST',body,headers:{'x-hub-signature-256':signature}});
    assert.equal((await post('sha256=0000')).status, 401);
    const replies = await Promise.all([post(signature), post(signature), post(signature)]);
    assert.deepEqual(replies.map(({status}) => status), [200,200,200]);
    for (let count = 0; sent.length < 2 && count < 40; count++) await delay(25);
    assert.equal(sent.length, 2);
    assert.match(sent.find(({recipient}) => recipient.endsWith('92')).reply, /Cap 366/);
    assert.match(sent.find(({recipient}) => recipient.endsWith('93')).reply, /Cap 29/);
    assert.ok(sent.every(({reply}) => reply.includes(env.CLIFFE_PUBLIC_URL)));
  });
});

test('Optional model only routes opt-in questions and never supplies sources', async () => {
  let calls = 0;
  const app = createCliffe({
    env:{CLIFFE_MODEL_URL:'https://example.test/v1/chat/completions', CLIFFE_MODEL_NAME:'demo'},
    classify: async (query) => {calls++; return query.includes('example for model') ? 'contracts' : 'invalid-key';}
  });
  await serve(app, async (base) => {
    const ask = (question, consent) => fetch(base + '/api/research',{
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({question,consent,language:'en'})
    }).then((reply) => reply.json());
    assert.equal((await ask('example for model', false)).kind, 'uncovered');
    assert.equal((await ask('VAT question', true)).kind, 'uncovered');
    assert.equal((await ask('example for model', true)).sources[0].title.includes('345'), true);
    assert.equal((await ask('bad key example', true)).kind, 'uncovered');
    assert.equal(calls, 2);
  });
});

test('handles 100 concurrent public requests on a single instance', async () => {
  await serve(createCliffe({env:{}}), async (base) => {
    const responses = await Promise.all(Array.from({length:100}, () => fetch(base + '/law.mjs').then((reply) => reply.text())));
    assert.ok(responses.every((source) => source.includes('Employment and Labour Relations Act')));
  });
});

test('Daily model budget returns the original answer once spent', async () => {
  let calls = 0;
  const app = createCliffe({
    env:{CLIFFE_MODEL_URL:'http://127.0.0.1:8000/v1/chat/completions', CLIFFE_MODEL_NAME:'local', CLIFFE_MODEL_DAILY_LIMIT:'1'},
    classify: async () => {calls++; return 'contracts';}
  });
  await serve(app, async (base) => {
    const ask = async () => {
      const response = await fetch(base + '/api/research', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({question:'example model question',consent:true})
      });
      return response.json();
    };
    assert.equal((await ask()).kind, 'research');
    assert.equal((await ask()).kind, 'uncovered');
    assert.equal(calls, 1);
  });
});

test('Cliffe replies to common English and Kiswahili conversation', () => {
  for (const [message, expected] of [
    ['hi', /^Hi, I’m Cliffe/],
    ['Hello there!', /^Hi, I’m Cliffe/],
    ['How are you?', /^I’m here/],
    ['I am fine', /^Glad/],
    ['Thanks!', /^You’re welcome/],
    ['Habari!', /^Habari!/],
    ['Niko vizuri', /^Nimefurahi/],
    ['Asante sana', /^Karibu/],
    ['Unaitwa nani?', /^Mimi ni Cliffe/]
  ]) {
    const reply = research(message);
    assert.equal(reply.kind, 'conversation', message);
    assert.match(reply.answer, expected);
    assert.deepEqual(reply.sources, []);
  }
  assert.match(research('Hi, what happens if my employer fired me?').sources[0].title, /Employment/);
  assert.match(research('Asante. Nina swali kuhusu ardhi ya kijiji.').sources[0].title, /Village Land/);
});

test('Everyday calculations return a direct answer without legal sources', () => {
  const cases = [
    ['1+1', '2'],
    ['What is 3 plus 4 times 2?', '11'],
    ['(3 + 4) × 2', '14'],
    ['-5 + 2.5', '-2.5'],
    ['9 ÷ 3', '3'],
    ['15% of 250', '37.5'],
    ['Hesabu 10 mara 3', '30'],
    ['10% ya 200', '20'],
    ['1 / 0', 'Division by zero is undefined.']
  ];
  for (const [message, answer] of cases) {
    assert.deepEqual(research(message), {kind:'calculation', answer, sources:[]});
  }
  assert.equal(research('1 + 2 +').kind, 'uncovered');
  assert.equal(research('1 + 1; alert(1)').kind, 'uncovered');
  assert.match(research('Cap 345').sources[0].title, /Law of Contract Act/);
});
