'use strict';
const wliAuthorities = [
  {
    terms: [/\bwsd\b|statement of defen[cs]e|file (?:a |the )?defen[cs]e|hati ya utetezi|order (?:viii|8)/i],
    title: 'Civil Procedure Code [Cap. 33 R.E. 2023], Order VIII rule 1',
    url: 'https://www.oag.go.tz/uploads/documents/en-1773125118-THE%20CIVIL%20PROCEDURE%20CODE.pdf%201.pdf#page=100',
    en: 'In an ordinary civil suit governed by the Civil Procedure Code, file the written statement of defence within 21 days from service of the summons (Order VIII rule 1(1)). Under rule 1(3), a defendant who shows good cause may apply for an extension before expiry or within seven days after expiry. A court order granting an extension starts the additional ten days under rule 1(4). Check for special rules and any orders in your case.',
    sw: 'Katika shauri la kawaida la madai linalotawaliwa na Civil Procedure Code, wasilisha hati ya utetezi ndani ya siku 21 tangu kukabidhiwa wito wa mahakama (Order VIII rule 1(1)). Chini ya rule 1(3), mshtakiwa mwenye sababu za msingi anaweza kuomba nyongeza kabla ya muda kuisha au ndani ya siku saba baada ya kuisha. Siku kumi za nyongeza huanza tarehe ya amri ya mahakama kwa mujibu wa rule 1(4). Hakiki kanuni maalumu na amri zilizotolewa katika shauri lako.'
  },
  {
    terms: [/(?:notic|notisi|sue|suing|ishtaki|dhidi).{0,50}(?:government|serikali)|government proceedings|serikali.{0,40}notisi/i],
    title:'Government Proceedings Act [Cap. 5 R.E. 2023], section 6',
    url:'https://www.oag.go.tz/uploads/documents/en-1766488813-THE%20GOVERNMENT%20PROCEEDINGS%20ACT.pdf#page=5',
    en:'Section 6(2) generally requires at least 90 days’ notice of an intended civil suit against the Government. State the basis of the claim, give notice to the government body or officer concerned, and copy the Attorney General and Solicitor General as the section directs. Before filing, check the exceptions and the proper defendant under the Act.',
    sw:'Kwa kawaida kifungu cha 6(2) kinahitaji notisi ya angalau siku 90 kabla ya kufungua shauri la madai dhidi ya Serikali. Eleza msingi wa madai, mpe notisi mhusika wa Serikali, na tuma nakala kwa Mwanasheria Mkuu wa Serikali na Wakili Mkuu wa Serikali kama kifungu kinavyoelekeza. Kabla ya kufungua shauri, hakiki masharti ya pekee na mtu au taasisi inayopaswa kushtakiwa.'
  },
  {
    terms: [/(?:contract|mkataba).{0,40}(?:limitation|time.barred|muda)|(?:limitation|time.barred|muda).{0,45}(?:contract|mkataba)/i],
    title:'Law of Limitation Act [Cap. 89], section 3 and Schedule Part I, item 7',
    url:'https://media.tanzlii.org/media/legislation/808/source_file/0835d6c86c576f74/1971-10.pdf#page=20',
    en:'A contract suit falls under the ordinary six-year period in Schedule Part I, item 7 where no more specific limitation rule applies. First identify when the cause of action accrued. Check whether a special law or any provision on exclusion, extension or fresh accrual affects the calculation.',
    sw:'Shauri la mkataba lina muda wa kawaida wa miaka sita chini ya Schedule Part I, item 7, ikiwa hakuna sharti maalumu linaloweka muda tofauti. Tambua kwanza tarehe ambayo haki ya kufungua shauri ilianza. Hakiki kama sheria maalumu au masharti ya kuondoa muda fulani, kuongeza muda au kuanza kipindi kipya yanaathiri hesabu.'
  },
  {
    terms: [/which court|right court|jurisdiction|mahakama.{0,18}sahihi|mamlaka ya mahakama|mahakama.*mkataba|mahakama.*kusikiliza/i],
    title:'Magistrates’ Courts Act [Cap. 11 R.E. 2023], section 40',
    url:'https://oagmis.oag.go.tz/portal/acts/revised/116/download#page=33',
    en:'For a Mainland Tanzania contract claim, identify the amount and remedy claimed, where the cause arose, where the defendant is based, and any special rule assigning the subject to a particular court or tribunal. Section 40 of the Magistrates’ Courts Act is a starting point for district and resident magistrates’ courts. Check territorial rules and later amendments before choosing a forum.',
    sw:'Kwa madai ya mkataba Tanzania Bara, tambua kiasi na nafuu inayoombwa, mahali madai yalipoibuka, mahali mshtakiwa alipo, na kama sheria maalumu imekabidhi shauri kwa mahakama au baraza fulani. Kifungu cha 40 cha Magistrates’ Courts Act ni mahali pa kuanzia kwa mahakama ya wilaya na mahakama ya hakimu mkazi. Hakiki mamlaka ya eneo na marekebisho ya baadaye kabla ya kuchagua mahakama.'
  },
  {
    terms: [/unfair (?:termination|dismissal)|wrongful dismissal|unfairly dismissed|kufukuzwa kazi|kuachishwa kazi bila haki/i],
    title:'Employment and Labour Relations Act [Cap. 366 R.E. 2023], sections 36, 38 and 40',
    url:'https://oagmis.oag.go.tz/portal/acts/revised/570/download#page=32',
    en:'For an unfair termination claim under this Sub-Part, check whether the employee has worked for the same employer for at least six months (section 36). The employer must prove a valid reason, a fair reason and a fair procedure under section 38(2), read with section 40. Obtain the termination date and reason, the contract, and the notices and hearing record. Check the referral deadline and later amendments before taking action.',
    sw:'Kwa madai ya kuachishwa kazi isivyo haki chini ya sehemu hii, hakiki kama mfanyakazi amefanya kazi kwa mwajiri huyo kwa angalau miezi sita (kifungu cha 36). Mwajiri anapaswa kuthibitisha sababu halali, sababu ya haki na utaratibu wa haki chini ya kifungu cha 38(2), kikisomwa pamoja na kifungu cha 40. Angalia tarehe na sababu ya kuachishwa kazi, mkataba, notisi na kumbukumbu za usikilizwaji. Hakiki muda wa kuwasilisha mgogoro na marekebisho ya baadaye.'
  },
  {
    terms: [/burden of proof|who must prove|who bears the burden|mzigo wa uthibitisho|wajibu wa kuthibitisha/i],
    title:'Evidence Act [Cap. 6 R.E. 2023], section 117',
    url:'https://oagmis.oag.go.tz/portal/acts/revised/111/download#page=53',
    en:'Section 117 generally places the burden of proving alleged facts on the person seeking a judgment that depends on those facts. Identify which allegation matters and who asserts it. Check for any special rule, presumption, or shift in the evidential burden before applying the principle.',
    sw:'Kifungu cha 117 kwa kawaida kinaweka wajibu wa kuthibitisha madai ya ukweli kwa mtu anayeomba hukumu inayotegemea madai hayo. Tambua jambo linalohitaji kuthibitishwa na anayelidai. Hakiki kanuni maalumu, dhana ya kisheria au mabadiliko ya wajibu wa kutoa ushahidi kabla ya kutumia kanuni hii.'
  }
];

function wliFindAuthorities(question) {
  return wliAuthorities.filter(entry => entry.terms.some(pattern => pattern.test(question)));
}

function wliFreeAnswer(question, language, mode) {
  const rows = /\b(?:zanzibar|unguja|pemba)\b/i.test(question) ? [] : wliFindAuthorities(question);
  if (!rows.length) {
    return {
      answer: language === 'sw'
        ? 'Swali hili halipo kwenye mkusanyo wa vyanzo vilivyohakikiwa. Tafuta sheria au hukumu husika katika vyanzo vifuatavyo kabla ya kufikia hitimisho.'
        : 'This question is outside the checked source collection. Search the original legislation or judgments below before drawing a conclusion.',
      sources:[{title:'TanzLII',url:'https://tanzlii.org/'},{title:'Office of the Attorney General',url:'https://oagmis.oag.go.tz/public'},{title:'Judiciary e-Maktaba',url:'https://emaktaba.judiciary.go.tz/'}],
      kind:'directory'
    };
  }

  const answer = rows.map((row,i) => row[language === 'sw' ? 'sw' : 'en'] + ' [' + (i+1) + ']').join('\n\n');
  const extra = mode === 'analysis' ? (language === 'sw'
    ? '\n\nHatua ya kwanza\nThibitisha mahakama, tarehe muhimu, aina ya shauri na sheria maalumu kabla ya kuamua muda au mkakati.'
    : '\n\nImmediate checks\nConfirm the forum, material dates, type of proceeding and any special rules before settling a deadline or strategy.') : '';
  return {answer:answer+extra,sources:rows.map(({url,title}) => ({url,title})),kind:'verified'};
}

globalThis.WYCLIFFE_LAW = Object.freeze({answer:wliFreeAnswer});
