# Repository review for Cliffe

The six screenshots of repositories identify six distinct projects. The remaining image is the cover slide. The decisions below use the upstream readmes and repository metadata.

| Project | Decision in Cliffe |
| --- | --- |
| [gstack](https://github.com/garrytan/gstack) | Adopt repeatable release checks. The bilingual evaluation includes paraphrases, competing topics, follow-ups, unsupported issues and Mainland jurisdiction checks. Run the routing evaluation and API tests before publishing. |
| [Paperclip](https://github.com/paperclipai/paperclip) | Apply bounded execution to the optional model. Keep a daily allowance per process, a rate limit, a concurrency limit and a timeout. Keep source changes under human review. |
| [Claude-Mem](https://github.com/thedotmack/claude-mem) | A follow-up reuses one topic key from the current page. Reset clears the topic and the visible question. Refresh discards the working state. |
| [Colibri](https://github.com/JustVugg/colibri) | Document its local OpenAI-compatible endpoint as an option for installations with suitable hardware. Keep the default site independent of model availability. |
| [Hallmark](https://github.com/Nutlope/hallmark) | Improve result hierarchy and readability. Give primary source links clear labels, generous touch targets and visible keyboard focus. |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | Offer answer read-aloud through installed local browser voices. The control appears only when a matching local voice is available. |

Cliffe does not vendor code, cloned voices or model weights from these repositories. The included CSV records the earlier GitHub search and shortlist. To repeat that search, run both scripts from the Cliffe root. GitHub metadata and search rankings change over time. The scripts generate and then screen the CSV in the current directory.

## Release evidence

The initial release passed 31 of 42 questions in the current hand-written evaluation. This release passes 42. These cases measure topic routing and scope, alongside first-source selection. They are a regression set. They do not measure legal completeness or accuracy on arbitrary questions.

## Tanzanian legal coverage and conversation

[Laws.Africa Peachjam](https://github.com/laws-africa/peachjam) is the first choice for studying legal search, judgment metadata and how Laws.Africa publishes legal collections. Use [TanzLII](https://tanzlii.org/) and the [Office of the Attorney General](https://oagmis.oag.go.tz/public) as evidence sources. Peachjam is software. A broader service needs licensed content access and a verified mapping from each retrieved authority to its jurisdiction, version and citation. [Laws.Africa Knowledge Bases](https://platform.laws.africa/services/knowledge-bases/) is one managed retrieval option to evaluate before requesting access. [Legal RAG Bench](https://github.com/isaacus-dev/legal-rag-bench) is an evaluation reference. Prepare a Tanzanian question and citation set before measuring legal answer quality.

Everyday greetings, thanks, goodbyes and questions about Cliffe use bilingual replies without a model. Submit with Enter or the Send button. Legal questions continue to use the reviewed legal guides. The public site supports these limited conversational turns. Open-ended conversation would require a separately configured model and changes beyond topic classification.
