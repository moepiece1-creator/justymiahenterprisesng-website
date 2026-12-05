# Justymiah Enterprises website (phone-friendly version)

All files sit in one folder. No subfolders.

Files:
- index.html  - page text and headings
- config.js   - phone numbers, services, testimonials, gallery, FAQ, social links
- style.css   - colours and fonts
- main.js     - page code (leave as is)
- logo.png    - official logo

Edit a file: open it in GitHub, tap the pencil icon, change the text between quote marks, tap Commit changes. The live site updates in a minute or two.

Add a photo: tap Add file > Upload files, choose the photo, Commit. Then in config.js use its file name, e.g. image: "business-name.jpg" (service card) or photo: "ada.jpg" (testimonial). Use short names with no spaces. Keep photos under 300 KB.

Add a testimonial: in config.js find testimonials: [ ... ] and add a line:
{ name: "Ada Stores", quote: "Their actual words.", service: "Business Name Registration", photo: "ada.jpg" },

Add a social platform: copy a block in socials in config.js and set icon (instagram, facebook, whatsapp, tiktok, x, linkedin, youtube, telegram) and url.

Custom domain later: add it in Netlify under Domain settings and copy the DNS records to your domain registrar.
