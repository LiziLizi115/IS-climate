import { useEffect, useState } from "react";
import ReviewsPage from "./ReviewsPage";

const content = {
  ka: {
    announcement: "ვემსახურებით თბილისსა და მის შემოგარენს · ლიცენზირებული და დაზღვეული",
    nav: ["ჩვენ შესახებ", "სერვისები", "შეფასებები", "კონტაქტი"],
    brand: "IS კლიმატი",
    phone: "(555) 014-8200",
    eyebrow: "კომფორტი, რომელსაც ენდობით",
    heroTitle: ["სუფთა ჰაერი.", "იდეალური ტემპერატურა.", "ყოველდღე."],
    heroCopy: "გათბობის, გაგრილებისა და ჰაერის ხარისხის საიმედო სერვისი ადგილობრივი სპეციალისტებისგან.",
    chooseService: "შეარჩიე სერვისი",
    promises: ["მომსახურება იმავე დღეს", "წინასწარი ფასი", "გარანტირებული სამუშაო"],
    photo: "ფოტოს ადგილი",
    photoLabel: "ფოტო",
    photoHelp: "ჩაანაცვლეთ გუნდის, პროექტის ან ავტომობილის ფოტოთი",
    aboutLabel: "IS კლიმატის შესახებ",
    aboutTitle: ["ადგილობრივი გამოცდილება.", "სანდო მომსახურება."],
    aboutCopy: "ჩვენ ვართ სერტიფიცირებული HVAC სპეციალისტების მცირე გუნდი, რომელიც ზრუნავს თქვენს კომფორტზე. გასაგები პირობები, მოულოდნელი ხარჯების გარეშე და ხარისხიანად შესრულებული სამუშაო.",
    stats: ["წლიანი გამოცდილება", "დასრულებული სამუშაო", "Google შეფასება"],
    servicesLabel: "რას ვაკეთებთ",
    servicesTitle: "სერვისი ყველა სეზონისთვის.",
    servicesCopy: "სწრაფი შეკეთებიდან სრულ მონტაჟამდე — ყველა შესაძლებლობას სამუშაოს დაწყებამდე გაგაცნობთ.",
    services: [
      ["კონდიცირება", "კონდიციონერის მონტაჟი, შეკეთება და სეზონური მოვლა.", "89 ₾-დან"],
      ["გათბობის სისტემები", "გათბობის სისტემის მოვლა თქვენი სახლის მუდმივი კომფორტისთვის.", "99 ₾-დან"],
      ["ჰაერის ხარისხი", "არხების წმენდა, ფილტრაცია და ჯანსაღი ჰაერის გადაწყვეტილებები.", "129 ₾-დან"],
      ["სასწრაფო შეკეთება", "სწრაფი დიაგნოსტიკა და საიმედო შეკეთება გაუმართაობისას.", "ფასი შეთანხმებით"],
    ],
    finderLabel: "არ იცით, რა გჭირდებათ?",
    finderTitle: "იპოვეთ სწორი სერვისი.",
    finderCopy: "მოგვიყევით თქვენი სივრცის შესახებ და სწორ მიმართულებას გირჩევთ.",
    spaceLabel: "რა ტიპის სივრცეა?",
    spaces: ["ბინა", "კერძო სახლი", "კომერციული სივრცე"],
    helpLabel: "რა დახმარება გჭირდებათ?",
    helps: ["გაგრილება", "გათბობა", "ჰაერის ხარისხი", "ტექნიკური მოვლა"],
    timingLabel: "რამდენად სწრაფად გჭირდებათ?",
    timings: ["სასწრაფოდ", "ამ კვირაში", "ამ თვეში", "ჯერ ვეცნობი"],
    recommendation: "ჩვენი რეკომენდაცია",
    requestService: "ხელმისაწვდომობის შემოწმება WhatsApp-ზე",
    whatsappIntro: "გამარჯობა, მსურს სერვისის მიღება.",
    whatsappAvailabilityQuestion: "შეძლებთ ამ დროს მომსახურებას? გთხოვთ, შემატყობინოთ.",
    reviewsLabel: "Google-ის შეფასებები",
    reviewsTitle: "მომხმარებელთა რეალური შეფასებები.",
    googleReviewDescription: "ნახეთ Google Maps-ის შეფასებები.",
    readGoogleReviews: "შეფასებების ნახვა",
    reviewScore: "5,0 ქულა 5-დან",
    reviewNote: "Google-ის 5 შეფასების მიხედვით",
    contactLabel: "დაგვიკავშირდით",
    contactTitle: "ჩვენ თქვენთან ახლოს ვართ.",
    contactCopy: "გსურთ უფრო კომფორტული გარემო? დაგვირეკეთ ან მოგვწერეთ. ერთ სამუშაო დღეში დაგიკავშირდებით.",
    callUs: "დაგვირეკეთ",
    hours: "სამუშაო საათები",
    hoursValue: "ორშ–პარ 08:00–18:00 · შაბ 09:00–14:00",
    serviceArea: "მომსახურების არეალი",
    areaValue: "თბილისი და შემოგარენი",
    mapTitle: "IS კლიმატის მომსახურების არეალი",
    mapNote: "მზადყოფნისას ჩაანაცვლეთ რუკა ზუსტი ბიზნეს მისამართით.",
    copyright: "© 2025 IS კლიმატი. ყველა უფლება დაცულია.",
    footerNote: "ლიცენზირებული · დაზღვეული · ადგილობრივი ბიზნესი",
    menu: "მენიუ",
  },
  en: {
    announcement: "Serving Tbilisi and nearby areas · Licensed and insured",
    nav: ["About", "Services", "Reviews", "Contact"],
    brand: "IS Klimati",
    phone: "(555) 014-8200",
    eyebrow: "Comfort you can count on",
    heroTitle: ["Clean air.", "The perfect temperature.", "Every day."],
    heroCopy: "Reliable heating, cooling, and air-quality service from local specialists.",
    chooseService: "Find your service",
    promises: ["Same-day service", "Upfront pricing", "Work guaranteed"],
    photo: "Photo placeholder",
    photoLabel: "Photo",
    photoHelp: "Replace with a team, project, or vehicle photo",
    aboutLabel: "About IS Klimati",
    aboutTitle: ["Local experience.", "Service you can trust."],
    aboutCopy: "We’re a small team of certified HVAC specialists who care about your comfort. Clear terms, no surprise costs, and quality work done right.",
    stats: ["Years of experience", "Jobs completed", "Google rating"],
    servicesLabel: "What we do",
    servicesTitle: "Service for every season.",
    servicesCopy: "From quick repairs to full installations, we’ll explain your options before work begins.",
    services: [
      ["Air conditioning", "AC installation, repair, and seasonal maintenance.", "From ₾89"],
      ["Heating systems", "Heating system care for lasting comfort at home.", "From ₾99"],
      ["Air quality", "Duct cleaning, filtration, and healthy-air solutions.", "From ₾129"],
      ["Emergency repair", "Fast diagnostics and dependable repairs when things go wrong.", "Price on request"],
    ],
    finderLabel: "Not sure what you need?",
    finderTitle: "Find the right service.",
    finderCopy: "Tell us a little about your space and we’ll point you in the right direction.",
    spaceLabel: "What kind of space?",
    spaces: ["Apartment", "Private home", "Commercial space"],
    helpLabel: "What do you need help with?",
    helps: ["Cooling", "Heating", "Air quality", "Maintenance"],
    timingLabel: "How soon do you need help?",
    timings: ["Urgently", "This week", "This month", "Just looking"],
    recommendation: "Our recommendation",
    requestService: "Check availability on WhatsApp",
    whatsappIntro: "Hello, I’d like to request service.",
    whatsappAvailabilityQuestion: "Are you available to do this work at that time? Please let me know.",
    reviewsLabel: "Google reviews",
    reviewsTitle: "Reviews from real customers.",
    googleReviewDescription: "Read reviews on Google Maps.",
    readGoogleReviews: "See reviews",
    reviewScore: "5.0 out of 5",
    reviewNote: "Based on 5 Google reviews",
    contactLabel: "Get in touch",
    contactTitle: "We’re right around the corner.",
    contactCopy: "Ready for a more comfortable space? Call or email us. We’ll get back to you within one business day.",
    callUs: "Call us",
    hours: "Business hours",
    hoursValue: "Mon–Fri 08:00–18:00 · Sat 09:00–14:00",
    serviceArea: "Service area",
    areaValue: "Tbilisi and nearby areas",
    mapTitle: "IS Klimati service area",
    mapNote: "Replace with your exact business address when ready.",
    copyright: "© 2025 IS Klimati. All rights reserved.",
    footerNote: "Licensed · Insured · Locally owned",
    menu: "Menu",
  },
};

const serviceIcons = ["❄", "⌂", "✳", "↗"];
const phoneNumbers = [
  { display: "579 00 72 49", href: "tel:+995579007249" },
  { display: "593 43 96 26", href: "tel:+995593439626" },
];
const sliderPhotos = [1, 2, 3, 4, 5].map((number) => `/slider-photos/slider${number}.jpg`);
const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/ISklimatOfficial", icon: "f" },
  { label: "TikTok", href: "https://www.tiktok.com/@gatbobagagrileba0", icon: "♪" },
  { label: "Instagram", href: "https://www.instagram.com/is_climat/?hl=en", icon: "instagram" },
];

function HomePage() {
  const [language, setLanguage] = useState("ka");
  const [activePhoto, setActivePhoto] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [space, setSpace] = useState(0);
  const [help, setHelp] = useState(0);
  const [timing, setTiming] = useState(1);
  const t = content[language];
  const activeService = Math.min(help, t.services.length - 1);
  const recommendation = t.services[activeService][0];
  const whatsappMessage = [
    t.whatsappIntro,
    `${t.spaceLabel} ${t.spaces[space]}`,
    `${t.helpLabel} ${t.helps[help]}`,
    `${t.timingLabel} ${t.timings[timing]}`,
    t.whatsappAvailabilityQuestion,
  ].join("\n");

  useEffect(() => {
    if (!autoPlay) return undefined;

    const intervalId = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % sliderPhotos.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [autoPlay]);

  const movePhoto = (direction) => {
    setAutoPlay(false);
    setActivePhoto((current) => (current + direction + sliderPhotos.length) % sliderPhotos.length);
  };

  const selectPhoto = (index) => {
    setAutoPlay(false);
    setActivePhoto(index);
  };

  return (
    <div className={`site lang-${language}`}>
      <div className="announcement">{t.announcement}</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={t.brand}>
          <span className="brand-logo-crop"><img src="/assets/is-klimati-logo.png" alt="" /></span>
          <span className="brand-name">{t.brand}</span>
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label={t.menu}>
          {t.nav.map((label, index) => (
            <a key={label} href={["#about", "#services", "#reviews", "#contact"][index]} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Language selector">
            <button className={language === "ka" ? "selected" : ""} onClick={() => setLanguage("ka")} aria-pressed={language === "ka"}>ქარ</button>
            <button className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          </div>
          <div className="header-phones" aria-label={t.callUs}>
            {phoneNumbers.map((phone) => <a className="header-phone" href={phone.href} key={phone.href}>{phone.display}</a>)}
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={t.menu}>
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</p>
            <h1>{t.heroTitle.map((line, index) => <span className={index === 2 ? "accent" : ""} key={line}>{line}</span>)}</h1>
            <p className="hero-description">{t.heroCopy}</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#finder">{t.chooseService}<span aria-hidden="true">↗</span></a>
            </div>
            <div className="trust-list">
              {t.promises.map((promise) => <span key={promise}><b>✓</b>{promise}</span>)}
            </div>
          </div>
          <div className="photo-gallery" aria-label={t.photo}>
            <div className="photo-main">
              <img className="photo-image" src={sliderPhotos[activePhoto]} alt={`${t.photoLabel} ${activePhoto + 1}`} />
              <div className="photo-count">0{activePhoto + 1} <i /> 0{sliderPhotos.length}</div>
            </div>
            <div className="photo-controls">
              <div className="photo-dots">
                {sliderPhotos.map((photo, index) => (
                  <button key={photo} className={activePhoto === index ? "active" : ""} aria-label={`${t.photoLabel} ${index + 1}`} aria-pressed={activePhoto === index} onClick={() => selectPhoto(index)} />
                ))}
              </div>
              <div className="photo-arrows">
                <button aria-label="Previous" onClick={() => movePhoto(-1)}>←</button>
                <button aria-label="Next" onClick={() => movePhoto(1)}>→</button>
              </div>
            </div>
          </div>
          <div className="hero-bottom-note"><span>IS</span><span>{t.areaValue}</span><span>01 — 05</span></div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-grid">
            <div>
              <p className="section-label"><span />{t.aboutLabel}</p>
              <h2>{t.aboutTitle.map((line) => <span key={line}>{line}</span>)}</h2>
            </div>
            <div className="about-details">
              <p className="body-copy">{t.aboutCopy}</p>
              <div className="stats">
                {[["12+", t.stats[0]], ["2,400+", t.stats[1]], ["5.0", t.stats[2]]].map(([value, label]) => (
                  <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="section-heading">
            <div><p className="section-label"><span />{t.servicesLabel}</p><h2>{t.servicesTitle}</h2></div>
            <p className="body-copy">{t.servicesCopy}</p>
          </div>
          <div className="service-grid">
            {t.services.map(([name, description, price], index) => (
              <article className="service-card" key={name}>
                <div className="service-card-top"><span className="service-icon" aria-hidden="true">{serviceIcons[index]}</span><span className="service-number">0{index + 1}</span></div>
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="service-card-bottom"><span>{price}</span><a href="#finder" aria-label={`${t.chooseService}: ${name}`}>↗</a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="finder-section" id="finder">
          <div className="section-wrap finder-grid">
            <div className="finder-intro">
              <p className="section-label"><span />{t.finderLabel}</p>
              <h2>{t.finderTitle}</h2>
              <p className="body-copy">{t.finderCopy}</p>
              <div className="finder-mark" aria-hidden="true">IS<span> / </span>01</div>
            </div>
            <div className="finder-form">
              <label>{t.spaceLabel}
                <select value={space} onChange={(event) => setSpace(Number(event.target.value))}>
                  {t.spaces.map((option, index) => <option value={index} key={option}>{option}</option>)}
                </select>
              </label>
              <label>{t.helpLabel}
                <select value={help} onChange={(event) => setHelp(Number(event.target.value))}>
                  {t.helps.map((option, index) => <option value={index} key={option}>{option}</option>)}
                </select>
              </label>
              <label>{t.timingLabel}
                <select value={timing} onChange={(event) => setTiming(Number(event.target.value))}>
                  {t.timings.map((option, index) => <option value={index} key={option}>{option}</option>)}
                </select>
              </label>
              <div className="recommendation">
                <div><span className="recommendation-dot" /><p>{t.recommendation}<strong>{recommendation}</strong></p></div>
                <a
                  className="button button-primary"
                  href={`https://wa.me/995579007249?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.requestService}<span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="reviews-section section-wrap" id="reviews">
          <div className="section-heading">
            <div><p className="section-label"><span />{t.reviewsLabel}</p><h2>{t.reviewsTitle}</h2></div>
            <div className="review-summary"><strong>{t.reviewScore}</strong><span>{t.reviewNote}</span></div>
          </div>
          <div className="google-review-panel">
            <p>{t.googleReviewDescription}</p>
            <div className="google-review-actions">
              <a
                className="button button-secondary"
                href="/reviews"
              >
                {t.readGoogleReviews}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-grid">
            <div className="contact-copy">
              <p className="section-label"><span />{t.contactLabel}</p>
              <h2>{t.contactTitle}</h2>
              <p className="body-copy">{t.contactCopy}</p>
              <div className="contact-details">
                {phoneNumbers.map((phone, index) => (
                  <a className="contact-item" href={phone.href} key={phone.href}>
                    <span className="contact-icon">{index === 0 ? "↗" : "☎"}</span>
                    <span><small>{t.callUs}</small><strong>{phone.display}</strong></span>
                  </a>
                ))}
                <div className="contact-item"><span className="contact-icon">◷</span><span><small>{t.hours}</small><strong>{t.hoursValue}</strong></span></div>
                <div className="contact-item"><span className="contact-icon">⌖</span><span><small>{t.serviceArea}</small><strong>{t.areaValue}</strong></span></div>
              </div>
              <a className="email-link" href="mailto:info@isklimati.ge">info@isklimati.ge <span>↗</span></a>
              <div className="social-links" aria-label="Social media">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                    <span className={social.icon === "instagram" ? "instagram-icon" : ""} aria-hidden="true">
                      {social.icon === "instagram" ? (
                        <svg viewBox="0 0 24 24" focusable="false">
                          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                          <circle className="instagram-icon-dot" cx="17.5" cy="6.5" r="1" />
                        </svg>
                      ) : social.icon}
                    </span>
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="map-placeholder">
              <iframe
                title={t.mapTitle}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d380702.27708860877!2d44.540518408867946!3d41.80166457109039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600a5485a6432267%3A0x26ee93ca4d7721fb!2zSVMg4YOZ4YOa4YOY4YOb4YOQ4YOi4YOY!5e0!3m2!1sen!2sge!4v1796124625707!5m2!1sen!2sge"
                width="600"
                height="450"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner"><a href="#top" className="footer-brand">{t.brand}<span> HVAC SERVICES</span></a><p>{t.copyright}</p><p>{t.footerNote}</p><a className="back-top" href="#top" aria-label="Back to top">↑</a></div>
      </footer>
    </div>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "/reviews" ? <ReviewsPage /> : <HomePage />;
}

export default App;
