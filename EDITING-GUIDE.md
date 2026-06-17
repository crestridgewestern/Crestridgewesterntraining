# Crestridge Western Training — Website Editing Guide

This guide explains, step by step, how to change anything on your website after it is hosted on Hostinger. No coding experience is needed. Every change is made in Hostinger's File Manager, which works like the file explorer on your computer.

## 1. The big picture (read this first)

Your website is a set of plain files in a folder called public_html on Hostinger. The pages end in .html, the look-and-feel is in one file (assets/css/styles.css), and all your pictures live in the assets/img folder. To change something you open the right file, edit it, and save. That is it.

Tip: before editing any file, make a backup copy. In File Manager, right-click the file and choose Copy, or download it to your computer first. If anything breaks, you can put the copy back.

## 2. Where each page lives (folder map)

Your pages are organised into folders inside public_html so they are easy to find:
- index.html — the Home page (kept at the top so the website loads)
- pages/about/ — the About page
- pages/admission/ — the Admissions page
- pages/contact/ — the Contact page
- pages/programs/ — the main course list (programs.html)
- pages/programs/courses/ — one file for each individual course
- pages/announcements/ — each announcement page
- pages/policies/ — privacy policy, terms, code of conduct, resources
- pages/faq/ — the FAQ page
- assets/img/ — all pictures   |   assets/css/ — colours and styling   |   assets/js/ — small scripts

> **Note:** All the links between pages are already set up. If you move a file to a different folder yourself, its links may need updating, so it is easiest to keep files in their folders.

## 2. How to open and edit a file on Hostinger
1. Log in to Hostinger and open hPanel.
1. Click Websites, then Manage on your site.
1. In the left menu click Files, then File Manager.
1. Open the public_html folder. This is your website.
1. Find the file you want to change (see the file list in section 11).
1. Right-click the file and choose Edit. A text editor opens.
1. Make your change, then click Save (top right).
1. Refresh your website in the browser to see the change. If you do not see it, hold Shift and refresh to clear the cache.

## 3. How to change wording (text)

Open the page you want to edit (for example about-us.html). Use the editor's Find feature (Ctrl+F) to search for the words you want to change. Type the new words in place of the old ones, keeping everything that looks like <this> or &#8217; exactly as it is. Save the file.

> **Note:** Only change the words between the tags. The tags in angle brackets, like <p> and </p>, control the layout. If you delete one by accident, paste your backup copy back.

## 4. How to change or replace a picture

Every picture is a file in the assets/img folder. The easiest way to swap a picture is to give your new picture the exact same file name as the old one, then upload it to replace it.
1. Decide which picture you want to change and find its file name in the table in section 11 (for example, the About page picture is about.jpg).
1. On your computer, rename your new picture to that exact name (for example about.jpg). Keep the .jpg ending.
1. In File Manager open public_html, then assets, then img.
1. Click Upload (top right) and choose your new file. When it asks to overwrite the existing file, say yes.
1. Refresh your website. The new picture appears everywhere that picture is used.

> **Note:** Picture size: for big banner photos use a wide image (about 1600 pixels wide). The home page uses two separate pictures: hero-web.jpg for computers and hero-mobile.jpg for phones. Replace both if you change the home banner.

## 5. How to change a price

Prices only appear on each individual course page (not on the main course list). Open the course page you want (for example pages/programs/courses/cpd1001-bc-building-code-part-1.html), press Ctrl+F, and search for $176 (or $389 for a bundle). Type the new price in its place and save.

## 6. How to add a new review (testimonial)

Reviews are on the home page, in index.html. Open index.html (the home page, at the very top of public_html) and search for TESTIMONIALS SLIDER. Just below it you will see blocks that each start with <div class="quote">. To add a review:
1. Select one whole block, from <div class="quote"> to its matching </div></div> on the same group of lines, and copy it.
1. Paste the copy right after, on a new line, still inside the slider-track.
1. In your pasted copy change four things: the initials (for example RB), the bold title, the role and city, and the quote text. Also change the name at the bottom.
1. Save. The new review automatically joins the slider, and visitors can slide to it with the arrows.

## 7. How to add a new announcement

Announcements are also on the home page in index.html (top of public_html). Search for ANNOUNCEMENTS SLIDER. Copy one block that starts with <article class="post">, paste it as the first item so it shows first, and change its picture, title, date, text, and the More link. Save.

If the announcement needs its own full page, copy an existing announcement page (for example pages/announcements/education-provider.html), rename the copy, edit its words, and point the More link to the new file name.

## 8. How to add a brand-new course (card plus page)

Adding a course is two steps: create the course page, then add a card that links to it on the programs page.

### Step A: create the course page
1. In File Manager, find an existing course page that is most similar (in pages/programs/courses/, for example cpd1006-disputes-liens-warranty.html).
1. Right-click it and choose Copy, then rename the copy to your new course, for example cpd1007-your-topic.html. Use lowercase letters and dashes, no spaces.
1. Open the new file and edit: the banner picture, the title, the summary, the What you will learn bullets, the Course content sections, the price, the CPD points, and the time. The comment at the top of the file points out where the course details are.
1. Upload a picture for the course into assets/img (for example cpd1007.jpg) and make sure the file uses that name.

### Step B: add the card on the programs page
1. Open pages/programs/programs.html and search for ONE COURSE CARD. Copy one whole <article class="course"> block.
1. Paste it where you want it to appear. The top of the list shows first (newest).
1. In your pasted card change the picture, the title, the CPD points, the four bullets, and the View Course link so it points to your new page (for example cpd1007-your-topic.html).
1. To make the filter buttons work for it, set data-year to the year (for example "2026") and data-type to "single" for a normal course or "bundle" for a bundle, at the top of the <article> tag.
1. Save. Your course now appears on the list and links to its page.

## 9. How to change the colours

All colours come from the top of one file: assets/css/styles.css. Open it and look at the lines near the very top that begin with --maroon, --gold, and so on. Change the colour code (for example #6e1d2c) to a new one and save. The whole site updates at once. Only change the colour codes; leave the names alone.

## 10. How to change the BC Housing stamp

The stamp picture is assets/img/cpd-stamp.webp (with a backup copy cpd-stamp.png). To replace it, upload a new image with the same name cpd-stamp.webp into assets/img and overwrite. It will update on the programs page and every course page.

## 11. Picture file reference

Here is where each picture is used and the file name to replace in assets/img.

| Where it appears | File name to replace |
| --- | --- |
| Home banner (computer) | hero-web.jpg |
| Home banner (phone) | hero-mobile.jpg |
| About page | about.jpg |
| Admissions page | admissions.jpg |
| Announcement: Six courses | ann-six-courses.jpg |
| Announcement: Education Provider | ann-ep.jpg |
| Announcement: First course | ann-first-course.jpg |
| CPD1001 course | cpd1001.jpg |
| CPD1002 course | cpd1002.jpg |
| CPD1003 course | cpd1003.jpg |
| CPD1004 course | cpd1004.jpg |
| CPD1005 course | cpd1005.jpg |
| CPD1006 course | cpd1006.jpg |
| 2025 bundle | bundle-2025.jpg |
| 2026 bundle | division-b.jpg |
| BC Housing stamp | cpd-stamp.webp |

## 12. Saving and going live

Every change you save in File Manager is live immediately. There is no separate publish button. Just save and refresh your website. If you ever do not see your change, hold Shift and refresh, or clear your browser cache.

## 13. If something looks broken

Put back the backup copy you made before editing. If you did not make one, re-upload the original file from the website package you were given. Because each page is a separate file, a mistake on one page never affects the others.

## 14. Where to find the built-in notes

Many files contain helpful notes written inside them. When you open a file in the editor you will see lines that begin with <!-- and end with -->. These are comments that are invisible to visitors and exist only to guide you. Look for notes like ONE COURSE CARD, TESTIMONIALS SLIDER, ANNOUNCEMENTS SLIDER, and COURSE PAGE TEMPLATE.
