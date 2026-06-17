IMAGE FOLDER
============

The site currently uses NO external image files — the crest logo and all the
section backgrounds are drawn with built-in SVG/CSS so the site is 100% self
contained and loads fast on Hostinger.

If you'd like to use your own photographs or your exact logo file instead,
this is where they go. Two easy swaps:

1) YOUR REAL LOGO
   - Drop your logo file here, e.g.  logo.webp  (or logo.png)
   - Open  assets/css/styles.css  is NOT needed; instead the crest is an inline
     SVG inside each page. The simplest path: open any page, find the block that
     starts with  <svg class="crest ...>  and replace that whole <svg>...</svg>
     with:   <img src="assets/img/logo.webp" alt="Crestridge Western Training"
             style="height:48px;width:auto">
     (The header crest appears in the same spot on every page.)
   - Tip: your original logo image has the word "College" baked into it. That's
     why the rebuilt header uses the crest + separate text "CRESTRIDGE WESTERN /
     Training" — so the name change is real and editable. If you want a single
     image logo that says "Training", create it once and use the <img> swap above.

2) PHOTOGRAPHS (hero, announcements, testimonials)
   The original photos live on your old host's image server, which I could not
   download from this environment. To use them:
     - Save each photo into this folder.
     - In the relevant page, the coloured panels (class "thumb" / "hero-crest")
       can be replaced with <img src="assets/img/your-photo.webp" ...>.
   Everything works without this step — photos are an optional upgrade.
