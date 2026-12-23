import type { Article } from './articles';

/** Longer, sourced buyer guides. Check the linked sources before changing any figure. */
export const GUIDES: Article[] = [
  {
    slug: 'brand-identity-cost',
    category: 'Brand identity',
    title: 'How much does a brand identity cost?',
    metaTitle: 'How Much Does a Brand Identity Cost? Real Price Ranges',
    description: 'Published 2026 prices for logos, brand identities and packaging from freelancers, studios and agencies, and how to compare two quotes fairly.',
    date: '2026-12-23',
    image: '/assets/amaanity/gallery/brand-01__07.webp',
    imageAlt: 'WestVue business cards in dark grey and white',
    service: '/services/brand-identity/',
    project: '/work/westvue-identity/',
    intro: 'Search for the price of a brand identity and you will find everything from $100 to $100,000. Both numbers can be fair. They are prices for different things.',
    answer: 'Most small businesses should expect to pay about $500 to $5,000 for a starter identity from a freelancer, or $5,000 to $20,000 for a full identity from a studio. Agencies that include research and strategy usually start around $20,000. These are published 2026 price ranges, not our own rates.',
    sections: [
      {
        heading: 'What a brand identity costs in 2026',
        body: 'We compared the price guides listed at the end of this page. They mostly come from companies that sell design, so treat them as a rough map. Where they disagree, the table shows the range most of them share, so you will find some prices outside it.',
        table: {
          head: ['What you buy', 'Typical price', 'Who usually does it'],
          rows: [
            ['Logo only', '$100 to $3,000', 'Marketplace seller or freelancer'],
            ['Starter identity: logo, colours, fonts, short guide', '$500 to $5,000', 'Freelancer or small studio'],
            ['Full identity: complete logo set, guidelines, applications', '$5,000 to $20,000', 'Studio'],
            ['Strategy and identity: research, positioning, messaging', '$20,000 to $100,000+', 'Agency'],
          ],
        },
      },
      {
        heading: 'Why two quotes for “a logo” can be far apart',
        body: [
          'A low quote often covers one mark, in a few file types, with little discussion. A higher quote may include the thinking before the design, the versions you need for small and large sizes, the rules for using them and the finished business cards.',
          'Neither is wrong. The trouble starts when you pay for the first and expect the second. Before you compare prices, compare the list of things you will receive.',
        ],
      },
      {
        heading: 'The five things that change the price',
        body: 'If a quote is higher than you hoped, one of these is usually the reason. Each one is also something you can adjust.',
        list: [
          'Number of applications. A logo and guidelines cost less than a logo, guidelines, signs, vans and packaging.',
          'Research and strategy. Interviews, naming and positioning are separate work from design.',
          'Decision makers. Six people giving feedback takes longer than one.',
          'Custom drawing. A mascot or illustrated mark takes more time than a mark built from type.',
          'Deadline. Rushed work often costs more, because other work has to move.',
        ],
      },
      {
        heading: 'What packaging adds to the budget',
        body: [
          'Packaging design is normally quoted per product. ManyPixels puts a single label or box at $500 to $4,000 from a freelancer. 4OVER4 puts it at $300 to $2,500 from a freelancer and $2,500 to $15,000 from a boutique studio.',
          'The first product costs the most, because that is where the layout is worked out. ManyPixels lists each extra product in the same system at $600 to $1,500. Tell your designer about the whole range at the start, even if you will launch with one item. Printing is a separate bill.',
        ],
      },
      {
        heading: 'How to compare two quotes fairly',
        body: 'Ask every designer the same questions, in writing. The answers will tell you more than the total.',
        list: [
          'Which exact items will I receive at the end?',
          'How many directions will I see, and how many rounds of changes are included?',
          'Will I get editable vector files?',
          'Who will do the design work?',
          'Will the rights be transferred to me in writing, and when?',
          'What would cost extra?',
        ],
      },
      {
        heading: 'How to spend less without getting less',
        body: [
          'Cut the list, not the quality. Start with the logo set, colours, fonts and a short guide. Add stationery, signs and packaging when you need them. A good system is built to grow.',
          'Share your budget early. It feels like giving away your position, but it lets an honest designer say what fits. “We have $2,000, what would you do first?” gets a more useful answer than “How much is a brand?”',
        ],
      },
    ],
    faqs: [
      { question: 'Is a $100 logo worth it?', answer: 'It can be, for testing an idea. Check that the design is original, that you receive a vector file and that the rights are transferred in writing. If you plan to print signs or packaging, budget for a fuller identity.' },
      { question: 'What does Amaanity charge?', answer: 'There is no fixed price list. Each quote depends on the scope, the formats and your budget. Send a short brief and we will tell you what fits.' },
      { question: 'How long does a brand identity take?', answer: 'One 2026 guide lists 2 to 4 weeks with a freelancer, 4 to 8 weeks with a studio and 8 to 16 weeks with an agency. Slow feedback is a common cause of delay, so agree who approves the work before it starts.' },
    ],
    sources: [
      { label: 'Theepa Studio: comparison of Dribbble, DesignRush and ManyPixels prices', url: 'https://theepa.studio/blog/brand-identity-cost/' },
      { label: 'Hilltop Media: branding prices and timelines, 2026', url: 'https://www.thehilltopmedia.com/insights/branding-cost-2026' },
      { label: 'Shopify: what a branding package includes and costs', url: 'https://www.shopify.com/blog/branding-package' },
      { label: 'ManyPixels: packaging design prices, 2026', url: 'https://www.manypixels.co/blog/print-design/packaging-design-cost' },
      { label: '4OVER4: product packaging design prices, 2026', url: 'https://www.4over4.com/guide/how-much-does-product-packaging-design-cost' },
    ],
    takeaway: 'List the items you need in the first six months, add your budget, and ask each designer what they would do first.',
  },
  {
    slug: 'packaging-dieline-explained',
    category: 'Print & packaging',
    title: 'What is a dieline? A plain guide for product brands',
    metaTitle: 'What Is a Dieline? Packaging Templates Explained',
    description: 'A dieline is the flat template that shows where packaging is cut, folded and glued. Learn to read one, who supplies it and what to check.',
    date: '2026-12-23',
    image: '/assets/amaanity/gallery/enno-01__ennoshi-retail-cartons.webp',
    imageAlt: 'EnnoShi carton concepts in white and green',
    service: '/services/print-packaging/',
    project: '/work/ennoshi-bluoom-print/',
    intro: 'Your printer asks for “artwork on the dieline”. Your designer asks you to send it. Here is what they mean, and how to avoid a box that folds through your logo.',
    answer: 'A dieline is the flat outline of a package. It shows where the material will be cut, folded and glued. The designer places the artwork on top of it, and the printer uses it to turn a flat sheet into a box, label or pouch. The printer or packaging supplier normally provides it.',
    sections: [
      {
        heading: 'How to read a dieline',
        body: 'Every dieline is a drawing of the package opened out flat. Once you know the lines, you can check one yourself.',
        figure: { src: '/assets/journal/dieline-diagram.svg', alt: 'Diagram of a flat box dieline showing cut lines, fold lines, bleed, safe area and glue flap', caption: 'A simple box opened flat. Line colours change from printer to printer.', width: 640, height: 560 },
        table: {
          head: ['Part', 'What it means', 'What to do'],
          rows: [
            ['Cut line', 'The edge of the finished package', 'Never print this line'],
            ['Fold line', 'Where the board is creased', 'Keep logos and small text away from it'],
            ['Bleed', 'Extra artwork outside the cut line', 'Extend backgrounds into it'],
            ['Safe area', 'Space inside the cut and fold lines', 'Keep everything important inside it'],
            ['Glue flap', 'Where the package is stuck together', 'Leave it free of artwork unless told otherwise'],
          ],
        },
      },
      {
        heading: 'Do not trust the line colours',
        body: 'There is no single colour code. Packhelp, for example, uses green for cuts and red for folds. Other suppliers use red for cuts. Read the key on the template, and ask if there is no key. Guessing can turn a fold into a cut.',
      },
      {
        heading: 'How much bleed does packaging need?',
        body: [
          'It depends on the supplier and the material. Around 3 mm (0.125 in) is common for cartons and labels. Packhelp asks for 5 mm of bleed and an 8 mm safe area on its boxes. Corrugated boxes often need more.',
          'Use the number on your supplier’s template, not the number from your last project.',
        ],
      },
      {
        heading: 'Design for a few millimetres of movement',
        body: [
          'Printed sheets can shift slightly before they are cut. Good packaging is designed so nobody notices.',
          'Our EnnoShi carton concepts show the idea. The logo sits in the middle of the panel, well away from the folds. The large background mark runs off the edge on purpose, so a small shift does not look like a mistake. A thin border close to the edge would do the opposite and make every shift visible.',
        ],
      },
      {
        heading: 'Leave proper room for the barcode',
        body: [
          'A barcode is easy to forget until the design is finished. At the smallest size GS1 UK lists for retail tills, 80%, a standard 13-digit barcode needs about 29.8 × 18.3 mm, including the clear space on each side.',
          'Put it on a flat area, away from folds and tight curves. Use dark bars on a light background, and scan a printed proof before you approve the run.',
        ],
      },
      {
        heading: 'What to ask your packaging supplier',
        body: 'Send these questions before the design starts. Changing the box size later usually means rebuilding the artwork.',
        list: [
          'Can you send the dieline as an editable vector file, at full size?',
          'Is this the final size and material?',
          'How much bleed and safe area do you need?',
          'Which lines are cuts, and which are folds?',
          'Which areas must stay free of ink or varnish?',
          'Do you print in CMYK, spot colours or both?',
          'Can I see a physical sample before the full run?',
        ],
      },
      {
        heading: 'Test it with paper and scissors',
        body: 'Print the dieline at 100% on ordinary paper, cut it out and fold it. It takes ten minutes. You will see straight away if a panel is upside down, if text runs into a fold or if the front of the box is not the side you expected.',
      },
    ],
    faqs: [
      { question: 'Who makes the dieline, the designer or the printer?', answer: 'Usually the printer or packaging supplier, because it has to match their material and machines. For a new structure, a packaging engineer or structural designer may draw it.' },
      { question: 'Can design start without a dieline?', answer: 'Yes. The style, colours and front panel can be explored first. Final artwork should wait for the confirmed dieline.' },
      { question: 'Is a dieline the same as a mockup?', answer: 'No. A dieline is a flat technical template used for production. A mockup is a picture or sample that shows how the finished package will look.' },
    ],
    sources: [
      { label: 'Packhelp: designing packaging on a dieline', url: 'https://packhelp.com/blog/packaging-dieline/' },
      { label: 'PakFactory: what is a dieline?', url: 'https://pakfactory.com/blog/what-is-a-dieline/' },
      { label: 'GS1 UK: how big should a point-of-sale barcode be?', url: 'https://www.gs1uk.org/knowledge-hub/barcodes/how-big-should-a-point-of-sale-barcode-be' },
    ],
    takeaway: 'Send your designer the supplier’s dieline, the bleed and safe area sizes, the final text and the barcode number together.',
  },
  {
    slug: 'who-owns-your-logo',
    category: 'Brand identity',
    title: 'Who owns your logo when you hire a designer?',
    metaTitle: 'Who Owns Your Logo When You Hire a Designer?',
    description: 'Paying for a logo does not always make you the copyright owner. See what US and UK guidance says and what to get in writing first.',
    date: '2026-12-23',
    image: '/assets/amaanity/gallery/bluoom-01__bluoom-reception-sign.webp',
    imageAlt: 'Bluoom reception sign concept',
    service: '/services/brand-identity/',
    project: '/work/bluoom-identity/',
    intro: 'You paid the invoice, you have the files and the sign is on the wall. You would think the logo is yours. In many countries, it may not be yet.',
    answer: 'If you hire a freelancer or studio, the designer usually owns the copyright until they transfer it to you in writing. This is the normal position in both the US and the UK. Ask for a signed copyright assignment that covers the final logo. A receipt is not the same thing.',
    sections: [
      {
        heading: 'What the rules say in the US and the UK',
        body: [
          'In the UK, the Intellectual Property Office says that when you commission a work, the first legal owner is the person or organisation that created it, unless you agree otherwise in writing. You may have an implied right to use the work, but that can be limited and does not make you the owner.',
          'In the US, many people expect “work made for hire” to solve this. The Copyright Office explains that commissioned work only counts if it falls into one of nine categories, such as a translation or a contribution to a collective work, and both sides sign an agreement. A stand-alone logo is not on that list. That is why a written transfer matters.',
          'Other countries have their own rules. If you and your designer live in different places, the contract should say which country’s law applies.',
        ],
      },
      {
        heading: 'Assignment or licence: know which one you have',
        body: 'These two words decide what you can do with your own brand.',
        table: {
          head: ['', 'Assignment', 'Licence'],
          rows: [
            ['Who owns the copyright?', 'You', 'The designer'],
            ['Can you change the logo?', 'Yes', 'Only if the licence allows it'],
            ['Can you use it anywhere?', 'Yes', 'Only as agreed'],
            ['Can the designer sell it to someone else?', 'No', 'Possibly, unless it is exclusive'],
            ['Good for', 'Logos and brand identities', 'Photos, fonts, some illustrations'],
          ],
        },
      },
      {
        heading: 'What to get in writing',
        body: 'It does not need to be long. Ask for these points in the agreement, before work begins.',
        list: [
          'The designer assigns the copyright in the final approved design to you or your company.',
          'When it happens. Many designers transfer rights once the final payment clears.',
          'What is covered. Rejected ideas often stay with the designer.',
          'Which files you will receive, including editable vector files.',
          'Whether the designer can show the work in a portfolio.',
          'Confirmation that the work is original and that any outside designers have also signed over their rights.',
          'A signature from both sides.',
        ],
      },
      {
        heading: 'Three things an assignment does not give you',
        body: 'A signed transfer is important, but it does not cover everything.',
        list: [
          'Font rights. The font in your logo still belongs to its maker. You may need your own licence to type with it.',
          'Trademark protection. Copyright covers the artwork. A trademark protects the sign that identifies your business, and you apply for it separately.',
          'Proof that nobody has a similar logo. Ask a trademark professional to run a search before you spend money on signs and packaging.',
        ],
      },
      {
        heading: 'What about logos made with AI?',
        body: 'Ask your designer whether AI was used and how. The US Copyright Office says copyright protects human authorship, so an image made only by typing a prompt may not be protected at all. If a logo cannot be protected by copyright, there is little for the designer to assign to you.',
      },
      {
        heading: 'Already have a logo and no paperwork?',
        body: 'This is common, and often easy to fix. Write to the designer, thank them, and ask them to sign a short assignment for the final logo. It is much simpler to do it now than during a sale, an investment or a dispute.',
      },
    ],
    faqs: [
      { question: 'Do I own a logo I bought on a freelance website?', answer: 'Check the order terms. Some platforms transfer rights by default and others make commercial rights an extra. Save a copy of the terms and the order.' },
      { question: 'Can a designer show my logo in their portfolio after I own it?', answer: 'Only if you agree, so put it in the contract. Most designers will ask, and you can ask them to wait until you launch.' },
      { question: 'How does Amaanity handle ownership?', answer: 'The final files are yours. Scope and price are agreed before work begins, and if you want a written copyright assignment, say so in your brief.' },
    ],
    sources: [
      { label: 'UK Intellectual Property Office: ownership of copyright works', url: 'https://www.gov.uk/guidance/ownership-of-copyright-works' },
      { label: 'US Copyright Office, Circular 30: works made for hire (PDF)', url: 'https://www.copyright.gov/circs/circ30.pdf' },
      { label: 'US Code, Title 17, section 204: transfers of copyright ownership', url: 'https://www.law.cornell.edu/uscode/text/17/204' },
      { label: 'US Copyright Office: copyright and artificial intelligence', url: 'https://www.copyright.gov/ai/' },
    ],
    note: 'This article is general information, not legal advice. For an important brand or an existing dispute, speak to a lawyer in your country.',
    takeaway: 'Ask one question before you hire: “Will you assign the copyright in the final logo to my company, in writing?”',
  },
  {
    slug: 'brand-identity-package-checklist',
    category: 'Brand identity',
    title: 'What should a brand identity package include?',
    metaTitle: 'Brand Identity Package Checklist: What to Include',
    description: 'A checklist of the logo versions, files, colours, fonts and guidelines you should receive, with examples from a real brand book.',
    date: '2026-12-23',
    image: '/assets/amaanity/gallery/social-01__copacetic-mockup.webp',
    imageAlt: 'Copacetic Connections stationery concept',
    service: '/services/brand-identity/',
    project: '/work/westvue-identity/',
    intro: 'The logo looks great in the presentation. Then the sign maker asks for a vector file, Instagram crops off half the name, and nobody knows which blue is the right blue.',
    answer: 'A complete brand identity package includes a main logo, a small version for tight spaces, one-colour versions, exact colour codes, fonts, vector and web files, and a short guide that explains how to use them. Stationery, signs, social templates and packaging are useful extras.',
    sections: [
      {
        heading: 'The essentials checklist',
        body: 'Every growing business will need these sooner or later. Check your quote against the list.',
        list: [
          'Main logo',
          'Second layout, such as stacked or horizontal',
          'Small mark for profile pictures and browser icons',
          'Versions for dark and light backgrounds',
          'One-colour version for stamps, engraving and simple printing',
          'Colour codes for screen and print',
          'Fonts, with licence details',
          'Vector and web files, clearly named',
          'A usage guide, even if it is only a few pages',
        ],
      },
      {
        heading: 'Why you need more than one logo',
        body: [
          'A full logo with a name and a tagline works on a letterhead. In a round profile picture, the same logo shrinks until nobody can read it.',
          'Our WestVue brand book has a page about exactly this. It shows the full logo inside a social profile, marked wrong, next to the simple “W” mark, marked right. One picture saves the client from having to remember a rule.',
        ],
        figure: { src: '/assets/amaanity/gallery/brand-01__03.webp', alt: 'WestVue brand guidelines page comparing the full logo and the small mark in a social media profile', caption: 'From the WestVue guidelines: use the small mark, not the full logo, in profile pictures.', width: 1684, height: 1191 },
      },
      {
        heading: 'Which logo files do you need?',
        body: 'You do not have to open all of these yourself. You do need to have them when a printer or web developer asks.',
        table: {
          head: ['File', 'Use it for', 'Good to know'],
          rows: [
            ['AI or EPS', 'Signs, vehicles, packaging', 'Vector, so it stays sharp at any size'],
            ['PDF', 'Printers and sharing', 'Can hold vector artwork and opens almost anywhere'],
            ['SVG', 'Websites and apps', 'Vector, small and sharp on every screen'],
            ['PNG', 'Slides, documents, social media', 'Can have a transparent background'],
            ['JPG', 'Photos and simple previews', 'No transparent background'],
          ],
        },
      },
      {
        heading: 'Colours need more than one code',
        body: 'Screens mix light and printers mix ink, so one code cannot cover both. Ask for HEX and RGB for screens and CMYK for print. If exact colour matters on packaging or signs, ask for a Pantone reference too. Bright screen colours often look quieter on paper, so check a printed proof before you approve them.',
      },
      {
        heading: 'Choose fonts your team can use',
        body: [
          'A beautiful font is not much help if only the designer can open it. Ask what each font costs, how many people may use it and what to use in email.',
          'The WestVue guidelines use Georgia, which comes with most Windows and Mac computers. A team can write a letter in the right font without buying or installing anything.',
        ],
        figure: { src: '/assets/amaanity/gallery/brand-01__04.webp', alt: 'WestVue brand guidelines typography page showing Georgia in several sizes', caption: 'WestVue typography page: one font, with clear sizes for headings and text.', width: 1684, height: 1191 },
      },
      {
        heading: 'How long should brand guidelines be?',
        body: 'Long enough to answer the questions people will ask. For a small team, that can be a few pages covering logo use, clear space, colours, fonts and common mistakes. A company with several offices or outside suppliers will need more examples. A short guide people open is better than a long one they ignore.',
      },
      {
        heading: 'What you can add later',
        body: 'Business cards, letterheads, social templates, presentations, uniforms, vehicle graphics and packaging can come later. List the ones you will use in the next six months and include those now. The rest will be easier once the basics are settled.',
      },
    ],
    faqs: [
      { question: 'What is the difference between a logo and a brand identity?', answer: 'A logo is one mark. A brand identity is the whole set: logo versions, colours, fonts, image style and the rules that make them work together.' },
      { question: 'Do I need a vector file?', answer: 'Yes. Signs, embroidery, vehicle graphics and most professional printing need one. If you only have a PNG or JPG, ask your designer for the original AI, EPS, SVG or PDF file.' },
      { question: 'What if my old logo only exists as a small picture?', answer: 'A designer can usually redraw it as a vector file. That is also a good moment to add the small and one-colour versions you are missing.' },
    ],
    sources: [
      { label: 'Shopify: what a branding package includes', url: 'https://www.shopify.com/blog/branding-package' },
    ],
    takeaway: 'Copy the essentials checklist into your brief and mark each item “need now”, “need later” or “already have”.',
  },
  {
    slug: 'print-ready-files-checklist',
    category: 'Print & packaging',
    title: 'How to prepare print-ready files: a simple checklist',
    metaTitle: 'Print-Ready Files: Bleed, CMYK and 300 PPI Checklist',
    description: 'Bleed, safe area, colour, image quality and PDF settings explained simply, with a size table for business cards, A4, A5 and US Letter.',
    date: '2026-12-23',
    image: '/assets/amaanity/gallery/lead-01__brochure-mockup.webp',
    imageAlt: 'Creating Talents brochure cover and open spread',
    service: '/services/print-packaging/',
    project: '/work/creating-talents/',
    intro: 'Most print problems are decided before the file reaches the printer. White edges, dull colours and blurry photos can all be caught on your screen in a few minutes.',
    answer: 'A print-ready file is usually a PDF at the final size, with 3 mm (0.125 in) of bleed on every side, CMYK colour, images at 300 PPI and fonts embedded. Keep important text at least 3 to 5 mm inside the edge. Always follow your printer’s own instructions if they are different.',
    sections: [
      {
        heading: 'Bleed, trim and safe area',
        body: 'Three lines decide whether the edge of your print looks clean.',
        figure: { src: '/assets/journal/bleed-diagram.svg', alt: 'Diagram of a page showing the bleed edge, the trim line and the safe area', caption: 'Backgrounds go out to the bleed. Text stays inside the safe area.', width: 640, height: 470 },
        list: [
          'Trim is the final size, where the paper is cut.',
          'Bleed is extra background outside the trim. It prevents a white line if the cut is slightly off.',
          'Safe area is the space inside the trim where text and logos belong.',
        ],
      },
      {
        heading: 'Common print sizes with bleed',
        body: 'These sizes use 3 mm of bleed for metric formats and 0.125 in for US formats, on every side. Some printers ask for more, so check first.',
        table: {
          head: ['Item', 'Finished size', 'File size with bleed'],
          rows: [
            ['Business card, UK and much of Europe', '85 × 55 mm', '91 × 61 mm'],
            ['Business card, US', '3.5 × 2 in', '3.75 × 2.25 in'],
            ['A5 flyer', '148 × 210 mm', '154 × 216 mm'],
            ['A4 page', '210 × 297 mm', '216 × 303 mm'],
            ['US Letter page', '8.5 × 11 in', '8.75 × 11.25 in'],
          ],
        },
      },
      {
        heading: 'Is my image big enough?',
        body: [
          'Divide the image width in pixels by 300. The answer is the largest width, in inches, at which it prints at 300 PPI. A photo 1,200 pixels wide is good for 4 inches, or about 10 cm.',
          'An A5 flyer with bleed needs an image of about 1,819 × 2,551 pixels to fill the page. Making a small image larger in software does not bring back missing detail. Banners and posters seen from a distance can use a lower resolution, so ask your printer.',
        ],
      },
      {
        heading: 'Why colours change on paper',
        body: [
          'Screens use red, green and blue light. Most printers use cyan, magenta, yellow and black ink. Very bright greens, blues and oranges on a screen often cannot be matched in ink.',
          'Convert to CMYK before you approve the design, not after. If a brand colour must match closely, ask about a Pantone spot colour and request a printed proof.',
        ],
      },
      {
        heading: 'Black is not always just black',
        body: 'Use 100% black ink on its own for small text, so the letters stay crisp. Large black areas can look grey with black ink alone, so printers often suggest a richer mix. Packhelp, for example, recommends 60% cyan, 60% magenta, 60% yellow and 100% black for its boxes. Your printer may use a different mix.',
      },
      {
        heading: 'The checklist before you send',
        body: 'Go through this once, then ask someone who has not seen the design to read the text.',
        list: [
          'The page is the correct final size.',
          'Backgrounds and photos reach the edge of the bleed.',
          'Text and logos are inside the safe area.',
          'Colours are CMYK or the agreed spot colours.',
          'Photos are 300 PPI at the printed size.',
          'Fonts are embedded, or outlined if the printer asks.',
          'Names, phone numbers, prices and web addresses are checked.',
          'QR codes have been scanned from a printed test.',
          'The PDF was exported to the printer’s preferred standard, often PDF/X-4 or PDF/X-1a.',
          'You opened the finished PDF and looked at every page.',
        ],
      },
    ],
    faqs: [
      { question: 'Can I send a Canva or Word file to a printer?', answer: 'Send a PDF rather than the working file. Add bleed if your tool supports it, and check colours and image quality. For packaging or anything with a dieline, professional layout software is safer.' },
      { question: 'What happens if I forget the bleed?', answer: 'You may see a thin white line along one or more edges. Many printers will ask for a new file, which can delay the job.' },
      { question: 'What is the difference between DPI and PPI?', answer: 'PPI describes the pixels in your image. DPI describes the dots a printer makes. People often use them as if they were the same, so “300 DPI images” normally means 300 PPI.' },
    ],
    sources: [
      { label: 'Adobe: how to prepare print-ready files', url: 'https://www.adobe.com/express/learn/blog/how-to-prepare-print-ready-files' },
      { label: 'ManyPixels: bleed, DPI and CMYK explained', url: 'https://www.manypixels.co/blog/print-design/print-ready-files' },
      { label: 'Vistaprint: prepress checklist', url: 'https://www.vistaprint.com/hub/prepress-checklist' },
      { label: 'Packhelp: bleed, safe area and black ink on packaging', url: 'https://packhelp.com/blog/packaging-dieline/' },
    ],
    takeaway: 'Ask your printer for their specification before the design starts, and send it to your designer with the brief.',
  },
  {
    slug: 'paperback-cover-size-spine-width',
    category: 'Book design',
    title: 'Paperback cover size and spine width, step by step',
    metaTitle: 'KDP Cover Size & Spine Width: Formula and Examples',
    description: 'Work out the full cover size and spine width for an Amazon KDP paperback, with the official formula, a worked 6 × 9 example and a table.',
    date: '2026-12-23',
    image: '/assets/amaanity/gallery/lead-01__books-covers-mockup.webp',
    imageAlt: 'Three Creating Talents book covers with coloured spines',
    service: '/services/book-design/',
    project: '/work/creating-talents/',
    intro: 'A paperback cover is one wide picture: back, spine and front together. If the spine is wrong, everything moves. The sum is simple once you know the page count and the paper.',
    answer: 'For an Amazon KDP paperback, multiply the page count by 0.002252 in for white paper or 0.0025 in for cream paper to get the spine width. Then add the front cover, the back cover and 0.125 in of bleed on each outside edge. A 200-page, 6 × 9 in book on cream paper needs a cover file of 12.75 × 9.25 in.',
    sections: [
      {
        heading: 'The formula',
        body: 'These are the calculations Amazon publishes for KDP paperbacks.',
        list: [
          'Spine width = page count × paper thickness',
          'Cover width = bleed + back cover + spine + front cover + bleed',
          'Cover height = bleed + book height + bleed',
        ],
        figure: { src: '/assets/journal/paperback-cover-diagram.svg', alt: 'Diagram of a full paperback cover showing back cover, spine, front cover, bleed and total size', caption: 'A 6 × 9 in, 200-page book on cream paper. The full file is 12.75 × 9.25 in.', width: 640, height: 500 },
      },
      {
        heading: 'Paper thickness for each type',
        body: 'Page count means every page in the finished file, including blank pages, the title page and the copyright page.',
        table: {
          head: ['Paper and ink', 'Per page', '100 pages', '200 pages', '300 pages'],
          rows: [
            ['Black and white, white paper', '0.002252 in', '0.225 in', '0.450 in', '0.676 in'],
            ['Black and white, cream paper', '0.0025 in', '0.250 in', '0.500 in', '0.750 in'],
            ['Standard colour', '0.002252 in', '0.225 in', '0.450 in', '0.676 in'],
            ['Premium colour', '0.002347 in', '0.235 in', '0.469 in', '0.704 in'],
          ],
        },
      },
      {
        heading: 'A worked example',
        body: [
          'Take a 200-page novel, 6 × 9 in, printed on cream paper. The spine is 200 × 0.0025 = 0.5 in.',
          'The width is 0.125 + 6 + 0.5 + 6 + 0.125 = 12.75 in. The height is 0.125 + 9 + 0.125 = 9.25 in. In millimetres, that is about 323.9 × 235 mm.',
          'Now change only the paper to white. The spine becomes 0.450 in and the file becomes 12.70 in wide. The paper alone moves the front cover by 0.05 in, so choose it before the cover is finished.',
        ],
      },
      {
        heading: 'Can my book have text on the spine?',
        body: 'KDP needs at least 79 pages for spine text in your own cover file, and 80 pages if you use its Cover Creator. The text must also sit at least 0.0625 in (1.6 mm) from each side of the spine. On a thin book, a plain spine looks better than tiny letters that drift onto the front.',
      },
      {
        heading: 'Design a spine that forgives small shifts',
        body: [
          'Books vary slightly when they are bound. A sharp colour change exactly on the fold makes the smallest movement obvious.',
          'Letting the front cover colour or picture wrap across the spine hides it. If you want a different spine colour, expect the edge to move a little from copy to copy. Amazon also advises against hard edges on the spine and against thin borders near the trim.',
        ],
      },
      {
        heading: 'Planning a series?',
        body: 'Look at the spines side by side before you approve the first cover. Books in a series rarely have the same page count, so their spines have different widths. Set the title size and logo position to fit the thinnest book, and the whole shelf will line up.',
      },
      {
        heading: 'Before you upload',
        body: 'Finish the inside of the book first. Then check the cover.',
        list: [
          'The page count is final.',
          'The paper and ink match your KDP settings.',
          'The back, spine and front are in one PDF.',
          'Backgrounds extend 0.125 in past every outside edge.',
          'Images are 300 DPI and CMYK.',
          'The barcode area on the back cover is clear.',
          'You have ordered a printed proof.',
        ],
      },
    ],
    faqs: [
      { question: 'Can I use this formula for IngramSpark or a local printer?', answer: 'No. Paper thickness differs between printers. Use the same method, but ask for their figure per page or use their cover template.' },
      { question: 'What if my page count changes after the cover is done?', answer: 'Calculate the spine again and ask your designer to adjust the file. Even 20 extra cream pages add 0.05 in, enough to push the front cover off centre.' },
      { question: 'Does the same size work for a hardcover?', answer: 'No. Hardcovers have boards, a hinge and a larger wrap, so they need a different template.' },
    ],
    sources: [
      { label: 'Amazon KDP: create a paperback cover', url: 'https://kdp.amazon.com/en_US/help/topic/G201953020' },
    ],
    takeaway: 'Send your designer the trim size, final page count, paper colour, back cover text and series plan before the cover starts.',
  },
];
