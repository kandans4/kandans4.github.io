# Kandan Saheba — portfolio

Static HTML, CSS and JavaScript hosted on GitHub Pages. No application server, database, or ChatGPT sign-in is required for the public site.

## Edit without coding

Open https://app.pagescms.org, sign in with GitHub, and grant its GitHub App access to ONLY this portfolio repository. Select the main branch, choose a page, and edit the labeled text boxes. Use PAM screenshots to upload images, add captions and image descriptions, and reorder entries. Save commits to GitHub; the Publish portfolio workflow rebuilds and deploys the site. Upload only images intended to be public; repository history retains earlier versions.

This editor uses forms, not the previous in-page editor. Existing unpublished drafts remain in the old Sites editor and have not been published or copied here. Only published website content was migrated.

## Files

- content/*.json: editable text and screenshot data
- .pages.yml: Pages CMS field and media configuration (JSON is valid YAML)
- templates/: page layouts
- public/: CSS, JavaScript, images and downloadable resume
- build.mjs: dependency-free static build
- .github/workflows/pages.yml: automatic deployment

Run `node build.mjs` locally. Keep template text keys stable. export.mjs and prepare-cms.mjs are one-time migration scripts; do not rerun them after editing content because they overwrite it.

## Cutover checklist

1. Confirm GitHub Pages preview and connect Pages CMS.
2. Configure kandansaheba.me in this repository's Pages settings before changing DNS.
3. At GoDaddy, replace apex website A records with 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153. Preserve mail, verification and unrelated records. Remove/replace old apex AAAA records if they point elsewhere. If using www, set its CNAME to kandans4.github.io.
4. Wait for DNS/certificate provisioning, enforce HTTPS, and verify every page and resume.
5. Only after cutover, redirect the old chatgpt.site public pages to the custom domain, or remove their indexing. Preserve any unpublished drafts before retiring the old editor.
6. Submit sitemap.xml in Google Search Console. Search labels update after recrawling and are not guaranteed immediately.
