# Portfolio · HTML, CSS and JavaScript

<img src="https://skillicons.dev/icons?i=html,css,js,tailwind,threejs" alt="HTML, CSS, JavaScript, Tailwind CSS and Three.js" height="44">

This is an earlier version of my personal site. It uses static HTML pages, browser-side JavaScript and Three.js. For the current version, [visit my portfolio](https://shaikhhisham.netlify.app/) or [browse the React and TypeScript source](https://github.com/shamsuzzamanhisham-alt/portfilio_hisham).

## Preview locally

Run these commands with Git and Python 3 installed.

```bash
git clone https://github.com/shamsuzzamanhisham-alt/portfilio.git
cd portfilio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/) and choose **Projects**. On Windows, use `py -3` if `python3` is unavailable. Stop the server with Ctrl+C.

The homepage loads Tailwind CSS, Three.js and Font Awesome from CDNs, so those assets need an internet connection. No package installation or build step is required.

## Explore the files

| Area | Files |
| --- | --- |
| Home and navigation | [index.html](./index.html) |
| Project gallery | [projects.html](./projects.html) |
| Blog files | [blog.html](./blog.html) · [post.html](./post.html) · [blogs.json](./blogs.json) |
| Styles and scripts | [style.css](./style.css) · [script.js](./script.js) |
| Images and downloads | [images](./images) · [assets](./assets) |

When editing the site, check each page at desktop and mobile widths. Keep image paths and filename capitalization consistent with the files in the repository.
