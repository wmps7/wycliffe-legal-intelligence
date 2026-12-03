# Launch Wycliffe AI

The chat lives inside Wycliffe Legal Intelligence under **Ask Wycliffe AI**. The Cloudflare Worker also serves a standalone mobile page for WhatsApp. In the first release, pilot users enter an access code before using the research service.

1. In the OpenAI platform, create a project for Wycliffe AI. Set up billing and add a project API key. Keep the key private. This uses separate billing from ChatGPT Plus.
2. In Cloudflare, deploy the repository as a Worker using `wrangler.wycliffe-ai.jsonc`. For deployment from a computer with Node.js, run `npx wrangler login`, then `npx wrangler deploy --config wrangler.wycliffe-ai.jsonc`. Use Wrangler 4.36.0 or later.
3. Open the Worker’s settings. Add two secrets, `OPENAI_API_KEY` and `PILOT_CODE`. Use a random password of 24 characters or more for the pilot code. Send the pilot code privately to testers. The OpenAI key belongs only in the Worker secrets. The page stays in setup mode until both secrets are present.
4. Use the public address Cloudflare assigns to open the chat on a phone. Try an English question and a Kiswahili question. Check each citation against its source and verify the procedural deadline against the current statute and rules. Try a wrong access code as well.
5. In `ask/config.js`, set `apiBase` to the Worker’s origin, such as `https://wycliffe-ai.example.workers.dev`, without a trailing path. GitHub Pages will then use the same server from the workspace chat. If deploying the chat on the Worker after changing `apiBase`, use the same Worker origin or leave it blank in the Worker-hosted copy.
6. In WhatsApp Business, add this greeting using the Worker’s actual link. Share the link only with the audience you intend to invite to the pilot.

   > Welcome to Wycliffe AI. For general legal research on Mainland Tanzania, open [your chat link]. For a consultation, reply HUMAN. Please leave case documents and identifying details out of WhatsApp.

7. To add a WhatsApp button to the chat, set `WHATSAPP_LINK` in the Worker configuration to your dedicated WhatsApp Business short link and redeploy. The button appears when the Worker returns the configured link. This setup sends visitors from WhatsApp to web chat. Before enabling automatic AI replies within WhatsApp, confirm eligibility with Meta.

## Pilot limits

- The application keeps the current chat in browser memory. It sends the current question and up to two earlier questions to OpenAI and requests no stored response. OpenAI's service data handling and retention policies still apply.
- This version accepts text only. It rejects some common identifiers, including emails and Tanzanian mobile numbers. The checks cannot identify every confidential detail. Use public or anonymised facts and exclude file uploads from the pilot.
- The research endpoint checks the access code and applies request limits. Cloudflare’s limits are approximate and apply per location. Monitor costs in the OpenAI project and rotate the pilot code if it is shared outside the intended group.
- Test on public, synthetic scenarios first. Before collecting real client facts, review the privacy notice and Tanzania’s personal data and international transfer requirements.

## Provider documentation

- OpenAI web search: https://developers.openai.com/api/docs/guides/tools-web-search
- Cloudflare Worker secrets: https://developers.cloudflare.com/workers/configuration/secrets/
- Cloudflare request limits: https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- WhatsApp Business short links: https://faq.whatsapp.com/502291734918768
