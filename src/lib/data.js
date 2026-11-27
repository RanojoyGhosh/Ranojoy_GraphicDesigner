export const WA_NUMBER = "919382290197";
export const WA_DEFAULT_TEXT =
  "Hi Ranojoy, I saw your portfolio and want to discuss a design project.";
export const waLink = (text) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text || WA_DEFAULT_TEXT)}`;

// Optional form backup (Google Apps Script → Google Sheet + email).
// Set REACT_APP_GOOGLE_SCRIPT_URL in frontend/.env — see /app/apps-script/SETUP.md.
export const GOOGLE_SCRIPT_URL = process.env.REACT_APP_GOOGLE_SCRIPT_URL || "";

export const SOCIALS = [
  { name: "Instagram", handle: "@ranojoyghosh_", url: "https://www.instagram.com/ranojoyghosh_" },
  { name: "Email", handle: "ranojoyghosh9999@gmail.com", url: "mailto:ranojoyghosh9999@gmail.com" },
  { name: "WhatsApp", handle: "+91 93822 90197", url: waLink() },
  { name: "Facebook", handle: "@RanojoyGhoshh", url: "https://www.facebook.com/RanojoyGhoshh/" },
  { name: "YouTube", handle: "@Ranojoy-Ghosh", url: "https://www.youtube.com/@Ranojoy-Ghosh" },
];

const pub = (p) => `${process.env.PUBLIC_URL}${p}`;

export const PROJECTS = [
  {
    id: "work-01",
    num: "01",
    title: "SGMG — Social Post",
    category: "Social media post / Real estate",
    desc: "\"A home is not where life happens. It is where life belongs.\"",
    poster: pub("/assets/posters/work-01.jpg"),
    image: pub("/assets/designs/work-01.jpg"),
    type: "Social media post",
    platform: "Instagram · Facebook",
    did: "A bold headline over an evening render of the building, with the SGMG logo and a clean arrow call to action.",
  },
  {
    id: "work-02",
    num: "02",
    title: "SGMG — Ad Creative",
    category: "Ad creative / Real estate",
    desc: "\"Room to grow. Space to live.\" — built to drive enquiries.",
    poster: pub("/assets/posters/work-02.jpg"),
    image: pub("/assets/designs/work-02.jpg"),
    type: "Ad creative",
    platform: "Instagram · Facebook ads",
    did: "A day-to-night split backdrop, layered headline type and an \"Explore SGMG residences\" button in the brand colours.",
  },
  {
    id: "work-03",
    num: "03",
    title: "SGMG — Mood Board",
    category: "Brand identity / Real estate",
    desc: "Logo, palette, type and stationery for a real estate group.",
    poster: pub("/assets/posters/work-03.jpg"),
    image: pub("/assets/designs/work-03.jpg"),
    type: "Brand identity",
    platform: "Logo · Stationery · Social",
    did: "Primary and alternative logos, a five-colour palette, typography, a letterhead, a business card and branded social posts.",
  },
  {
    id: "work-04",
    num: "04",
    title: "7th Heaven — Social Post",
    category: "Social media post / Bakery",
    desc: "\"Some cravings don't need a reason. Just cake.\"",
    poster: pub("/assets/posters/work-04.jpg"),
    image: pub("/assets/designs/work-04.jpg"),
    type: "Social media post",
    platform: "Instagram · Facebook",
    did: "A rich hero cake shot, warm script and bold type that make the product the star, with the 7th Heaven mark.",
  },
  {
    id: "work-05",
    num: "05",
    title: "7th Heaven — Ad Creative",
    category: "Ad creative / Bakery",
    desc: "\"Craving something sweet?\" with an order button front and centre.",
    poster: pub("/assets/posters/work-05.jpg"),
    image: pub("/assets/designs/work-05.jpg"),
    type: "Ad creative",
    platform: "Instagram · Facebook ads",
    did: "The product counter as backdrop, \"Cakes • Pastries • Desserts\" and an \"Order from 7th Heaven today\" call to action.",
  },
  {
    id: "work-06",
    num: "06",
    title: "7th Heaven — Mood Board",
    category: "Brand identity / Bakery & café",
    desc: "A warm brand kit for a bakery & café.",
    poster: pub("/assets/posters/work-06.jpg"),
    image: pub("/assets/designs/work-06.jpg"),
    type: "Brand identity",
    platform: "Logo · Stationery · Social",
    did: "Chef-hat logo with alternatives, a brown-and-gold palette, typography, a letterhead, a business card and social posts.",
  },
  {
    id: "work-07",
    num: "07",
    title: "Furnistaa — Social Post",
    category: "Social media post / Home furnishing",
    desc: "\"Good interiors are felt before they are noticed.\"",
    poster: pub("/assets/posters/work-07.jpg"),
    image: pub("/assets/designs/work-07.jpg"),
    type: "Social media post",
    platform: "Instagram · Facebook",
    did: "A calm bedroom scene with soft, elegant type and a brush-stroke highlight that matches the brand's quiet luxury.",
  },
  {
    id: "work-08",
    num: "08",
    title: "Furnistaa — Ad Creative",
    category: "Ad creative / Home furnishing",
    desc: "\"A better room starts with better fabric.\"",
    poster: pub("/assets/posters/work-08.jpg"),
    image: pub("/assets/designs/work-08.jpg"),
    type: "Ad creative",
    platform: "Instagram · Facebook ads",
    did: "Serif and sans type pairing, a curated fabric scene and an \"Explore FURNISTAA\" button for paid social.",
  },
  {
    id: "work-09",
    num: "09",
    title: "Furnistaa — Mood Board",
    category: "Brand identity / Home furnishing",
    desc: "Logo, palette and stationery for a furnishing brand.",
    poster: pub("/assets/posters/work-09.jpg"),
    image: pub("/assets/designs/work-09.jpg"),
    type: "Brand identity",
    platform: "Logo · Stationery · Social",
    did: "F-mark logo and alternatives, an earthy palette, typography, a letterhead, a business card and branded social posts.",
  },
];

export const SERVICES = [
  { icon: "smartphone", title: "Social Media Posts", desc: "Scroll-stopping posts and stories that look on-brand and make people tap.", ideal: "Creators & small brands" },
  { icon: "youtube", title: "YouTube Thumbnails", desc: "Bold, readable thumbnails built to win the click in a crowded feed.", ideal: "YouTubers" },
  { icon: "poster", title: "Posters", desc: "Event, offer and promo posters that grab attention from a distance.", ideal: "Events & local businesses" },
  { icon: "logo", title: "Logos", desc: "Simple, memorable logos that work from a profile picture to a shop sign.", ideal: "New brands" },
  { icon: "brochure", title: "Brochures & Menu Cards", desc: "Clean layouts that make your products, prices and menu easy to read.", ideal: "Cafés, restaurants & shops" },
  { icon: "megaphone", title: "Ad Creatives", desc: "Ad designs with a clear offer and a strong call to action, built to convert.", ideal: "Businesses & agencies" },
];

export const AUDIENCES = [
  {
    who: "Creators & YouTubers",
    pain: "Your content is great — but your thumbnails and posts don't get the click.",
    result: "I design thumbnails and posts that stand out in the feed and make people tap.",
  },
  {
    who: "Brands & Businesses",
    pain: "Your brand doesn't look as professional online as it really is.",
    result: "Eye-catching posts, ad creatives and brand materials that make your brand attractive and memorable.",
  },
  {
    who: "Cafés & Local Shops",
    pain: "Your place feels great in person — but your menu and posters don't show it.",
    result: "Menu cards, posters and promos that attract customers and make your café look as good as it feels.",
  },
];

// Client testimonials (shown between "How we'll work" and the quote band).
// Only add real words from real clients. The section stays hidden while this is empty.
// Example shape:
// { quote: "Client's exact words.", name: "Client name", role: "Brand or channel", project: "What you made for them", rating: 5 },
// rating is optional: the stars the client actually gave you (1 to 5).
export const TESTIMONIALS = [];

export const PROCESS = [
  { title: "Brief", desc: "You share your idea, brand details and references on WhatsApp — that's it, we start." },
  { title: "Design", desc: "First draft with layout, colours, type and imagery tuned to your brand." },
  { title: "Revise", desc: "Feedback rounds until the design feels right." },
  { title: "Deliver", desc: "Final files in the right sizes and formats — ready to post or print." },
];

export const FAQS = [
  { q: "What do you need from me to start?", a: "Your brand details (logo and colours if you have them), the text you want on the design, the size or platform, and any references you like. I take it from there." },
  { q: "Which formats do you design for?", a: "Instagram and Facebook posts and stories, YouTube thumbnails, posters, logos, brochures, menu cards and ad creatives — sized for screen or print." },
  { q: "Which files will I get?", a: "High-quality files ready to post or print, in the sizes you need. <!-- CONFIRM: file types and whether editable source files are included -->" },
  { q: "How do revisions work?", a: "We agree on the plan first, then you give feedback in rounds until the design feels right — no surprises mid-project. <!-- CONFIRM: number of revision rounds -->" },
  { q: "How do we start?", a: "Message me on WhatsApp with what you need. I'll reply with a simple plan, a timeline and the next steps — usually within a few hours." },
];
