# Gulp + HTML Partials Boilerplate

A modern front-end starter kit powered by **Gulp 5**, supporting HTML partials with variables via `gulp-file-include`, CSS minification, JS uglification, asset copying, and live reloading with `browser-sync`.

---

## 📁 Project Structure

```text
wari2.0/
├── dist/                     # Compiled production-ready output
│   ├── css/
│   ├── js/
│   ├── images/
│   └── index.html
├── src/                      # Source files
│   ├── css/
│   │   └── style.css         # Stylesheets
│   ├── js/
│   │   └── script.js         # JavaScript files
│   ├── images/               # Raw images
│   ├── partials/             # Reusable HTML snippets
│   │   ├── header.html
│   │   ├── navbar.html
│   │   └── footer.html
│   └── index.html            # Main page importing partials
├── gulpfile.js               # Gulp workflow configuration
├── package.json              # Project dependencies & npm scripts
└── README.md
```

---

## 🚀 Quick Start

### 1. Start Development Server (Live Reload)
```bash
npm run dev
# or
npx gulp
```
- Starts a local server at `http://localhost:3000`.
- Watches `src/**/*.html`, `src/css/**/*.css`, and `src/js/**/*.js` for live changes.

### 2. Build for Production
```bash
npm run build
# or
npx gulp build
```
- Cleans `dist/`.
- Compiles HTML partials.
- Minifies CSS and JavaScript with sourcemaps.
- Copies all static assets to `dist/`.

---

## 🧩 How to Use HTML Partials

Use the `@@include` syntax provided by `gulp-file-include`:

### Simple Partial Inclusion
```html
@@include('./partials/navbar.html')
```

### Passing Variables to Partials
In `src/index.html`:
```html
@@include('./partials/header.html', {
  "title": "Wari | Houses Of Stories"
})
```

In `src/partials/header.html`:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>@@title</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="bg-gray-100">
```



https://www.youtube.com/watch?v=Xb5EeIrCpHk&list=RDXb5EeIrCpHk&start_radio=1

https://www.youtube.com/watch?v=azFMzv2IBxQ&list=RDazFMzv2IBxQ&start_radio=1


<!-- https://www.youtube.com/watch?v=-mM5_bRev5Y&list=RD-mM5_bRev5Y&start_radio=1    vithasl chant  -->
<!-- https://www.youtube.com/watch?v=_rPIXVlK2NY&list=RD_rPIXVlK2NY&start_radio=1    vithasl chant  -->

<!-- https://www.youtube.com/watch?v=kKbZL_Qcf10 last song   -->


<!-- https://www.youtube.com/watch?v=CoXK0DqFiEI&list=RDCoXK0DqFiEI&start_radio=1 for intial sound  -->