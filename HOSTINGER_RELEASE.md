# Hostinger release and rollback

The public site is built from this repository. The file manager's **Deploy** control is its editor workflow, not a Git deployment connection. The current update path is a versioned ZIP in `public_html`; old ZIPs remain available for rollback.

## Prepare

From the repository root:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/prepare-hostinger-release.ps1 -PreviousArchive Amaanity_Release_20261215_v2.zip
```

The script runs the existing checks, builds route HTML, checks canonical URLs and assets, then writes a versioned code ZIP and SHA-256 manifest under `work/`. Add `-AllAssets` only when changing static images or fonts. The regular code archive reuses existing media already on Hostinger.

## Publish

Upload the new ZIP to `public_html` in Hostinger File Manager. Select it and choose **Extract to → Here, replacing existing files**. Verify the homepage, a service page, a journal page, robots.txt, sitemap.xml, Markdown content negotiation and the MCP card/endpoint. Preserve the prior ZIP until those checks pass. A previous release is `Amaanity_Release_20261215_v2.zip` in `public_html`.

## Roll back

If the release fails, select the previous versioned ZIP in `public_html` and choose **Extract to → Here, replacing existing files**. Hashed JavaScript and CSS assets are retained, so the previous HTML can load its old bundles. This procedure restores the files in the previous ZIP; files introduced only by the failed release remain on disk until reviewed. Recheck the homepage after rollback. Do not delete the WordPress installation or older archives as part of routine release work.

A fully atomic switch would require moving the public document root to a versioned release directory or configuring a deployment pipeline on Hostinger. This site currently shares `public_html` with WordPress files and a PHP inquiry endpoint, so that change needs a separate migration and live verification.
