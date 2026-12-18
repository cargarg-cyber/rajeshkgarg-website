# CA Rajesh Garg — standalone website
Independent website source for rajeshkgarg.com. No Git remotes, account credentials, previous hosting IDs, private GSK Office Manager, or other proprietor's account connections are included.

## Run locally
Install Node.js 22 or newer, extract this folder and run `npm start`. Open http://localhost:3000.

## Independent GitHub and Railway deployment
1. CA Rajesh Garg creates/verifies a GitHub account using ca.rgarg@gmail.com (or signs into his existing account). Use a separate browser profile; do not authorize the old GSK GitHub identity.
2. In the new account, create a private repository named rajeshkgarg-website, and upload all extracted files and hidden folders at the repository root (not the ZIP itself).
3. Sign up/sign into Railway as CA Rajesh Garg using the new GitHub identity. Verify the account, review the current plan/pricing, and authorize only the new repository.
4. In Railway, create a project using Deploy from GitHub Repo and select the new repository. The included package.json and railway.json specify the start command and health endpoint.
5. Generate the Railway-provided public domain, test it, then add rajeshkgarg.com as a custom domain. Set only the DNS records Railway displays for this project at the domain's current DNS provider. Leave existing email MX, SPF, DKIM and DMARC records untouched. Verify HTTPS before relying on the custom domain.
6. GitHub Actions: the independent tax-news workflow can be enabled in the new repo and manually tested. It only updates public/updates.js using public news sources. On source-fetch failure, the last saved edition is retained. Verify Railway redeployment after a successful automated commit. Existing GST and TDS calendar functionality is included; separate ongoing review of official deadline notifications and extensions is still required. No original GSK automation is linked.

## Professional information
CA Rajesh Garg, Chartered Accountant; 233 Model Gram, Ludhiana 141002; +91 9814245839; ca.rgarg@gmail.com. Review profile descriptions and provisional RG monogram before public launch.

No personal password, OTP or token is required by this code.
