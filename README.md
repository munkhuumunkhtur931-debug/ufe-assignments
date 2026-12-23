# FIGMA DEER — Brand Book V4.0

## Files
- `manifest.json` — Figma plugin manifest
- `code.js` — plugin logic; creates the 10-page brand book
- `ui.html` — photo upload UI

## Install / run
1. Put all three files in one folder.
2. Open Figma desktop.
3. Go to Plugins → Development → Import plugin from manifest…
4. Select this folder's `manifest.json`.
5. Run the plugin.
6. Upload 4–6 or more real brand/product photos (JPG, PNG, WebP).
7. Click **GENERATE BRAND BOOK**.

## Recommended photo order
1. Hero campaign / hoodie on model or studio hero
2. Hoodie front view
3. Hoodie back view
4. Fabric macro / fleece texture
5. Label and packaging detail
6. Editorial fit / lifestyle photo

The plugin uses actual uploaded image bytes and creates native Figma image fills. All typography, frames, labels, swatches, dividers, tables and layout elements remain editable.

## Notes
- The size chart and product specifications are sample placeholders. Verify them against your production sample before publishing.
- The plugin creates pages named `FD_V4_…`. It leaves unrelated pages untouched. If pages with the same `FD_V4_` prefix already exist, it replaces those generated pages.
- If a font is unavailable, the plugin falls back to Arial.
- For best results, use high-resolution product photography (ideally 2000 px or wider), consistent lighting, and uncluttered backgrounds.
