/* =====================================================================
   JUSTYMIAH ENTERPRISES – SITE CONTENT
   Edit this file to change text, services, testimonials, photos and
   social links. You never need to touch index.html for routine updates.
   ===================================================================== */

window.SITE = {
  whatsappNumber: "2349161842114",          // no "+" and no spaces
  whatsappDisplay: "+234 916 184 2114",
  phoneDisplay: "0813 888 3406",
  phoneLink: "+2348138883406",

  logo: "logo.png",                   // official logo

  /* ---------------- SOCIAL MEDIA ----------------
     To add a platform: copy one block, set `icon` to one of:
     instagram, facebook, whatsapp, tiktok, x, linkedin, youtube, telegram
     Leave `url` empty ("") to hide a platform until you have its link.   */
  socials: [
    {
      name: "Instagram",
      icon: "instagram",
      handle: "@justymiahng",
      url: "https://www.instagram.com/justymiahng?jplx=aG9rOTdkMXlocThp"
    },
    {
      name: "Facebook",
      icon: "facebook",
      handle: "Justymiah Enterprises",
      url: "https://www.facebook.com/share/19WwZjQjrj/",
      fallbackUrl: "https://www.facebook.com/search/top?q=Justymiah%20Enterprises"
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      handle: "Justymiah Enterprises",
      url: "https://www.linkedin.com/company/justymiahenterprisesng/"
    },
    {
      name: "WhatsApp",
      icon: "whatsapp",
      handle: "+234 916 184 2114",
      url: "https://wa.me/2349161842114"
    }
    // ,{ name: "TikTok", icon: "tiktok", handle: "@yourhandle", url: "https://www.tiktok.com/@yourhandle" }
  ],

  /* ---------------- SERVICES ----------------
     Text only. Pictures and graphics go in the GALLERY (Our Work).   */
  services: [
    {
      title: "Business Name Registration",
      desc: "Register your business name with the Corporate Affairs Commission (CAC) and give your venture a formal legal identity."
    },
    {
      title: "Limited Company Registration",
      desc: "Incorporate your company with guidance on the documentation and details needed for a smooth registration process."
    },
    {
      title: "NGO Registration",
      desc: "Support for organisations and foundations seeking incorporation as non-governmental or incorporated trustees."
    },
    {
      title: "Annual Returns Filing",
      desc: "Stay in good standing with CAC by keeping your business or company's annual filings up to date."
    },
    {
      title: "SCUML Processing and Registration",
      desc: "Assistance with SCUML registration for businesses and establishments that are required to register."
    },
    {
      title: "Trademark",
      desc: "Help protecting your brand name and logo through trademark registration."
    },
    {
      title: "Landing Pages",
      desc: "Professional, mobile-friendly landing pages that present your business online and turn visitors into enquiries."
    }
  ],

  /* ---------------- GALLERY ----------------
     Our Work is the ONLY place for pictures and graphics.
     Each item: image path, service label, short caption, alt text.
     Leave the list empty to show 3 placeholders.                       */
  gallery: [
    { image: "cac-section.png", service: "Business Name Registration", caption: "CAC registration handled for you.", alt: "Justymiah CAC registration graphic" },
    { image: "limited-company-v2.jpg", service: "Limited Company Registration", caption: "Make your business official.", alt: "Justymiah limited company registration graphic" },
    { image: "annual-returns.jpg", service: "Annual Returns Filing", caption: "File your annual returns with CAC. Pay after service.", alt: "File your annual returns with CAC graphic" },
    { image: "scuml-registration.jpg", service: "SCUML Processing and Registration", caption: "Is your business on the official list of Designated Non-Financial Businesses and Professions?", alt: "SCUML processing and registration graphic showing the Official Gazette list" },
    { image: "landing-pages.jpg", service: "Landing Pages", caption: "Your business, one clear page.", alt: "Landing pages graphic showing a sample phone layout" },
    { image: "ngo-registration.jpg", service: "NGO Registration", caption: "Register your NGO. Fee: N150,000.", alt: "NGO registration graphic: you receive a certificate of incorporation and a certified copy of your constitution" },
    { image: "trademark-registration.jpg", service: "Trademark", caption: "Get your trademark done within 2 - 5 days. Fee: N55,000.", alt: "Trademark registration graphic: done within 2 to 5 days, you receive an acknowledgement letter and an acceptance letter" }
  ],

  /* ---------------- VIDEOS ----------------
     Shown inside Our Work, after the graphics. Leave empty to hide.
     Three ways (use one per item):
       { title: "Short title", service: "Service name", file: "my-video.mp4", poster: "my-video.jpg" }   <- file in this folder (poster is optional)
       { title: "Short title", service: "Service name", youtube: "https://youtu.be/XXXXXXXXXXX" }       <- plays on the page
       { title: "Short title", service: "Service name", url: "https://www.facebook.com/..." }           <- opens Facebook, Instagram or TikTok (add label: "Watch video" to change the button text)
     Keep files short (under 25 MB) so GitHub on a phone accepts them. */
  videos: [
    { title: "Building and setup - Full video", service: "Landing Pages", url: "https://x.com/Amoreladeh1/status/2132848612832891125", label: "Watch on X" },
    { title: "Building and setup - Part 1", service: "Landing Pages", youtube: "https://youtube.com/shorts/27At0RtbL5U" },
    { title: "Building and setup - Part 2", service: "Landing Pages", youtube: "https://youtube.com/shorts/BCq29qJ1AnQ" }
  ],

  /* ---------------- TESTIMONIALS ----------------
     Only add real, approved testimonials. While the list is empty,
     clearly labelled placeholders are shown.                           */
  /* ---------------- THANK-YOU POSTS ----------------
     The company's own real thank-you posts to clients, shown in the
     "What our clients say" section. Each: { image, label, alt }      */
  thanks: [
    { image: "thanks-collage1.jpg", label: "Company incorporation", alt: "Justymiah thank-you post of 10 July 2019 beside the client's registration certificate" },
    { image: "thanks-collage2.jpg", label: "Business name registration", alt: "Justymiah thank-you post of 17 May 2019 beside the client's registration certificate" },
    { image: "thanks-lucence.jpg", label: "Company incorporation", alt: "Thank you for allowing us serve you: Lucence Beauty Limited" },
    { image: "thanks-tbaj.jpg", label: "Company incorporation", alt: "Thank you for allowing us serve you: TBAJ Express Limited" },
    { image: "thanks-motoka.jpg", label: "Company incorporation", alt: "Thank you for allowing us serve you: Motoka Hub Limited" }
  ],

  testimonials: [
    // COPY THIS LINE, remove the leading // and fill it in. Add a comma between entries.
    // { name: "Client or business name", quote: "Their actual words.", service: "Limited Company Registration", photo: "client.jpg" }
  ],

  /* ---------------- REVIEW FORM ----------------
     Paste your Google Form link here to show a "Write a review" button
     under the testimonials. Leave "" to hide the button.
     Replies go to your Google Form, you read them and only add the
     approved ones to the testimonials list above.                    */
  reviewForm: "https://docs.google.com/forms/d/e/1FAIpQLScIPSdpSXDzdKXEEbI57OxMt56QfanImHzaCwmgtpgMMgZJ0w/viewform?usp=header",


  /* ---------------- FAQ ---------------- */
  faqs: [
    {
      q: "What do I need to register a business name?",
      a: "Requirements can change, so we confirm the current list with you. Generally you will need to provide your proposed business name(s), nature of business, business address and valid personal identification. Message us and we will guide you."
    },
    {
      q: "What is the difference between a business name and a limited company?",
      a: "A registered business name is typically used by an individual or partnership, while a limited company is a separate legal entity with shareholders and directors. We can explain which better fits your plans."
    },
    {
      q: "Can you help register an NGO or foundation?",
      a: "Yes. We assist organisations with the process of incorporation. Requirements depend on the type of organisation, so contact us with your objectives and we will advise on next steps."
    },
    {
      q: "Why does my business need to file annual returns?",
      a: "Registered businesses and companies are expected to file annual returns with CAC to remain compliant. Tell us your registration type and we will help you understand what applies to you."
    },
    {
      q: "What is SCUML and does my business need it?",
      a: "SCUML is the Special Control Unit against Money Laundering. Some categories of business are required to register. We can help you check whether your business is affected and assist with the process."
    },
    {
      q: "Why should I register a trademark?",
      a: "A trademark helps protect your brand name or logo and shows customers what is genuinely yours. We can guide you through starting the process."
    },
    {
      q: "What does Landing Page Development include?",
      a: "A focused, mobile-friendly web page that explains your services and directs visitors to contact you, for example through WhatsApp. Message us with your business details for a discussion."
    }
  ]
};
