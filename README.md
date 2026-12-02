# peachpropertytax.com

Static landing page for Peach Property Tax, hosted on GitHub Pages.

## Files

- index.html: the home page. Peach works Georgia only, so this is the Georgia page with the review form.
- georgia/index.html: sends old links to the home page
- texas/index.html: sends old links to highcountytax.com. Texas is handled by the sister firm, High County Tax, whose site lives in the `high-county-tax-desk` repository.
- styles.css, favicon.svg, form.js: shared styles, icon, and the script that submits the review form in the background
- CNAME: tells GitHub Pages to serve the site at peachpropertytax.com
- .nojekyll: tells GitHub Pages to serve the files as-is

## Publish on GitHub Pages

1. Create a repository (for example `peachpropertytax`) and push these files to the `main` branch at the repository root.
2. In the repository, open Settings, then Pages. Under Build and deployment choose Source: Deploy from a branch, Branch: main, Folder: / (root). Save.
3. Still in Settings, Pages, enter `peachpropertytax.com` in Custom domain and save. GitHub will create or confirm the CNAME file. Tick Enforce HTTPS once the DNS check passes (it can take up to an hour after the records propagate).

## DNS records (at your registrar)

Apex domain, four A records (replace any existing A or ALIAS records on the root):

| Type | Host | Value           |
|------|------|-----------------|
| A    | @    | 185.199.108.153 |
| A    | @    | 185.199.109.153 |
| A    | @    | 185.199.110.153 |
| A    | @    | 185.199.111.153 |

Optional IPv6:

| Type | Host | Value                |
|------|------|----------------------|
| AAAA | @    | 2606:50c0:8000::153  |
| AAAA | @    | 2606:50c0:8001::153  |
| AAAA | @    | 2606:50c0:8002::153  |
| AAAA | @    | 2606:50c0:8003::153  |

www subdomain, one CNAME record (replace YOUR-GITHUB-USER with the account or org that owns the repo):

| Type  | Host | Value                       |
|-------|------|-----------------------------|
| CNAME | www  | YOUR-GITHUB-USER.github.io  |

GitHub will redirect www to the apex automatically once both resolve. Do not add a CNAME on the apex; registrars that only offer CNAME or ALIAS on root should use ALIAS/ANAME pointing to YOUR-GITHUB-USER.github.io instead of the A records.

Email: these records do not affect mail. Keep or add MX records for hello@peachpropertytax.com separately with whatever mail provider you use.

## Form submissions

The free-review form goes to the tax desk app (`high-county-tax-desk` repository), at `https://app.peachpropertytax.com/api/review`. The app stores the request, shows it to staff on its Requests page with a count in the header, and where the address or parcel number matches one parcel on the rolls it opens a case with the owner's name and email filled in. The app then passes the request on to the Google Form below, so the notification email still arrives.

If the app cannot be reached, form.js posts straight to the Google Form instead, and so does the form itself when the browser has no JavaScript. Those requests arrive by email only and do not appear in the app.

The Google Form is owned by the Jajeh Group Google account (published form: https://docs.google.com/forms/d/e/1FAIpQLSd4EeCjIpzTzG01UMTmD3GytNEbWbRJPGAK2iVNdnaNoaYWnw/viewform). Each field in index.html is named after the matching question's `entry.` ID. An Apps Script project attached to the form, "Peach Property Tax website form", runs on every submission and emails the response to the address set in its `NOTIFY_TO` variable, with reply-to set to the submitter. To change where responses go, edit that variable in the script. The page sends "Georgia" in a hidden `State` field, which the notification subject and the responses sheet show next to the county. If a question is ever added or renamed in the form, update the `entry.` names in index.html, the list at the top of form.js, and `src/requests/intake.ts` in the app (the IDs are visible in the form's pre-filled link).

## Local preview

Open index.html in a browser. No build step.
