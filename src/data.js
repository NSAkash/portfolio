// All site content lives here. Numbers come from Documentation/Meta_Ads_Performance_Section.md
// (Meta Ads Manager exports + screenshots). Edit text here, not in the HTML.

export const site = {
  name: 'Nazmus Sakib Akash',
  shortName: 'Akash',
  headline: 'Web development · Digital marketing · Creative solutions',
  subline: 'Meta Ads specialist who builds websites with AI, and creates videos with AI.',
  tags: ['Meta Ads', 'AI-built websites', 'AI video'],
  linkedin: 'https://www.linkedin.com/in/nazmussakibakash',
  // Stored in two parts and joined in the browser, so simple spam scrapers can't read it from the code.
  email: ['nazmussakib1044', 'gmail.com'],
  cvUrl: '', // TODO: add /cv/Nazmus-Sakib-Akash-CV.pdf once the public copy (no phone/address) is ready
  location: 'Based in Malta. Available for remote work.',
};

export const metrics = [
  { value: '1.37M+', label: 'impressions delivered across 51 Meta ad sets', project: 'conversations' },
  { value: '4,645', label: 'customer conversations started from messaging ads', project: 'conversations' },
  { value: '63%', label: 'lower cost per lead than similar advertisers, for a client', project: 'leads' },
  { value: '115K+', label: 'post engagements at under $0.001 each', project: 'engagement' },
];

export const groups = [
  { id: 'ads', label: 'Ads results' },
  { id: 'web', label: 'Websites' },
  { id: 'video', label: 'AI video' },
];

// kind: 'client' | 'own' | 'site' | 'concept' (fictional brand, built to show skills); shown honestly on every card
export const projects = [
  {
    id: 'leads', group: 'ads', kind: 'client',
    title: 'Lead generation for a children’s e-book brand',
    metric: '$3.49', metricLabel: 'per lead, 63% below similar advertisers',
    period: '27 Dec 2025 – 26 Jan 2026',
    problem: 'A seller of children’s digital e-books needed a steady flow of leads from Facebook and Instagram without overspending on a small budget.',
    strategy: 'Set up the client’s own Meta ad account and run a lead-generation campaign on Facebook and Instagram.',
    execution: 'Built the ad account, then launched and managed lead-objective ads for the client.',
    results: [
      '103 leads at $3.49 each, $359.10 spent',
      'Meta’s median for similar advertisers in the same period was $9.43 per lead',
      'Cost per lead 63% lower than that benchmark',
    ],
    images: [{ src: '/img/client-leads-results.jpg', alt: 'Meta Ads Manager: 103 leads, $3.49 per lead, $359.10 spent, median for similar ad sets $9.43' }],
    note: 'Client name withheld. Screenshot from Meta Ads Manager.',
  },
  {
    id: 'conversations', group: 'ads', kind: 'own',
    title: 'Chat-first selling for my e-commerce brands',
    metric: '4,645', metricLabel: 'conversations, cost per chat down 81% in six months',
    period: '2024 – 2026',
    problem: 'Most of our customers order through chat rather than a checkout page. In February 2025 each new conversation cost BDT 20.64 (about $0.17), too much to scale.',
    strategy: 'Run messaging-objective campaigns built around single products and offers, try many creatives, and keep the formats that started chats most cheaply.',
    execution: '30 messaging ad sets over three years: new arrivals, deals and footwear lines, mostly in short 2–7 day flights, with frequency kept under 2.1.',
    results: [
      '4,645 conversations at an average of about $0.055 each',
      'Cost per conversation down 81% from February to August 2025 (monthly average)',
      'Best ad set: 697 conversations at about $0.018 each, 68% below the account average',
    ],
    chart: [
      ['May 24', 5.59], ['Jul 24', 2.81], ['Oct 24', 7.22], ['Feb 25', 20.64], ['Apr 25', 8.08], ['May 25', 6.74], ['Jun 25', 9.3],
      ['Jul 25', 7.39], ['Aug 25', 4.02], ['Sep 25', 12.28], ['Oct 25', 11.78], ['Nov 25', 4.11], ['Mar 26', 3.46], ['Oct 26', 8.78],
    ],
    chartCaption: 'Cost per conversation by month, in BDT. Costs rose in September–October 2025 when campaigns switched to the Sales objective.',
    note: 'Own brands (Emivea and Askit). From Meta Ads Manager exports. Converted at 122 BDT = $1; costs reflect a low-cost ad market, so the percentages are the fair comparison.',
  },
  {
    id: 'engagement', group: 'ads', kind: 'own',
    title: 'Brand awareness on a very small budget',
    metric: '115,849', metricLabel: 'post engagements at about $0.0006 each',
    period: '2024 – 2025',
    problem: 'New brand pages with few followers needed visibility and social proof before sales campaigns could work.',
    strategy: 'Use engagement campaigns around seasonal moments, such as the festive season and new collections, to reach as many people as possible for the lowest cost.',
    execution: '9 engagement ad sets plus video and page-like tests, run in short 3–6 day bursts.',
    results: [
      '115,849 engagements for about $70 in total',
      'Best campaign (May 2025): 30,924 engagements and 301,984 impressions, about $0.07 per 1,000 impressions',
      '6,862 video ThruPlays and 899 page likes',
    ],
    note: 'Own brands. From Meta Ads Manager exports, converted at 122 BDT = $1.',
  },
  {
    id: 'askit', group: 'ads', kind: 'own',
    title: 'Eid sales campaign for Askit',
    metric: '€3.97', metricLabel: 'per add-to-cart, 14% below similar advertisers',
    period: '20 Dec 2025 – 19 Jan 2026',
    problem: 'Askit, a baby and kids brand I founded (now run by a partner), needed online sales for its Eid collection.',
    strategy: 'Sales campaign with Advantage+ creative across Facebook and Instagram placements, with purchases tracked through Meta Pixel.',
    execution: 'Product videos and collection ads across feeds, Reels, Stories and search placements.',
    results: [
      '112 add-to-carts at €3.97 each, €444.25 spent',
      'Meta’s median for similar advertisers was $4.59 per add-to-cart',
      'Earlier Pixel-tracked campaign (Feb 2026): 8 purchases at about $1.45 each',
    ],
    images: [
      { src: '/img/askit-addtocart-results.jpg', alt: 'Meta Ads Manager: 112 website adds to cart, €3.97 per add to cart, €444.25 spent' },
      { src: '/img/askit-ad-previews.jpg', alt: 'Askit ad previews across Facebook and Instagram placements' },
    ],
    note: 'Own brand, now run by a partner.',
  },
  {
    id: 'tracking', group: 'ads', kind: 'client',
    title: 'Pixel and Conversions API setup for a Shopify store',
    metric: '5', metricLabel: 'integrations connected and tracking',
    period: '2026',
    problem: 'Ad results can only be trusted when purchases and leads are tracked correctly, including when browsers block tracking.',
    strategy: 'Track events in two ways: Meta Pixel in the browser, and the Conversions API from the server, so blocked events are still counted.',
    execution: 'Connected Meta Pixel, the Conversions API, the Conversions API Gateway, Shopify and a CRM to one dataset.',
    results: [
      'All five integrations connected',
      'Dataset feeding 11 custom audiences for retargeting',
    ],
    images: [
      { src: '/img/client-pixel-integrations.jpg', alt: 'Meta Events Manager: Conversions API Gateway, Shopify, Conversions API and Meta Pixel all connected' },
      { src: '/img/client-capi-dataset.jpg', alt: 'Dataset with Conversions API for CRM, Meta Pixel and Conversions API, used by 11 audiences' },
    ],
    note: 'Client name withheld.',
  },
  {
    id: 'emivea', group: 'web', kind: 'own',
    title: 'Emivea online shop',
    metric: 'In progress', metricLabel: 'full shop with admin panel',
    period: '2025 – now',
    problem: 'My fashion and footwear brand Emivea needed its own shop instead of selling only through social media.',
    strategy: 'A custom shop: React front end, Node.js back end and a MongoDB database, built with AI-assisted development.',
    execution: 'Product catalogue, cart and an admin area, partly built. Security clean-up done; checkout is next.',
    results: ['15 products in the live database', 'Launch planned once checkout is finished'],
    note: 'Screenshots will be added at launch.',
  },
  {
    id: 'saltpan', group: 'web', kind: 'concept',
    title: 'Saltpan Coffee Roasters: client demo',
    metric: '1 dial', metricLabel: 'turns the whole page from light to dark roast',
    period: '',
    url: 'https://nsakash.github.io/saltpan-coffee-demo/',
    repo: 'https://github.com/NSAkash/saltpan-coffee-demo',
    problem: 'Small local food and drink businesses need a site people remember, but most can’t pay for video shoots or 3D product renders.',
    strategy: 'Make the product something visitors can play with. A roast dial changes the page colours, headline, tasting notes and a live roast-curve chart. There is no video and no 3D, so it stays fast on cheap phones.',
    execution: 'React, TypeScript, GSAP ScrollTrigger, Lenis smooth scrolling and Framer Motion. Pinned bean-to-cup steps, a draggable bean rail that tilts with drag speed, and an order drawer with € totals. Every illustration is SVG drawn in code.',
    results: ['Works with mouse, touch and keyboard (the dial is an accessible slider)', 'Phones and reduced-motion settings get a simpler, unpinned layout', 'Own repository and deployment, separate from this portfolio'],
    images: [{ src: '/img/concept-saltpan.jpg', alt: 'Saltpan Coffee Roasters demo on a laptop and a phone: roast dial, headline and roast curve chart' }],
    note: 'Saltpan is a fictional business made for this demo. No orders are taken.',
  },
  {
    id: 'indigo-row', group: 'web', kind: 'concept',
    title: 'Indigo Row: menswear store concept',
    metric: '0', metricLabel: 'frameworks: plain HTML, CSS and JavaScript',
    period: '',
    url: 'https://nsakash.github.io/indigo-row/',
    repo: 'https://github.com/NSAkash/indigo-row',
    problem: 'A clothing shop needs to show its fits and sizes and get people through the door, on a phone, in seconds.',
    strategy: 'An editorial look with large photography, a serif headline and a clear path from browsing to visiting the store.',
    execution: 'Hand-written HTML, CSS and JavaScript, with no framework: scroll reveals, a mobile menu, a lookbook lightbox and a map section.',
    results: ['Loads with no build step and no JavaScript framework', 'Responsive from phone to wide desktop', 'Own repository and deployment, separate from this portfolio'],
    images: [{ src: '/img/concept-indigo-row.jpg', alt: 'Indigo Row menswear concept on a laptop and a phone: hero photo with the headline Denim, tailored to you' }],
    note: 'Indigo Row is a fictional store. Photos are Unsplash stock images used under the Unsplash License.',
  },
  {
    id: 'wp-ottavine', group: 'web', kind: 'concept',
    url: 'https://nsakash.github.io/ottavine-atelier-demo/', urlLabel: 'Open the demo',
    title: 'Ottavine Atelier: WordPress salon website',
    metric: 'Booking', metricLabel: 'request form that only offers real opening times',
    period: '',
    problem: 'A salon needs clients to see services and prices, meet the team and ask for an appointment, and the owner must be able to edit it all without a developer.',
    strategy: 'A WordPress site with its own block theme, so every page can be changed in the normal WordPress editor, and a booking request form instead of a paid booking system.',
    execution: 'Custom block theme and a small custom plugin: services with prices, team pages, a gallery and a booking request form. The form only offers that day’s opening times, checks every field, blocks spam and emails both the salon and the client.',
    results: ['Theme and plugin written from scratch, no page builder', 'Form tested: validation, spam protection and both emails', 'Works on phone, tablet and desktop'],
    images: [
      { src: '/img/wp-ottavine.jpg', alt: 'Ottavine Atelier WordPress demo on a laptop and a phone: headline Colour, cut and care at an unhurried pace' },
      { src: '/img/wp-ottavine-book.jpg', alt: 'Ottavine Atelier booking request page with service, date and time fields' },
    ],
    note: 'Ottavine Atelier is a fictional salon made for this demo. Photos are AI-generated. The demo link opens a read-only copy of the WordPress site, so forms, booking and checkout are switched off.',
  },
  {
    id: 'wp-noirvale', group: 'web', kind: 'concept',
    url: 'https://nsakash.github.io/noirvale-demo/', urlLabel: 'Open the demo',
    title: 'Noirvale: WooCommerce fashion shop',
    metric: '16', metricLabel: 'products with sizes, colours and filters',
    period: '',
    problem: 'A small clothing label wants to sell online with its own shop, not only through social media.',
    strategy: 'WordPress with WooCommerce, the most common shop set-up for small businesses, with a custom look instead of a stock theme.',
    execution: 'Custom block theme for the shop, product and collection pages. Products have size and colour options, the shop has filters, and the cart and checkout were tested end to end.',
    results: ['Full order flow tested from product page to order confirmation', 'Only cash on delivery is switched on, and every order is marked as a demo', 'Clear demo notice on every page'],
    images: [
      { src: '/img/wp-noirvale.jpg', alt: 'Noirvale WooCommerce demo on a laptop and a phone: shop page with filters and the home page hero' },
      { src: '/img/wp-noirvale-product.jpg', alt: 'Noirvale product page with size and colour options and an Add to cart button' },
    ],
    note: 'Noirvale is a fictional label made for this demo. No real orders or payments. Photos are AI-generated. The demo link opens a read-only copy of the WordPress site, so forms, booking and checkout are switched off.',
  },
  {
    id: 'wp-halcourt', group: 'web', kind: 'concept',
    url: 'https://nsakash.github.io/halcourt-advisory-demo/', urlLabel: 'Open the demo',
    title: 'Halcourt Advisory: WordPress business website',
    metric: 'Enquiry', metricLabel: 'form with spam protection and email alerts',
    period: '',
    problem: 'A consultancy needs to explain its services, show past work and turn visitors into enquiries.',
    strategy: 'A calm, text-first WordPress site with service pages, project case studies and one clear call to action.',
    execution: 'Custom block theme and plugin: service and project pages, before-and-after results charts, and an enquiry form that saves each message privately and sends an email alert.',
    results: ['Service and project pages the owner can edit in WordPress', 'Enquiry form tested, including spam protection', 'Works on phone, tablet and desktop'],
    images: [
      { src: '/img/wp-halcourt.jpg', alt: 'Halcourt Advisory WordPress demo on a laptop and a phone: headline Calmer operations for growing businesses' },
      { src: '/img/wp-halcourt-project.jpg', alt: 'Halcourt Advisory project page with a before-and-after results chart' },
    ],
    note: 'Halcourt Advisory is a fictional firm made for this demo; its people and figures are invented. Photos are AI-generated. The demo link opens a read-only copy of the WordPress site, so forms, booking and checkout are switched off.',
  },
  {
    id: 'this-site', group: 'web', kind: 'site',
    title: 'This portfolio',
    metric: '3D', metricLabel: 'scroll-driven orbit, with a fast fallback for phones',
    period: '',
    problem: 'A portfolio has a few seconds to make an impression and prove results.',
    strategy: 'One memorable moment, the orbit of work, then plain, readable proof.',
    execution: 'Built with Three.js, GSAP and Lenis on Vite, designed and coded with AI assistance. Phones and reduced-motion settings get a lighter version.',
    results: ['Static site: fast and free to host', 'Every result links to its source'],
  },
];

export const experience = [
  { when: 'Dec 2025 – now', role: 'Freelance Meta Ads specialist', where: 'Remote', text: 'Ad account setup, Pixel and Conversions API tracking, and lead and sales campaigns for clients.' },
  { when: 'Jan – Jun 2025', role: 'Meta Ad Expert', where: 'SM Technology, Dhaka', text: 'Lead-generation campaigns for clients in the USA and Canada: audiences, creatives, Pixel and Conversions API, optimisation.' },
  { when: 'Dec 2023 – Aug 2024', role: 'Digital Advertising Executive, reporting team', where: 'SEBPO, Dhaka', text: 'Google and Meta Ads performance reports for clients; impressions, clicks, CPC and cost tracked in Excel.' },
  { when: '2020 – now', role: 'Founder', where: 'Emivea and Askit', text: 'Built two e-commerce brands and ran all of their Meta advertising and social media.' },
  { when: 'Jul 2016 – Dec 2020', role: 'IT Support & Office Systems Assistant', where: 'MHR Enterprise, Dhaka', text: 'Software setup, user accounts, networks and printer support; intern from July 2016.' },
];

export const skills = [
  ['Advertising', 'Meta Ads campaigns, audiences and creatives; Meta Pixel and Conversions API; Google and Meta Ads reporting'],
  ['Websites', 'WordPress (custom block themes and plugins), WooCommerce, AI-assisted web development, React and Vite, Shopify, landing pages'],
  ['Content', 'AI video, Canva, Photoshop, CapCut'],
  ['Data', 'Excel (pivot tables, VLOOKUP), Google Analytics'],
  ['IT', 'Software setup, user and admin accounts, network troubleshooting'],
];
