# Crestridge Western Training — Website

A clean, self-contained rebuild of your site, ready to host on **Hostinger**.
Built as plain HTML + CSS + a little JavaScript (plus one optional PHP file for
the contact form), so it runs on any standard web host — no database, no builder
account, nothing tied to your old provider.

The name has been changed from **Crestridge Western College → Crestridge Western
Training** everywhere (page text, headings, the logo wordmark, footer, page
titles and meta tags). Your colours, layout, and crest style are kept.

---

## What's included

| Page | File |
|------|------|
| Home | `index.html` |
| About Us | `about-us.html` |
| Admission | `admission.html` |
| Programs (CPD courses) | `programs.html` |
| Medical Office Assistant | `medical-office-assistant.html` |
| Future Programs | `future-programs.html` |
| Contact | `contact.html` |
| FAQ | `faq.html` |
| Resources | `resource.html` |
| Privacy Policy | `privacy-policy.html` |
| Student Code of Conduct | `student-code-of-conduct.html` |
| Terms and Conditions | `terms-and-condition.html` |
| Announcement: Education Provider | `education-provider.html` |
| Announcement: First Course Approved | `first-course-approved.html` |
| 404 error page | `404.html` |
| Contact form handler (PHP) | `contact-handler.php` |
| Server config | `.htaccess` |
| Styles / scripts | `assets/css/styles.css`, `assets/js/main.js` |

The "hidden but active" pages from your old site (resources sub-pages, the two
announcement detail pages, future programs) are all included so nothing 404s.

---

## How to put it on Hostinger (5 minutes)

1. Log in to Hostinger → **hPanel** → your site → **File Manager**.
2. Open the **`public_html`** folder (delete any placeholder `default.php`/
   `index.html` already in there).
3. Upload the **contents of this folder** (not the folder itself) into
   `public_html`. The easiest way: zip this folder, upload the zip, then use
   File Manager's **Extract** option.
   - Make sure `index.html`, `assets/`, and `.htaccess` all sit directly inside
     `public_html`.
   - `.htaccess` starts with a dot — if you don't see it, enable
     "show hidden files" in File Manager settings.
4. Visit your domain. Done.

> Tip: you can also drag-and-drop via **FTP** (FileZilla) using the FTP details
> in hPanel → Files → FTP Accounts.

---

## Contact form

`contact.html` posts to `contact-handler.php`, which emails the enquiry to you.

- Open `contact-handler.php` and set the line `$to = "...";` to the address that
  should receive enquiries (currently `education@crestridgewesterntraining.ca`).
- PHP `mail()` works on Hostinger out of the box. For better deliverability you
  can later switch it to SMTP, but it's not required to go live.

If you'd rather not use PHP at all, you can point the form at a free service
(Formspree, Web3Forms, etc.) by changing the form's `action` in `contact.html`.

---

## Your logo

Your original logo image has the word **"College"** baked into the picture, so it
couldn't simply be reused with the new name. Instead the header shows your crest
(rebuilt as a crisp, scalable graphic) next to editable text that reads
**CRESTRIDGE WESTERN / Training**. That keeps the look while making the rename
real. To drop in your own single-image logo instead, see
`assets/img/README.txt`.

---

## Photos

The site is fully working with built-in graphic panels (no external image files).
Your old photographs lived on your previous host's image server, which couldn't
be reached from the build environment, so they aren't bundled. To add them later,
see `assets/img/README.txt` — it's a simple drop-in.

---

## Editing later

Everything is hand-editable HTML. To change wording, open the relevant `.html`
file and edit the text. Colours live at the top of `assets/css/styles.css` (the
`--maroon` variables). The header and footer are repeated in each page, so if you
change a nav link, update it in each file (or re-run `build.py` if you have
Python — it regenerates all pages from one place).

---

## Editing your site later (important)

A full, plain-English, step-by-step guide is included:

- **`EDITING-GUIDE.md`** (and the Word version **`Crestridge-Website-Editing-Guide.docx`**)

It covers how to change text, swap any image, change prices, add a new course
(card + page), add a review, add an announcement, change colours, and replace the
BC Housing stamp — all through Hostinger's File Manager, no coding needed.

The HTML files also contain helpful built-in notes (HTML comments) at the key
spots: look for `ONE COURSE CARD`, `COURSE PAGE TEMPLATE`, `TESTIMONIALS SLIDER`,
and `ANNOUNCEMENTS SLIDER`.
