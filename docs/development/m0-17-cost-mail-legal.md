# M0-17 cost, mail, and legal notes

Retrieved 2026-12-07 from public Cloudflare documentation. No Cloudflare account, Worker, D1 database, domain, or mail route was created. These figures are not a benchmark pass, and they do not pass `INF-06`, `INF-08`, `SEC-15`, or `SEC-18`.

## Workers Free plan

Source: [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) and [Workers limits](https://developers.cloudflare.com/workers/platform/limits/).

The Workers Free plan is the default. It includes 100,000 requests per day and 10 milliseconds of CPU time per invocation. Requests to static assets are free and unlimited. The Workers Paid plan has a minimum charge of $5 USD per month.

On the free plan, the same limits page lists 128 MB of memory per isolate, 50 subrequests per invocation, 100 Workers per account, 20,000 static asset files per Worker version, and 25 MiB for one static asset file. The daily request limit resets at midnight UTC. Past that limit, Cloudflare returns error 1027.

## D1

Source: [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) and [D1 limits](https://developers.cloudflare.com/d1/platform/limits/).

D1 is on the Workers Free plan. That plan includes 5 million rows read per day, 100,000 rows written per day, 5 GB of total storage, and 10 databases. The limits page also says one free database can be at most 500 MB, while paid can be 10 GB. Daily limits reset at 00:00 UTC. The pricing page says the Workers Free plan will always include D1 for prototyping. No database was created.

## Mail

Source: [Email Service pricing](https://developers.cloudflare.com/email-service/platform/pricing/).

Email Sending and Email Routing are both listed on the Workers Free plan. On that plan, Email Sending is free only to verified destination addresses in the account. Sending to any other recipient requires the Workers Paid plan. Inbound Email Routing is listed as unlimited. Sends to verified destination addresses are free on every plan.

That is not a zero-cost path for verification or recovery mail to a new address. A new recipient is not already a verified destination. The €0 target still fits the static site and the free D1 allotment. It does not fit outbound mail to arbitrary recipients.

## Questions engineering cannot close

- A qualified review still has to decide whether a parental-consent path meets the age rules for a public account. `SEC-15` stays not started.
- No domain is selected, so Email Routing's requirement that Cloudflare manage the domain's DNS is not met.
- This note does not say the product complies with the GDPR, COPPA, or the Minecraft EULA.
