# Cliffe

Public web guide: https://cliffe-tanzania-law.gabledkayak256.chatgpt.site/

Cliffe helps people find Mainland Tanzanian legal authorities in English and Kiswahili. The browser application runs on static hosting, searches fourteen reviewed topic guides and links directly to legislation and judgment catalogues. It does not save public web queries or require a login. It does not monitor new laws. A human editor must check and update the guides.

The separate WhatsApp service is a directory. It takes topic names, returns source links and points to the public web application. It cannot give open-ended AI answers inside WhatsApp in this configuration. The published WhatsApp Business Solution Terms restrict primary AI functionality for Tanzanian numbers. Review the applicable terms and obtain any needed confirmation from Meta before connecting a public number.

- Terms: https://www.whatsapp.com/legal/business-solution-terms/
- Official Cloud API: https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/
- Official webhook documentation: https://developers.facebook.com/docs/graph-api/webhooks/getting-started/
- Laws.Africa content access: https://platform.laws.africa/services/content-api/

## Run or test locally

Requires Node.js 24. No third-party Node packages or model credentials are required for the default build.

```sh
node evaluation.mjs
node --test test.mjs
node server.mjs
```

Open http://127.0.0.1:8080. Try “What should I check after losing my job?” and “Nimefukuzwa kazi, nifanye nini?” The browser also handles everyday arithmetic such as `1+1`, `(3+4)*2` and `15% of 250`. For a brief follow-up, Cliffe keeps one topic in page memory. Start a new question to clear it. Read-aloud is available when the browser reports a matching local voice. For a static site, publish the full contents of `public/`. Serve `.mjs` assets as JavaScript.

## Activate WhatsApp

1. Set up a Meta Business Portfolio and WhatsApp Business Account, register a business phone number, and add the WhatsApp product to your Meta app. Use Meta's test number first. Keep API tokens and the app secret in your host's secret manager.
2. Copy `.env.example` to `.env` for local testing, or apply the variables through your host. Supply `META_PHONE_NUMBER_ID` from the WhatsApp API setup screen. Set `META_GRAPH_VERSION` to the version supported by the app. Generate an independent random string for `META_VERIFY_TOKEN`. Set `CLIFFE_PUBLIC_URL` to the HTTPS browser app.
3. Run the Node service behind an HTTPS reverse proxy. Configure the proxy to serve `/webhook/whatsapp` and forward the raw request body without decoding or redaction middleware. Mount the data directory on persistent storage with access restricted to the app user. Set `WHATSAPP_ENABLED=1` and restart.
4. Enter `https://YOUR-SERVICE/webhook/whatsapp` as the callback URL, enter the same verify token in Meta and subscribe the WhatsApp Business Account to the `messages` field. Use the Meta dashboard to confirm the webhook subscription and the app's approved access and messaging permissions.
5. From an approved test sender, send `Employment`, then `Kiswahili`, then `Ardhi ya kijiji`. Confirm receipt on the phone before sharing the number. Once Meta accepts the production number and settings, the shareable address is `https://wa.me/COUNTRYCODEANDNUMBER`.

For local configuration use `node --env-file=.env server.mjs`. The Dockerfile is optional. It runs as the unprivileged Node user and expects a persistent volume at `/app/data`.

Webhook acceptance verifies Meta's signature, checks the expected phone number ID, and records a deduplicated reply before responding. A single process drains the queue with up to eight active sends. It drops inbound events older than an hour and removes recipient and reply text after success, terminal failure or expiry. Ambiguous sends are not retried to reduce duplicate messages. Explicit 429 responses receive a bounded retry. Hashed identifiers remain up to 48 hours for duplicate suppression. Run one process per database, or move claim/recovery logic to a managed shared queue before operating replicas. Meta, hosting and AI-provider terms and limits apply to their own services.

## Optional web AI routing

Set `CLIFFE_MODEL_URL` to a configured OpenAI-compatible chat completions endpoint and `CLIFFE_MODEL_NAME` to its model. Use `CLIFFE_MODEL_KEY` when the host requires authentication. Use a localhost server or HTTPS. The web UI then lets the visitor explicitly opt into sending an unmatched question to this service. The model only selects a reviewed topic. It does not write legal advice or generate citations. Set `CLIFFE_MODEL_DAILY_LIMIT` to cap optional calls per running process per UTC date (default 120). Set it to zero to disable model use. The allowance resets if the process restarts. Set `CLIFFE_MODEL_TIMEOUT_MS` to tune the timeout (default 1600 ms). Keep external provider quotas for a hard spending cap. The original guide remains available on failure, and explicit out-of-scope questions are handled locally. The static build and WhatsApp directory never call the model.

For [Colibri](https://github.com/JustVugg/colibri) on the same machine, set `CLIFFE_MODEL_URL=http://127.0.0.1:8000/v1/chat/completions` and set `CLIFFE_MODEL_NAME` to the model served by Colibri. Test the chosen model with the supplied English and Kiswahili cases before enabling it for visitors. The local server and model weights are separate installations.

## Maintain the research guides

Update `public/law.mjs` after checking the official text, applicability and later amendments. Record the dates, sections and official links used. The supplied guides start with the Office of the Attorney General and TanzLII. They include several revised editions and the 2025 labour amendments. They do not represent a full national case-law or legislation database. Use `Cliffe_GitHub_Research.csv` for architecture references. It records search metadata and a selection of closer matches. The dependency-free runtime does not vendor any listed project's source code.

## Verification

Run both verification commands before each deployment. The local, hand-written evaluation checks 47 cases. See [the repository review](research/DESIGN_REVIEW.md) for project decisions and the baseline comparison. It exercises both languages, scope checks, official source links in answer data, optional model routing with a stub, signed Meta callbacks, duplicate suppression, phone-number separation and concurrent public requests. A simulated Meta send is not evidence of real message delivery. Activate a test number to verify delivery.
