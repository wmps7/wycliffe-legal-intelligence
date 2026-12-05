import {pathToFileURL} from 'node:url';
import {research, language} from './public/law.mjs';

export const cases = [
  ['Losing my job', 'Employment and Labour Relations Act'],
  ['My employer laid me off', 'Employment and Labour Relations Act'],
  ['I was laid off', 'Employment and Labour Relations Act'],
  ['Unpaid wages', 'Employment and Labour Relations Act'],
  ['Sijalipwa', 'Employment and Labour Relations Act', 'sw'],
  ['Likizo ya uzazi', 'Employment and Labour Relations Act', 'sw'],
  ['Nimefukuzwa kazi, nifanye nini?', 'Employment and Labour Relations Act', 'sw'],
  ['Does the village council handle this?', 'Village Land Act'],
  ['Haki ya kimila kwenye ardhi ya kijiji', 'Village Land Act', 'sw'],
  ['Can I confirm the title deed?', 'Land Act'],
  ['Hati ya ardhi', 'Land Act', 'sw'],
  ['What counts as a breach of contract?', 'Law of Contract Act'],
  ['Mkataba wa mdomo', 'Law of Contract Act', 'sw'],
  ['Certificate of incorporation', 'Companies Act'],
  ['Company registration', 'Companies Act'],
  ['Usajili wa kampuni', 'Companies Act', 'sw'],
  ['Where do I find the civil procedure on injunctions?', 'Civil Procedure Code'],
  ['Natafuta hukumu ya mahakama', 'Civil Procedure Code', 'sw'],
  ['What is the limitation period?', 'Law of Limitation Act'],
  ['Muda wa kufungua shauri', 'Law of Limitation Act', 'sw'],
  ['Divorce and division of property', 'Law of Marriage Act'],
  ['Talaka', 'Law of Marriage Act', 'sw'],
  ['I need free legal help', 'Legal Aid Act'],
  ['Msaada wa kisheria', 'Legal Aid Act', 'sw'],
  ['Data controller', 'Personal Data Protection Act'],
  ['Unlawful processing of personal data', 'Personal Data Protection Act'],
  ['Ulinzi wa taarifa', 'Personal Data Protection Act', 'sw'],
  ['I want to appeal a criminal case', 'Criminal Procedure Act'],
  ['A marriage dispute in Zanzibar', '#jurisdiction'],
  ['Land in Pemba', '#jurisdiction'],
  ['Adoption procedure in court', '#uncovered'],
  ['How do I register copyright?', '#uncovered'],
  ['Who won the football match?', '#uncovered'],
  ['What about the time limit?', 'Employment and Labour Relations Act', '', 'employment'],
  ['Siku ngapi?', 'Village Land Act', 'sw', 'village-land'],
  ['Which law applies?', 'Companies Act', '', 'companies'],
  ['What should I do?', 'Law of Contract Act', '', 'contracts'],
  ['Which law applies?', '#uncovered'],
  ['What is the deadline in Zanzibar?', '#jurisdiction', '', 'employment'],
  ['I need bail. What is the deadline?', 'Criminal Procedure Act', '', 'employment'],
  ['What about divorce?', 'Law of Marriage Act', '', 'contracts'],
  ['Land contract', '#clarify'],
  ['Dhamana ya polisi', 'Criminal Procedure Act', 'sw'],
  ['Letters of administration', 'Probate and Administration of Estates Act'],
  ['Mirathi ya wazazi', 'Probate and Administration of Estates Act', 'sw'],
  ['Kodi ya mapato', 'Income Tax Act', 'sw'],
  ['Naturalisation requirements', 'Tanzania Citizenship Act'],
];

export function evaluate(search = research, detect = language) {
  return cases.map(([question, expected, locale, prior]) => {
    const lang = detect(question);
    const result = search(question, locale || lang, null, prior);
    const matches = expected.startsWith('#')
      ? result.kind === expected.slice(1)
      : result.kind === 'research' && (result.sources[0]?.title.startsWith(expected) ?? false);
    return {question, expected, passed:matches && (!locale || lang === locale)};
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const checks = evaluate();
  for (const row of checks.filter(({passed}) => !passed)) console.error(row.question + ' → expected ' + row.expected);
  console.log(checks.filter(({passed}) => passed).length + '/' + checks.length + ' legal routing cases passed');
  if (checks.some(({passed}) => !passed)) process.exitCode = 1;
}
