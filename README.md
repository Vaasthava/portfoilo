# Vaasthava Sree Sai Reddy N — Online Portfolio

Static, zero-dependency portfolio website showcasing AI/ML engineering projects, OpenCV computer vision work, CloudVault biometric security architecture, published research (IJARCCE), and verified credentials.

## Structure
- `index.html` — Semantic single-page portfolio with interactive project previews and architecture modals
- `styles.css` — Responsive dark/light theme layout
- `script.js` — Theme toggle, project/credential filtering, hero workbench switcher, and live Caesar Cipher demo
- `assets/` — Real OpenCV diagnostic renders (`opencv_pipeline.png`, `opencv_composite.png`, `opencv_output.jpg`) and `Vaasthava_Resume.pdf`

## Local Preview
```powershell
cd C:\Users\Latitude\Desktop\portfolio
python -m http.server 8080
```
Then open `http://localhost:8080`.

## Deploying Online (Free Static Hosting)
1. **GitHub Pages:** Push the contents of `portfolio/` to a repository named `Vaasthava.github.io` on `github.com/Vaasthava`, then enable **Settings → Pages → Deploy from main branch**.
2. **Netlify / Vercel / Cloudflare Pages:** Drag-and-drop or connect the `portfolio/` folder as a static site (no build command required).
