export const PRIVACY_SECTIONS: { heading: string; body: string }[] = [
  { heading: 'Who we are', body: 'Amaanity is an online design studio based in Pakistan, led by Muhammad Amaan, working with clients worldwide. For any privacy question, email amaan@amaanity.com.' },
  { heading: 'When you contact us', body: 'If you send a project brief, email or WhatsApp message, we use your details to reply, prepare a quote and carry out the work. The brief form is delivered to our email inbox. We do not sell your details or add you to a mailing list. Please do not send sensitive personal information through the form.' },
  { heading: 'Visitor statistics', body: 'We count visits so we can see which pages are useful. For each visit we record the time, the pages viewed and how long they were open, the website or campaign that sent you, your time zone (used to estimate your country), your type of device and browser, and whether you used a contact button, the brief form or the intro video.' },
  { heading: 'How we keep statistics anonymous', body: 'The counter does not use cookies. Your IP address is used for a moment, together with your browser type and a secret key, to create a random-looking code. The IP address is not saved with the statistics. The key is replaced every day and the old one is deleted, so we cannot recognise you from one day to the next. The records are kept on our own web hosting for up to 25 months, are not shared with advertisers and can only be opened by the studio.' },
  { heading: 'How to opt out', body: 'If your browser sends a Do Not Track or Global Privacy Control signal, your visit is not counted.' },
  { heading: 'Saved on your device', body: 'Your browser may save your light or dark theme choice and an unfinished project brief, so they are there when you return. You can remove both by clearing this site’s data in your browser. We do not use advertising cookies.' },
  { heading: 'Services that help run the site', body: 'Hostinger hosts the website and may keep its own technical and security logs. Some website content is loaded from Google Firebase, which receives technical information such as your IP address to deliver it. The contact form also uses a short-lived counter to prevent spam.' },
  { heading: 'Your choices', body: 'You can ask what details we hold about you, or ask us to correct or delete them, by emailing amaan@amaanity.com. We may update this page as the website changes.' },
];
export default function PrivacyPage() {
  return <div className="studio-container terms-page">
    <p className="studio-eyebrow">Amaanity / Information</p>
    <h1>Privacy policy<span>.</span></h1>
    <p className="terms-lead">What this website records, why, and the choices you have. Last updated 23 December 2026.</p>
    {PRIVACY_SECTIONS.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}
  </div>;
}
