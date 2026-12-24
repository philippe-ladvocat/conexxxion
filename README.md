# CONNEXXXION — GitHub Pages Deployment

## How to Upload
1. Upload your `index.html` (from the preview canvas) into the root of this folder, right next to `manifest.json` and `sw.js`.
2. Drop your 10 cropped tarot character PNGs into `assets/tokens/` using these exact lowercase filenames:
   - `sun.png`
   - `moon.png`
   - `star.png`
   - `lovers.png`
   - `fool.png`
   - `magician.png`
   - `wheel.png`
   - `hermit.png`
   - `justice.png`
   - `strength.png`
   The app uses these images for player tokens and falls back to its built-in artwork if an image is unavailable.
3. *(Optional)* Add `icon-192.png` and `icon-512.png` into `assets/icons/` for custom home-screen icons when players install the PWA on iOS/Android.
4. Push this folder to your GitHub repository and enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
