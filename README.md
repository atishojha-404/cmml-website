# CMML Website: how to edit

This is the website of the Computational Mechanics and Materials Lab (CMML),
University of Mississippi.

**🌐 Live site: https://atishojha-404.github.io/cmml-website/**

It is a **static website**. There is no server code, no database and no build
step. You can host it for free (see [Hosting](#hosting)), and anyone who can
edit a text file can update it.

---

## Where things are

```
website/
├── content/              ← EDIT THESE: all words, people, papers and news
│   ├── site.js           lab name, top menu, contact info, sponsors, footer links
│   ├── home.js           Home page: hero, welcome text, research cards, "Join us"
│   ├── people.js         PI bio, current members, alumni, collaborators
│   ├── research.js       the four research thrusts and the toolbox table
│   ├── publications.js   all papers
│   ├── news.js           news posts
│   ├── facilities.js     lab space, computing, software, partners
│   └── openings.js       open positions and how to apply
├── assets/
│   ├── images/           all pictures (put new photos here)
│   ├── css/style.css     colors and layout (Ole Miss theme)
│   └── js/site.js        builds the pages from /content (no need to edit)
└── index.html, people.html, research.html, …   one file per page
```

**For almost every update you only open a file in `content/`.**

---

## Editing rules (read once)

The content files are plain text. Open them in any text editor (VS Code,
Notepad++, TextEdit in plain-text mode, or GitHub's web editor).

1. **Change only the text inside the quotes.**
   `title: "Old title",` → `title: "New title",`
2. **Keep the commas** between items. Each `{ ... }` block in a list ends with a
   comma, except that a comma after the last one is fine too.
3. **Quotes inside text:** write `\"` for a straight double quote, or just use
   curly quotes “like this”.
4. **Simple formatting** works in most text:
   - `**bold**` → **bold**
   - `*italic*` → *italic*
   - `[link text](https://example.com)` → a link
5. Lines starting with `/*` or `//` are notes for editors. They don't appear
   on the site.

If a page shows **"This page could not be built"**, there is a typo in a
content file, usually a missing comma, quote or bracket. Press **F12** and open
the **Console** tab: it names the file and line.

---

## Common tasks

### Add a news post
Open `content/news.js`, copy one block, paste it at the top of `posts`, edit:

```js
{
  date: "2027-03",             // YYYY-MM (or just "2027")
  tag: "Defense",              // Paper, Award, Grant, Talk, Defense, Welcome, Milestone, Feature
  title: "Sabal Panthee Defends His Ph.D.",
  text: "Congratulations to Sabal on a successful defense!",
  link: { label: "Read more", href: "https://..." }   // optional, delete the line if not needed
},
```
Posts sort by date automatically. The newest 3 also appear on the Home page.
To change that number, edit `latestNewsCount` in `content/home.js`.

### Add a publication
Open `content/publications.js` and paste a new block at the top of `list`:

```js
{
  year: 2027,
  authors: "P. Ojha, S. Jiang",
  title: "Title of the paper",
  venue: "Journal Name 12(3), 456 (2027)",
  doi: "10.xxxx/xxxxx"
},
```
Year headings, numbering and the search box update by themselves. Names listed
in `highlightAuthors` (at the top of the file) are shown in bold. Add new
students there.

### Add a lab member
In `content/people.js`, copy a block in `members`:

```js
{
  name: "New Student",
  role: "Ph.D. Student, Mechanical Engineering",
  focus: "Research topic",
  email: "student@go.olemiss.edu",
  photo: "assets/images/people/new-student.jpg"   // or "" to show initials
},
```
Optional extras: `scholar: "https://..."`, `linkedin: "https://..."`,
`website: "https://..."`.

When someone graduates, delete their block from `members` and add a line to
`alumni`.

### Change an opening's status
In `content/openings.js`, edit `status: "..."`. Set `open: false` to show a grey
"closed" badge instead of a green one.

### Replace a placeholder photo
Several images are placeholders (dashed boxes with a camera icon):

| Placeholder | Where it appears |
|---|---|
| `assets/images/people/placeholder_group_photo.png` | People page, top |
| `assets/images/facilities/placeholder_lab_space.png` | Facilities, Lab Space |
| `assets/images/facilities/placeholder_hpc.png` | Facilities, HPC; Home card 4 |

The easiest way is to **replace the file with your photo under the same name**.
You can also add a new file and change the path in the content file. Keep
photos under about 300 KB (1600 px wide is plenty) so pages load fast.

### Add or remove a page from the menu
Edit `nav` in `content/site.js`. Delete a line to hide a page from the menu.

### Change the home page counters
Edit `stats` in `content/home.js`. Most numbers count themselves from the
content files (`count: "publications"`, `"members"`, `"alumni"`,
`"collaborators"`, `"researchThrusts"`), so they stay correct when you add a
paper or a person. To show a number you type yourself, such as an h-index, add
an item like `{ label: "h-index", value: 25 }`. Add `suffix: "+"` to show "25+".

### Edit or turn off the welcome pop-up
Edit `welcome` in `content/site.js`. Change `title`, `text` or `button`, or
delete the `button` line to show only the close (×) button. Set
`enabled: false` to turn the pop-up off. With `showOn: "visit"` it appears once
each time someone opens the site and stays closed while they browse. With
`showOn: "page"` it appears on every page they open.

### Add a research thrust
Copy a thrust block in `content/research.js` and give it a new `id`. Then add
a matching line to the Research drop-down in `content/site.js`
(`href: "research.html#your-id"`).

### Change colors or fonts
The Ole Miss brand colors are variables at the top of `assets/css/style.css`
(navy `#142142`, red `#CF142B`, and so on). Change a value there and the whole
site updates.

---

## Image credits (required)

Figures from Dr. Jiang's open-access *Journal of Composites Science* papers are
used under **CC BY 4.0**. Their credit lines are stored in the `credit` fields
and must stay visible under the images. Figures from other publishers
(Elsevier, Springer, IOP, ACS and others) are copyrighted. Don't add them
without the publisher's permission.

---

## Before launch: items to confirm
These come from the content document and still need someone to check them:

- [ ] Dr. Jiang's office: 201B Carrier Hall (School of Engineering page) or
      201E (course catalog). The site currently says **201B**.
- [ ] The year Dr. Jiang became Assistant Chair (`appointments` in `people.js`)
      and the courses he currently teaches.
- [ ] Members' roles (the doc marked these as unconfirmed), photos and emails.
      Spelling of "Andew Smith" (written that way in the doc).
- [ ] Alumni graduation years and current positions.
- [ ] Lab room number (site says 126 E Carrier Hall), computing hardware,
      software list, national HPC allocations.
- [ ] Status of each opening.
- [ ] Publications: compare with Google Scholar and add anything missing.
- [ ] Sponsor logos: follow each agency's logo guidelines.

---

## Previewing on your computer

The pages load their content with JavaScript, so open them through a small
local web server rather than double-clicking the file:

```bash
cd website
python3 -m http.server 8080
```
Then open <http://localhost:8080>.

(Double-clicking `index.html` works in most browsers too, since the content
files are plain scripts. The local server is just more reliable.)

---

## Hosting

Any static host works. All of these are free:

- **GitHub Pages:** push the `website` folder to a GitHub repository, then
  turn on Settings → Pages. Editors can then change content files right in
  the browser with GitHub's ✏️ button, and the site updates within a minute.
- **Netlify** or **Cloudflare Pages:** drag and drop the `website` folder.
- **University web space:** upload the folder as-is.
