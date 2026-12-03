# Wycliffe AI on the free plan

The GitHub Pages chat works without an account, API key, or paid subscription. Its initial collection covers filing a written statement of defence, notice before suing the Government, ordinary contract limitation, and choosing a court. It links to original authorities. Queries outside the checked collection get links for further research.

The optional Cloudflare Worker adds brief research questions to supported topics. It runs on the Workers Free plan, uses the Workers AI binding, and falls back to the checked notes if the free allowance is exhausted. Keep the account on Workers Free. No credit purchase or OpenAI key is needed. The free assistant does not offer live case-law search or broad litigation drafting.

To deploy the optional Worker with Wrangler, run `npx wrangler deploy --config wrangler.wycliffe-ai.jsonc` from the repository. Set the Worker origin in `ask/config.js` to make the GitHub Pages app use it. If the value is empty, the app works from its source collection on GitHub Pages, or calls the same-origin API when served on a Worker domain. Questions sent to the free Worker go to Cloudflare for inference. Use general or anonymised details.

Use the GitHub Pages URL ending in `/wycliffe-legal-intelligence/ask/` for the web chat link in your WhatsApp Business greeting. WhatsApp opens the research page in a browser. It does not handle the answers.

- Workers AI free limits: https://developers.cloudflare.com/workers-ai/platform/pricing/
- WhatsApp Business short links: https://faq.whatsapp.com/502291734918768
