const oag = 'https://oagmis.oag.go.tz/portal/';
const document = (title, location) => ({ title, url: oag + location });
const revised = (title, id) => document(title, 'revised-acts/revised/' + id);
export const judgments = {title: 'TanzLII', url: 'https://tanzlii.org/'};
export const catalogue = {title: 'Office of the Attorney General: Online Laws Catalogue', url: oag.replace('/portal/', '/public')};
export const topics = [
  {
    key: 'employment', en: 'Employment', sw: 'Ajira',
    keywords: 'employment|job|losing my job|lost my job|labour|labor|dismissal|dismissed|termination|fired|firing|unfair termination|sacked|severance|salary|wages|employer|employee|workplace|disciplinary hearing|unpaid wages|laid off|made redundant|misconduct|cma|ajira|kazi|nimefukuzwa|amefukuzwa|mwajiri|mfanyakazi|mshahara|sijalipwa|malipo ya mfanyakazi|likizo ya uzazi|kufukuzwa|kuachishwa kazi|utumishi|366',
    guide: {
      en: 'Start with the Employment and Labour Relations Act and read the 2025 amendment alongside the revised edition. For a dismissal question, identify the stated reason, the procedure followed and the date you received the decision. Those facts help narrow the research.',
      sw: 'Anza na Sheria ya Ajira na Mahusiano Kazini pamoja na marekebisho ya mwaka 2025. Kwa suala la kuachishwa kazi, tambua sababu iliyotolewa, utaratibu uliofuatwa na tarehe uliyopokea uamuzi.'
    },
    sources: [revised('Employment and Labour Relations Act [Cap 366 R.E. 2023]', 570), document('Labour Laws (Amendments) Act, 2025', 'acts/326')]
  },
  {
    key: 'village-land', en: 'Village land', sw: 'Ardhi ya kijiji',
    keywords: 'village land|village council|customary right of occupancy|ccro|ardhi ya kijiji|ardhi ya vijiji|baraza la kijiji|haki ya kimila|114',
    guide: {
      en: 'Start with the Village Land Act. Before researching a transfer or dispute, identify how the land is classified and whether the documents refer to a customary right of occupancy.',
      sw: 'Anza na Sheria ya Ardhi ya Vijiji. Kabla ya kutafiti uhamisho au mgogoro, tambua aina ya ardhi na kama nyaraka zinataja haki ya kimila ya kumiliki ardhi.'
    },
    sources: [revised('Village Land Act [Cap 114 R.E. 2023]', 219)]
  },
  {
    key: 'land', en: 'Land', sw: 'Ardhi',
    keywords: 'land|property|plot|eviction|title deed|right of occupancy|mortgage|boundary|ardhi|kiwanja|shamba|hati miliki|hati ya ardhi|mgogoro wa mipaka|mpaka|113',
    guide: {
      en: 'The Land Act covers land other than village land. Establish the land category and the type of title before researching a sale, mortgage, boundary question or dispute.',
      sw: 'Sheria ya Ardhi inahusu ardhi isiyo ya kijiji. Tambua aina ya ardhi na hati husika kabla ya kutafiti mauzo, rehani, mipaka au mgogoro.'
    },
    sources: [revised('Land Act [Cap 113 R.E. 2023]', 218)]
  },
  {
    key: 'contracts', en: 'Contracts', sw: 'Mikataba',
    keywords: 'contract|contracts|agreement|breach|breached|consideration|acceptance|offer|debt|guarantee|mkataba|mikataba|makubaliano|mkataba wa mdomo|mkataba wa maandishi|dhamana|deni|345',
    guide: {
      en: 'Section 10 of the Law of Contract Act sets out requirements including free consent, capacity, lawful consideration and lawful purpose. Other laws may require specific formalities. For a possible breach, identify the obligation, when performance fell due and what each party did. Keep the contract, later changes and related correspondence together.',
      sw: 'Kifungu cha 10 cha Sheria ya Mikataba kinataja ridhaa ya hiari, uwezo wa kuingia mkataba, thamani halali inayotolewa kwa kubadilishana na lengo halali. Sheria nyingine zinaweza kuweka masharti ya ziada. Kwa suala la kukiuka mkataba, tambua wajibu wa kila upande, muda wa kutekeleza wajibu huo na hatua zilizochukuliwa. Hifadhi mkataba, marekebisho na mawasiliano.'
    },
    sources: [revised('Law of Contract Act [Cap 345 R.E. 2023]', 448)]
  },
  {
    key: 'companies', en: 'Companies', sw: 'Kampuni',
    keywords: 'company|companies|incorporation|incorporate|shareholder|director|brela|certificate of incorporation|company registration|kampuni|usajili wa kampuni|wanahisa|mwanahisa|mkurugenzi|212',
    guide: {
      en: 'Start with the Companies Act. Identify the company type and whether your question concerns incorporation, directors, shares or a later filing. Check the amendment history before relying on the revised text alone.',
      sw: 'Anza na Sheria ya Kampuni. Tambua aina ya kampuni na kama swali linahusu usajili, wakurugenzi, hisa au uwasilishaji wa nyaraka. Angalia marekebisho ya sheria.'
    },
    sources: [revised('Companies Act [Cap 212 R.E. 2023]', 316)]
  },
  {
    key: 'civil', en: 'Civil cases', sw: 'Mashauri ya madai',
    keywords: 'civil procedure|civil case|civil cases|plaint|injunction|summons|execution|judgment|judgement|court of appeal|case law|appeal|court|madai|kesi|mahakama|rufaa|wito|hukumu|33',
    guide: {
      en: 'For civil procedure, identify the court and stage of the case before choosing a rule. Read the Code with the relevant later amendments. For a judgment, search TanzLII by party names, case number or court and year.',
      sw: 'Kwa utaratibu wa madai, tambua mahakama na hatua iliyofikiwa katika shauri. Soma sheria pamoja na marekebisho husika. Kwa hukumu, tafuta TanzLII kwa majina ya wahusika, namba ya shauri au mahakama na mwaka.'
    },
    sources: [revised('Civil Procedure Code [Cap 33 R.E. 2023]', 138), judgments]
  },
  {
    key: 'limitation', en: 'Filing time limits', sw: 'Muda wa kufungua shauri',
    keywords: 'limitation|deadline|time limit|time barred|filing time|limitation period|muda wa kufungua|muda wa kufungua shauri|kikomo cha muda|muda wa kudai|siku ngapi za kufungua|89',
    guide: {
      en: 'Identify the claim, the date it arose and the court or tribunal. Check whether a specific law sets a time limit for that claim, then consult the Law of Limitation Act where applicable. Get advice promptly if a filing date is close.',
      sw: 'Tambua aina ya dai, tarehe dai lilipoanza na mahakama au chombo husika. Angalia kama sheria maalumu inaweka muda wa kuwasilisha dai hilo. Tafuta ushauri mapema ikiwa tarehe ya mwisho inakaribia.'
    },
    sources: [revised('Law of Limitation Act [Cap 89 R.E. 2023]', 194)]
  },
  {
    key: 'marriage', en: 'Marriage and divorce', sw: 'Ndoa na talaka',
    keywords: 'marriage|married|divorce|divorce and division of property|matrimonial|spouse|separation|ndoa|talaka|mke|mume|29',
    guide: {
      en: 'Start with the Law of Marriage Act. Identify where the marriage took place and whether you need to research marriage, separation, divorce or division of matrimonial property.',
      sw: 'Anza na Sheria ya Ndoa. Tambua mahali ndoa ilipofungwa na kama swali linahusu ndoa, kutengana, talaka au mgawanyo wa mali za ndoa.'
    },
    sources: [revised('Law of Marriage Act [Cap 29 R.E. 2023]', 134)]
  },
  {
    key: 'legal-aid', en: 'Legal aid', sw: 'Msaada wa kisheria',
    keywords: 'legal aid|free lawyer|free legal help|legal assistance|legal aid provider|msaada wa kisheria|wakili wa bure|21',
    guide: {
      en: 'The Legal Aid Act is a starting point for researching legal aid providers and assistance. Ask a registered provider what help is available in your area.',
      sw: 'Anza na Sheria ya Msaada wa Kisheria. Uliza mtoa huduma aliyesajiliwa kuhusu msaada unaopatikana katika eneo lako.'
    },
    sources: [revised('Legal Aid Act [Cap 21 R.E. 2023]', 126)]
  },
  {
    key: 'privacy', en: 'Personal data', sw: 'Taarifa binafsi',
    keywords: 'personal data|data privacy|data protection|privacy|personal information|data controller|data breach|taarifa binafsi|faragha|ulinzi wa taarifa|namba yangu imesambazwa',
    guide: {
      en: 'Section 5 of the Personal Data Protection Act sets out principles including lawful, fair and transparent processing. Identify who handled the information, what information was involved and what happened to it.',
      sw: 'Kifungu cha 5 cha Sheria ya Ulinzi wa Taarifa Binafsi kinaeleza kuwa uchakataji wa taarifa uzingatie sheria, haki na uwazi. Tambua nani alishughulikia taarifa, zilikuwa taarifa gani na kilichotokea.'
    },
    sources: [document('Personal Data Protection Act, 2022', 'acts/237')]
  }
];

const normalize = (text) => text.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const index = topics.map((topic) => ({
  topic, phrases: topic.keywords.split('|').map((phrase) => ({
    term: ' ' + phrase + ' ', weight: phrase.split(' ').length ** 2
  }))
}));
export function language(text) {
  return /\b(naomba|nime\w+|amefukuzwa|kisheria|kiswahili|hujambo|habari|shikamoo|mambo|sheria|nina\w+|je|nifanye|vipi|nini|muda|siku|kufukuzwa|sijalipwa|likizo|talaka|ardhi|kijiji|taarifa|ajira|kazi|mkataba|mikataba|kampuni|madai|ndoa|msaada|mahakama|hukumu|rufaa)\b/u.test(normalize(text)) ? 'sw' : 'en';
}
const followUpPrefix = /^(?:and what about|what about|how about|and|na kuhusu|vipi kuhusu|kuhusu|je kuhusu) /u;
const deadlineQuestion = /^(?:(?:how much time|how much time do i have|how long do i have|how many days|what is the deadline|what is the time limit|deadline|time limit|limitation period)(?: to (?:file|appeal|claim|refer))?|muda gani|muda gani wa kufungua|muda gani wa kufungua shauri|siku ngapi|muda wa rufaa|kikomo cha muda)$/u;
const sourcesQuestion = /^(?:sources|source|show sources|which law applies|which act|which law|sheria gani|ni sheria gani|ni sheria gani inatumika|vyanzo)$/u;
const nextQuestion = /^(?:next steps|what should i do|what do i do next|what do i check|what do i check first|nifanye nini|niangalie nini|niangalie nini kwanza)$/u;
export function research(question, lang = language(question), selected = null, priorKey = '') {
  const query = ' ' + normalize(question) + ' ';
  const fallback = [catalogue, judgments];
  if (/\b(zanzibar|zanzibari|pemba|unguja|kenya|uganda|rwanda|burundi|south africa|malawi|zambia|mozambique|nigeria|united kingdom|india|united states)\b/u.test(query)) {
    return {
      kind: 'jurisdiction', sources: fallback,
      answer: lang === 'sw' ? 'Mwongozo huu unahusu Tanzania Bara. Thibitisha eneo na sheria inayotumika kabla ya kutegemea chanzo chochote.' : 'This guide covers Mainland Tanzania. Confirm the jurisdiction and applicable law before relying on a source.'
    };
  }
  const narrowTopic = /\b(murder|criminal|criminal procedure|penal code|bail|uhalifu|dhamana ya polisi|jinai|mauaji|tax|income tax|vat|customs|kodi|asylum|immigration|uhamiaji|inheritance|probate|mirathi|bankruptcy|insolvency|ufilisi|citizenship|uraia|adoption|kuasili mtoto|patent|copyright|hakimiliki)\b/u.test(query);
  const prior = !selected && !narrowTopic ? topics.find(({key}) => key === priorKey) : null;
  const followUp = query.trim().replace(followUpPrefix, '').replace(/^the /u, '');
  if (prior && deadlineQuestion.test(followUp)) {
    const relevant = [{...prior}, topics.find(({key}) => key === 'limitation')];
    return {
      kind: 'research', topicKeys: [prior.key],
      answer: lang === 'sw'
        ? 'Kwa mada ya ' + prior.sw.toLowerCase() + ', muda hutegemea aina ya dai, tarehe husika na chombo kinachosikiliza shauri. Angalia sheria ya mada hiyo kwanza. Ikiwa muda unakaribia, tafuta ushauri wa wakili mapema.'
        : 'For ' + prior.en.toLowerCase() + ', the deadline depends on the type of claim, the relevant date and the court or tribunal. Check the law for this topic first. If a deadline is close, get advice from an advocate promptly.',
      sources: [...new Map(relevant.flatMap(({sources}) => sources).map((source) => [source.url, source])).values()]
    };
  }
  const contextual = prior && (sourcesQuestion.test(followUp) || nextQuestion.test(followUp)) ? prior : null;
  const focused = selected ?? contextual;
  const ranked = focused ? [{topic:focused, score:1}] : index.map(({topic, phrases}) => ({
    topic, score: phrases.reduce((points, {term, weight}) => query.includes(term) ? points + weight : points, 0)
  })).filter(({score}) => score > 0).sort((a, b) => b.score - a.score);
  if (narrowTopic || !ranked.length) {
    return {
      kind: 'uncovered', sources: fallback, outsideScope: narrowTopic,
      answer: lang === 'sw' ? 'Sijapata chanzo mahususi kwa swali lako. Taja mada au jina la sheria. Tumia viungo hivi kuendelea kutafuta.' : 'I don’t have a specific source for your question. Try naming the legal issue or Act, or use these catalogues to continue.'
    };
  }
  if (!focused && ranked.length > 1 && ranked[0].score === 1 && ranked[1].score === 1) {
    const choices = ranked.slice(0, 3).map(({topic}) => topic);
    if (!choices.some(({key}) => key === 'civil')) return {
      kind: 'clarify', topicKeys: [], choices: choices.map(({key}) => key), sources: fallback,
      answer: lang === 'sw' ? 'Swali lako linagusa mada zaidi ya moja. Chagua mada ya kwanza unayotaka kutafiti.' : 'Your question touches on more than one topic. Pick the issue you want to research first.'
    };
  }
  const rankedTopics = ranked.slice(0, 2).filter(({score}) => score >= ranked[0].score * 0.6).map(({topic}) => topic);
  const matches = rankedTopics.some(({key}) => key === 'village-land') ? rankedTopics.filter(({key}) => key !== 'land') : rankedTopics;
  const sources = [...new Map(matches.flatMap(({sources}) => sources).map((source) => [source.url, source])).values()];
  return {kind: 'research', topicKeys: matches.map(({key}) => key), answer: matches.map((topic) => topic.guide[lang]).join('\n\n'), sources};
}
export function directory(input, publicURL = '') {
  const query = normalize(input);
  const sw = language(input) === 'sw' || query === '2';
  const category = topics.find(({en, sw, key}) => [en, sw, key].some((value) => normalize(value) === query));
  const shortAlias = {work: 'employment', kazi: 'employment', mkataba: 'contracts', talaka: 'marriage', ndoa: 'marriage', hukumu: 'civil'};
  const selected = category ?? topics.find(({key}) => Object.hasOwn(shortAlias, query) && shortAlias[query] === key);
  const text = selected
    ? [sw ? selected.sw : selected.en, ...selected.sources.map(({title, url}) => title + '\n' + url)].join('\n\n')
    : [
        'Cliffe | ' + (sw ? 'Orodha ya vyanzo vya sheria za Tanzania Bara' : 'Mainland Tanzania legal source directory'),
        sw ? 'Tuma jina la mada:' : 'Send a topic name:',
        topics.map((topic) => sw ? topic.sw : topic.en).join(' • '),
        sw ? 'Andika “English” kupata orodha ya Kiingereza.' : 'Send “Kiswahili” for the Kiswahili menu.'
      ].join('\n\n');
  return [text, publicURL && ((sw ? 'Maswali zaidi: ' : 'Ask a question: ') + publicURL)].filter(Boolean).join('\n\n');
}
