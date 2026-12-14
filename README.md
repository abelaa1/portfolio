# Abel Aguilar Portfolio

This is the source for my personal website, live at [abelaguilar.tech](https://abelaguilar.tech).

I'm a Software Engineer at Google on the Data Manager front-end team, where I build the web interface advertisers use to bring their first-party data into Google Ads, Search Ads 360 and Campaign Manager 360. I'm an AI-first developer: most of my day-to-day engineering happens with AI agents in Antigravity, alongside Dart and Java. Before this I spent five years at Google as a Customer Solutions Engineer and a Network Technical Solutions Engineer. I have an M.S. in Computer Science, specializing in Machine Learning, from Georgia Tech and a B.S. in Electrical Engineering from USC.

## What's on the site

The site uses a bento grid layout in my crimson and near-black colors.

* **Home** (`index.html`): an intro, what I'm working on now, the languages and tools I work in, short Experience and Education tiles, a map of Los Angeles, the logos of where I've worked and studied (hover one to see it in color), my projects and a contact section.
* **Resume** (`resume.html`): my full work history with a paragraph for each role, plus my education.

## How it's built

It's plain HTML, CSS and JavaScript with no framework and no build step.

* `index.html` and `resume.html` are the two pages.
* `assets/css/style.css` holds all the styling, including the animations and the responsive layout.
* `assets/js/script.js` runs the typing headline, the background animation, scroll reveals and the active nav link.
* `assets/images/` has my avatar, project images and the logos.

To preview it locally, serve the folder and open http://localhost:8000:

```bash
python3 -m http.server 8000
```

## Deploying

The site is hosted on GitHub Pages from the `master` branch, and the `CNAME` file points it at abelaguilar.tech. Merging into `master` publishes the change, usually within a minute or two.

## Contact

* Email: aguilarabel165@gmail.com
* LinkedIn: [LinkedIn profile](https://www.linkedin.com/in/aaaguila/)
* GitHub: [GitHub profile](https://github.com/abelaa1)
