import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const rootDir = path.resolve("c:/Users/Lenovo/Downloads/New Project/orion-digital");

function loadGlobalScript(relPath) {
  const code = fs.readFileSync(path.join(rootDir, relPath), "utf8");
  const context = { window: {}, globalThis: {} };
  context.globalThis = context;
  context.window = context;
  vm.runInNewContext(code, context);
  return context;
}

const servicesCtx = loadGlobalScript("assets/js/services-data.js");
const portfolioCtx = loadGlobalScript("assets/js/portfolio-data.js");

const SERVICES = servicesCtx.ORION_SERVICES;
const PORTFOLIO = portfolioCtx.ORION_PORTFOLIO;

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layout({
  prefix = "./",
  title,
  description,
  activeNav = "",
  schemaJson = null,
  bodyHtml,
  includeServicesScripts = false,
}) {
  const navItems = [
    { id: "home", label: "HOME", href: `${prefix}index.html` },
    { id: "portfolio", label: "WORK", href: `${prefix}portfolio.html` },
    { id: "services", label: "SERVICES", href: `${prefix}services.html` },
    { id: "about", label: "ABOUT", href: `${prefix}about.html` },
    { id: "contact", label: "CONTACT", href: `${prefix}contact.html` },
  ];

  const schemaTag = schemaJson
    ? `<script type="application/ld+json">${JSON.stringify(schemaJson)}</script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <link rel="icon" type="image/svg+xml" href="${prefix}assets/icons/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
  <link rel="stylesheet" href="${prefix}assets/css/style.css">
  <link rel="stylesheet" href="${prefix}assets/css/responsive.css">
  <link rel="stylesheet" href="${prefix}assets/css/animations.css">
  ${schemaTag}
</head>
<body data-root-prefix="${prefix}">
  <a class="skip-link" href="#main-content">Skip to content</a>

  <div id="orion-cursor" class="custom-cursor" aria-hidden="true">
    <div class="custom-cursor__ring">
      <span class="custom-cursor__label"></span>
    </div>
  </div>

  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand-mark" href="${prefix}index.html" data-brand-logo aria-label="ORION.DIGITAL Home">
        <span class="brand-mark__badge" aria-hidden="true">OD</span>
        <span>ORION.DIGITAL</span>
      </a>

      <nav class="nav-links" aria-label="Primary Navigation">
        ${navItems
          .map(
            (n) =>
              `<a class="nav-link" href="${n.href}"${
                n.id === activeNav ? ' aria-current="page"' : ""
              }>${n.label}</a>`
          )
          .join("\n        ")}
      </nav>

      <div class="nav-actions">
        <a class="btn btn--sm btn--primary-light btn-magnetic btn--desktop-only" href="${prefix}contact.html">BOOK A FREE CONSULTATION</a>
        <button id="nav-toggle" class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open navigation menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <div id="mobile-drawer" class="mobile-drawer" hidden>
    <nav aria-label="Mobile Navigation">
      <ul class="mobile-drawer__list">
        ${navItems
          .map(
            (n) =>
              `<li><a class="mobile-drawer__link" href="${n.href}">${n.label}</a></li>`
          )
          .join("\n        ")}
      </ul>
    </nav>
    <div>
      <a class="btn btn--primary-light" style="width: 100%;" href="${prefix}contact.html">BOOK A FREE CONSULTATION</a>
    </div>
  </div>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <div id="package-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="package-modal-title" hidden>
    <div class="modal-dialog">
      <div class="modal-header">
        <div>
          <span class="eyebrow">Service Packages</span>
          <h2 id="package-modal-title" style="margin-top: 0.35rem;">Packages</h2>
        </div>
        <button id="package-modal-close" class="modal-close" type="button" aria-label="Close packages dialog">&times;</button>
      </div>
      <div id="package-modal-body"></div>
    </div>
  </div>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-hero">
        <span class="eyebrow">NEXT STEP</span>
        <h2 class="footer-hero__title" style="margin-top: 0.75rem;">YOU&rsquo;VE SEEN OUR WORK.<br>NOW LET&rsquo;S BUILD YOURS.</h2>
        <a class="btn btn--primary-light btn-magnetic" href="${prefix}contact.html">LET&rsquo;S MAKE SOMETHING GREAT.</a>
      </div>

      <div class="footer-bar">
        <div class="footer-inline-links">
          <a href="${prefix}index.html">Home</a>
          <a href="${prefix}portfolio.html">Work</a>
          <a href="${prefix}services.html">Services</a>
          <a href="${prefix}about.html">About</a>
          <a href="${prefix}contact.html">Contact</a>
          <a href="${prefix}privacy.html">Privacy</a>
          <a href="${prefix}terms.html">Terms</a>
        </div>
        <div class="footer-inline-links" data-social-links></div>
      </div>

      <p style="font-size: 0.8125rem; color: var(--fg-muted); margin-bottom: 1.5rem;">
        ORION.DIGITAL &mdash; Independent Creative &amp; Digital Studio. Available for projects worldwide. &copy; <span data-current-year>2026</span>
      </p>
    </div>

    <div class="footer-wordmark" aria-hidden="true">ORION.DIGITAL</div>
  </footer>

  <script defer src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js"></script>
  <script defer src="${prefix}assets/js/config.js"></script>
  <script defer src="${prefix}assets/js/services-data.js"></script>
  ${includeServicesScripts ? `<script defer src="${prefix}assets/js/services.js"></script>` : ""}
  <script defer src="${prefix}assets/js/main.js"></script>
  <script defer src="${prefix}assets/js/animations.js"></script>
</body>
</html>
`;
}

// 1. about.html
fs.writeFileSync(
  path.join(rootDir, "about.html"),
  layout({
    title: "About Us | ORION.DIGITAL — Independent Creative & Digital Studio",
    description: "Learn about ORION.DIGITAL, an independent creative and digital marketing studio serving international clients.",
    activeNav: "about",
    bodyHtml: `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">Home</a> <span aria-hidden="true">/</span> <span>About</span>
        </nav>
        <span class="eyebrow">ABOUT THE STUDIO</span>
        <h1 class="section-title" style="margin-top: 0.75rem;">NOT JUST AN AGENCY.<br>YOUR DIGITAL GROWTH PARTNER.</h1>
        <p class="section-lead" style="margin-top: 1rem;">
          ORION.DIGITAL is an independent creative and digital marketing studio helping businesses build stronger identities, reach the right audiences and achieve meaningful growth.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container editorial-split">
        <div>
          <span class="eyebrow">OUR PHILOSOPHY</span>
          <h2 class="section-title" style="margin-top: 0.75rem; margin-bottom: 1.25rem;">Strategy, design, content and technology.</h2>
          <p style="margin-bottom: 1rem; color: var(--fg-muted);">
            We combine strategy, design, content and technology to deliver premium digital experiences without unnecessary agency costs.
          </p>
          <p style="color: var(--fg-muted);">
            With over five years of professional experience across social media management, content creation, digital marketing and creative design, we collaborate remotely with ambitious startups and businesses worldwide.
          </p>
        </div>
        <div class="pillar-grid">
          <div class="pillar-card">
            <h3>Core Expertise</h3>
            <p style="color: var(--fg-muted);">Social media management, SEO optimization, paid campaigns, branding, video editing, and web development.</p>
          </div>
          <div class="pillar-card">
            <h3>Editorial Restraint</h3>
            <p style="color: var(--fg-muted);">Minimalist aesthetics paired with structured marketing fundamentals.</p>
          </div>
          <div class="pillar-card">
            <h3>Transparent Communication</h3>
            <p style="color: var(--fg-muted);">Clear scope boundaries, honest metric reporting, and direct collaboration.</p>
          </div>
          <div class="pillar-card">
            <h3>Modular Packages</h3>
            <p style="color: var(--fg-muted);">Basic, Standard, and Premium tiers in USD ($) adapted to your stage.</p>
          </div>
        </div>
      </div>
    </section>
    `,
  })
);

// 2. services.html
fs.writeFileSync(
  path.join(rootDir, "services.html"),
  layout({
    title: "Services & Packages | ORION.DIGITAL",
    description: "Browse all 15 digital marketing, social media, SEO, graphic design, video editing, and web development services from ORION.DIGITAL.",
    activeNav: "services",
    includeServicesScripts: true,
    bodyHtml: `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">Home</a> <span aria-hidden="true">/</span> <span>Services</span>
        </nav>
        <span class="eyebrow">SERVICE CATALOGUE</span>
        <h1 class="section-title" style="margin-top: 0.75rem;">EVERYTHING YOUR BRAND<br>NEEDS TO GROW.</h1>
        <p class="section-lead" style="margin-top: 1rem;">
          Search and filter across all 15 services. Every service includes Basic, Standard, and Premium tiers in USD ($).
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="marketplace-controls">
          <div class="search-row">
            <div class="search-box">
              <svg class="search-box__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <label class="sr-only" for="service-search">Search services</label>
              <input id="service-search" class="search-box__input" type="search" placeholder="Search services (e.g., SEO, Reels, Logo, Ads)...">
            </div>
            <p id="services-count" class="eyebrow" aria-live="polite">Showing 15 of 15 services</p>
          </div>
          <div id="service-filters" class="filter-pills" role="group" aria-label="Filter services by category"></div>
        </div>

        <div id="services-grid" class="services-grid"></div>
        <div id="services-empty" class="empty-state" hidden>No services match your current search or category filter.</div>
        <p class="metrics-footnote">
          * All displayed prices are provisional starting rates in USD ($) until confirmed by the studio owner. Advertising spend, hosting, domains, and third-party tools are separate.
        </p>
      </div>
    </section>
    `,
  })
);

// 3. portfolio.html
fs.writeFileSync(
  path.join(rootDir, "portfolio.html"),
  layout({
    title: "Selected Work & Case Studies | ORION.DIGITAL",
    description: "Explore ORION.DIGITAL case studies including DataWithDeepankar, Workingment, Beetle Dynamics, BoonToon, The Tutorment, and ShotsBySaqlain.",
    activeNav: "portfolio",
    bodyHtml: `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">Home</a> <span aria-hidden="true">/</span> <span>Work</span>
        </nav>
        <span class="eyebrow">SELECTED WORK</span>
        <h1 class="section-title" style="margin-top: 0.75rem;">GOOD WORK.<br>REAL IMPACT.</h1>
        <p class="section-lead" style="margin-top: 1rem;">
          A closer look at our strategy, creative production, and social media execution across industries.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="portfolio-grid">
          ${PORTFOLIO.map(
            (p) => `
          <article class="portfolio-card">
            <div class="portfolio-card__media">
              <img src="./${p.thumbnail}" alt="${esc(p.title)} case study" width="960" height="600" loading="lazy">
            </div>
            <div class="portfolio-card__body">
              <span class="portfolio-card__industry">${esc(p.industry)}</span>
              <h2 class="portfolio-card__title">${esc(p.title)}</h2>
              <p style="color: var(--fg-muted);">${esc(p.summary)}</p>
              <div class="tag-list">
                ${p.services.map((sv) => `<span class="tag">${esc(sv)}</span>`).join("")}
              </div>
              ${
                p.hasSuppliedResults
                  ? `<div class="portfolio-card__results">${p.results
                      .map((r) => `<span>${esc(r.value)}</span>`)
                      .join("")}</div>`
                  : ""
              }
              <a class="btn btn--sm btn--primary-light" href="./portfolio/${p.slug}.html">View Case Study</a>
            </div>
          </article>`
          ).join("")}
        </div>
        <p class="metrics-footnote">
          * Supplied metrics for DataWithDeepankar and Workingment are subject to owner verification. Projects without supplied metrics do not display fabricated figures.
        </p>
      </div>
    </section>
    `,
  })
);

// 4. contact.html
fs.writeFileSync(
  path.join(rootDir, "contact.html"),
  layout({
    title: "Contact & Free Consultation | ORION.DIGITAL",
    description: "Book a free strategy consultation or submit a service enquiry to ORION.DIGITAL.",
    activeNav: "contact",
    bodyHtml: `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="./index.html">Home</a> <span aria-hidden="true">/</span> <span>Contact</span>
        </nav>
        <span class="eyebrow">ENQUIRIES &amp; CONSULTATIONS</span>
        <h1 class="section-title" style="margin-top: 0.75rem;">BOOK A FREE CONSULTATION.</h1>
        <p class="section-lead" style="margin-top: 1rem;">
          Complete the brief below to generate a structured enquiry message for Email or WhatsApp.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-layout">
        <div>
          <span class="eyebrow">DIRECT ENQUIRY WORKFLOW</span>
          <h2 class="section-title" style="margin-top: 0.75rem; margin-bottom: 1.25rem;">DM &ldquo;GROW&rdquo; or send a project brief.</h2>
          <p class="section-lead" style="margin-bottom: 1.5rem;">
            Available for projects worldwide across North America, Europe, MENA, and APAC.
          </p>
          <div id="contact-config-banner" class="config-notice" hidden>
            <strong>Configuration Notice:</strong> Direct Email and WhatsApp numbers are not yet configured in <code>assets/js/config.js</code>. Once configured, the Email and WhatsApp buttons below will activate automatically.
          </div>
          <div class="pillar-card" style="margin-top: 1.5rem;">
            <h3>Third-Party Expenses</h3>
            <p style="color: var(--fg-muted);">Paid advertising budgets, domain registration, web hosting, and paid third-party software subscriptions are billed separately from studio service fees.</p>
          </div>
        </div>

        <form id="enquiry-form" class="contact-form" novalidate>
          <div class="form-field">
            <label class="form-label" for="enquiry-name">Full Name *</label>
            <input id="enquiry-name" class="form-control" type="text" name="name" required autocomplete="name" aria-describedby="enquiry-name-error">
            <span id="enquiry-name-error" class="form-error" role="alert"></span>
          </div>

          <div class="form-field">
            <label class="form-label" for="enquiry-email">Email Address *</label>
            <input id="enquiry-email" class="form-control" type="email" name="email" required autocomplete="email" aria-describedby="enquiry-email-error">
            <span id="enquiry-email-error" class="form-error" role="alert"></span>
          </div>

          <div class="form-field">
            <label class="form-label" for="enquiry-business">Business Name</label>
            <input id="enquiry-business" class="form-control" type="text" name="business" autocomplete="organization">
          </div>

          <div class="form-field">
            <label class="form-label" for="enquiry-country">Country / Region *</label>
            <input id="enquiry-country" class="form-control" type="text" name="country" placeholder="e.g., United States, UK, UAE, India" required aria-describedby="enquiry-country-error">
            <span id="enquiry-country-error" class="form-error" role="alert"></span>
          </div>

          <div class="form-field">
            <label class="form-label" for="enquiry-service">Required Service *</label>
            <select id="enquiry-service" class="form-control" name="service" required aria-describedby="enquiry-service-error">
              <option value="">Select a service...</option>
            </select>
            <span id="enquiry-service-error" class="form-error" role="alert"></span>
          </div>

          <div class="form-field">
            <label class="form-label" for="enquiry-package">Selected Package</label>
            <select id="enquiry-package" class="form-control" name="package">
              <option value="Undecided">Undecided / Recommend for me</option>
              <option value="BASIC">BASIC &mdash; Essential Solution</option>
              <option value="STANDARD">STANDARD &mdash; Growth Solution</option>
              <option value="PREMIUM">PREMIUM &mdash; Complete Solution</option>
            </select>
          </div>

          <div class="form-field form-field--full">
            <label class="form-label" for="enquiry-budget">Estimated Budget (USD)</label>
            <select id="enquiry-budget" class="form-control" name="budget">
              <option value="Under $50">Under $50</option>
              <option value="$50 - $150">$50 &ndash; $150</option>
              <option value="$150 - $500">$150 &ndash; $500</option>
              <option value="$500+">$500+</option>
            </select>
          </div>

          <div class="form-field form-field--full">
            <label class="form-label" for="enquiry-description">Project Description *</label>
            <textarea id="enquiry-description" class="form-control" name="description" required placeholder="Tell us about your brand, goals, timeline, and links..." aria-describedby="enquiry-description-error"></textarea>
            <span id="enquiry-description-error" class="form-error" role="alert"></span>
          </div>

          <div class="form-field form-field--full">
            <button class="btn btn--primary-light btn-magnetic" type="submit">Generate Formatted Enquiry</button>
          </div>

          <div id="enquiry-output" class="enquiry-output" hidden>
            <p id="dispatch-status-note" class="config-notice"></p>
            <pre id="enquiry-preview" class="enquiry-preview"></pre>
            <div class="enquiry-dispatch-actions">
              <a id="dispatch-email" class="btn btn--sm btn--primary-light" href="#">Send via Email</a>
              <a id="dispatch-whatsapp" class="btn btn--sm btn--outline-light" href="#">Send via WhatsApp</a>
              <button id="copy-enquiry" class="btn btn--sm btn--outline-light" type="button">Copy Formatted Enquiry</button>
            </div>
          </div>
        </form>
      </div>
    </section>
    `,
  })
);

// 5. privacy.html
fs.writeFileSync(
  path.join(rootDir, "privacy.html"),
  layout({
    title: "Privacy Policy | ORION.DIGITAL",
    description: "Privacy policy for the static ORION.DIGITAL website.",
    bodyHtml: `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="./index.html">Home</a> <span>/</span> <span>Privacy Policy</span></nav>
        <h1 class="section-title">Privacy Policy</h1>
      </div>
    </section>
    <section class="section">
      <div class="container" style="max-width: 76ch;">
        <div class="draft-banner">Notice: This Privacy Policy reflects the static architecture of ORION.DIGITAL and should be reviewed by the owner before launch.</div>
        <h2 style="margin-bottom: 0.75rem;">1. Static Website &amp; Data Collection</h2>
        <p style="margin-bottom: 1.5rem; color: var(--fg-muted);">This website is a static frontend application. It does not operate a backend database, does not collect payment card information, and does not use invasive third-party trackers.</p>
        <h2 style="margin-bottom: 0.75rem;">2. Enquiry Form Processing</h2>
        <p style="margin-bottom: 1.5rem; color: var(--fg-muted);">Information entered into the enquiry form is processed strictly in your browser to format a message you choose to send via Email, WhatsApp, or clipboard.</p>
      </div>
    </section>
    `,
  })
);

// 6. terms.html
fs.writeFileSync(
  path.join(rootDir, "terms.html"),
  layout({
    title: "Terms of Service (Draft) | ORION.DIGITAL",
    description: "Draft service terms for ORION.DIGITAL marked for owner review.",
    bodyHtml: `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="./index.html">Home</a> <span>/</span> <span>Terms of Service</span></nav>
        <h1 class="section-title">Terms of Service</h1>
      </div>
    </section>
    <section class="section">
      <div class="container" style="max-width: 76ch;">
        <div class="draft-banner"><strong>DRAFT — FOR OWNER REVIEW BEFORE PUBLICATION:</strong> These service terms are provisional and must be approved by the owner before commercial use.</div>
        <h2 style="margin-bottom: 0.75rem;">1. Provisional Pricing &amp; Scope</h2>
        <p style="margin-bottom: 1.5rem; color: var(--fg-muted);">All prices listed are provisional starting estimates in USD ($). Final pricing and deliverables are confirmed in writing prior to project commencement.</p>
        <h2 style="margin-bottom: 0.75rem;">2. Third-Party Expenses</h2>
        <p style="margin-bottom: 1.5rem; color: var(--fg-muted);">Ad budgets, domains, web hosting, and paid third-party subscriptions are separate from ORION.DIGITAL service fees.</p>
        <h2 style="margin-bottom: 0.75rem;">3. No Guaranteed Outcomes</h2>
        <p style="color: var(--fg-muted);">ORION.DIGITAL does not guarantee specific follower counts, search rankings, or ad return on spend.</p>
      </div>
    </section>
    `,
  })
);

// 7. 404.html
fs.writeFileSync(
  path.join(rootDir, "404.html"),
  layout({
    title: "Page Not Found (404) | ORION.DIGITAL",
    description: "The requested page could not be found on ORION.DIGITAL.",
    bodyHtml: `
    <section class="section" style="min-height: 60vh; display: flex; align-items: center;">
      <div class="container">
        <span class="eyebrow">ERROR 404</span>
        <h1 class="hero__title" style="margin-top: 0.75rem;">Page Not Found.</h1>
        <p class="hero__sub" style="margin-inline: 0;">The page you requested may have moved or does not exist.</p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 2rem;">
          <a class="btn btn--primary-light" href="./index.html">Back to Home</a>
          <a class="btn btn--outline-light" href="./services.html">Browse Services</a>
        </div>
      </div>
    </section>
    `,
  })
);

// 8. Individual Service Pages
const servicesOutDir = path.join(rootDir, "services");
fs.mkdirSync(servicesOutDir, { recursive: true });

for (const s of SERVICES) {
  const related = SERVICES.filter((other) => s.relatedSlugs.includes(other.slug));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: s.title, description: s.shortDescription, provider: { "@type": "Organization", name: "ORION.DIGITAL" }, areaServed: "Worldwide" },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "../index.html" }, { "@type": "ListItem", position: 2, name: "Services", item: "../services.html" }, { "@type": "ListItem", position: 3, name: s.title }] }
    ]
  };
  const pkgs = ["basic", "standard", "premium"].map((k) => s.packages[k]);

  fs.writeFileSync(
    path.join(servicesOutDir, `${s.slug}.html`),
    layout({
      prefix: "../",
      title: s.metaTitle,
      description: s.metaDescription,
      activeNav: "services",
      includeServicesScripts: true,
      schemaJson: schema,
      bodyHtml: `
      <section class="page-hero">
        <div class="container editorial-split" style="align-items: center;">
          <div>
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="../index.html">Home</a> <span>/</span> <a href="../services.html">Services</a> <span>/</span> <span>${esc(s.title)}</span>
            </nav>
            <span class="eyebrow">${esc(s.category)} &middot; Starting at $${s.startingPrice}*</span>
            <h1 class="section-title" style="margin-top: 0.75rem;">${esc(s.title)}</h1>
            <p class="section-lead" style="margin-top: 1rem;">${esc(s.overview)}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem;">
              <a class="btn btn--primary-light" href="../contact.html?service=${encodeURIComponent(s.title)}">Book a Free Consultation</a>
              <a class="btn btn--outline-light" href="#packages">Compare Packages</a>
              <a class="btn btn--outline-light" data-service-fiverr="${esc(s.slug)}" href="#" target="_blank" rel="noopener noreferrer" hidden>Order on Fiverr</a>
            </div>
          </div>
          <div>
            <img src="../${s.thumbnail}" alt="${esc(s.title)} liquid glass visual" width="800" height="500" style="border: 1px solid var(--border);">
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container editorial-split">
          <div>
            <h2 style="font-size: 1.65rem; margin-bottom: 1rem;">Key Benefits</h2>
            <ul style="display: flex; flex-direction: column; gap: 0.65rem; margin-bottom: 2rem; color: var(--fg-muted);">
              ${s.benefits.map((b) => `<li>&mdash; ${esc(b)}</li>`).join("")}
            </ul>
            <h2 style="font-size: 1.65rem; margin-bottom: 1rem;">Detailed Deliverables</h2>
            <ul style="display: flex; flex-direction: column; gap: 0.65rem; color: var(--fg-muted);">
              ${s.deliverables.map((d) => `<li>&mdash; ${esc(d)}</li>`).join("")}
            </ul>
          </div>
          <div class="pillar-grid" style="grid-template-columns: 1fr;">
            <div class="pillar-card">
              <h3>Who This Service Is For</h3>
              <ul style="margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.4rem; color: var(--fg-muted);">
                ${s.whoItIsFor.map((w) => `<li>&bull; ${esc(w)}</li>`).join("")}
              </ul>
            </div>
            <div class="pillar-card">
              <h3>Work Process &amp; Delivery</h3>
              <p style="color: var(--fg-muted);"><strong>Typical Turnaround:</strong> ${esc(s.deliveryTime)}</p>
              <p style="margin-top: 0.5rem; color: var(--fg-muted);">Discover &rarr; Strategise &rarr; Create &rarr; Launch &rarr; Optimise</p>
            </div>
            <div class="pillar-card">
              <h3>Revision Policy</h3>
              <p style="color: var(--fg-muted);">${esc(s.revisionPolicy)}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="packages" class="section">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">PACKAGES &amp; PRICING (PROVISIONAL USD)</span>
            <h2 class="section-title">Choose your ${esc(s.title)} tier.</h2>
          </div>

          <div class="package-switcher" role="tablist" aria-label="Highlight package tier" data-pkg-switcher>
            <button class="package-tab" type="button" role="tab" aria-selected="false" data-pkg-tab="basic">Basic</button>
            <button class="package-tab is-active" type="button" role="tab" aria-selected="true" data-pkg-tab="standard">Standard</button>
            <button class="package-tab" type="button" role="tab" aria-selected="false" data-pkg-tab="premium">Premium</button>
          </div>

          <div class="packages-grid">
            ${pkgs
              .map(
                (pkg, idx) => `
            <div class="package-card${idx === 1 ? " package-card--featured" : ""}" data-pkg-panel="${pkg.tier.toLowerCase()}">
              <div class="package-card__tier">${esc(pkg.tier)} &mdash; ${esc(pkg.name)}</div>
              <div class="package-card__price">$${pkg.price}*</div>
              <div class="package-card__meta">${esc(pkg.deliveryTime)} &middot; ${esc(pkg.revisions)}</div>
              <p style="font-size: 0.9375rem; font-weight: 500;">${esc(pkg.deliverables)}</p>
              <ul class="package-card__list" style="color: var(--fg-muted);">
                ${pkg.features.map((f) => `<li>&mdash; ${esc(f)}</li>`).join("")}
              </ul>
              <a class="btn ${idx === 1 ? "btn--primary-light" : "btn--outline-light"}" href="../contact.html?service=${encodeURIComponent(s.title)}&package=${encodeURIComponent(pkg.tier)}">Order / Enquire ${esc(pkg.tier)}</a>
            </div>`
              )
              .join("")}
          </div>

          <div class="table-wrap" style="margin-top: 2.5rem;">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Comparison</th>
                  <th>BASIC ($${s.packages.basic.price}*)</th>
                  <th>STANDARD ($${s.packages.standard.price}*)</th>
                  <th>PREMIUM ($${s.packages.premium.price}*)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Scope</strong></td><td>${esc(s.packages.basic.deliverables)}</td><td>${esc(s.packages.standard.deliverables)}</td><td>${esc(s.packages.premium.deliverables)}</td></tr>
                <tr><td><strong>Delivery</strong></td><td>${esc(s.packages.basic.deliveryTime)}</td><td>${esc(s.packages.standard.deliveryTime)}</td><td>${esc(s.packages.premium.deliveryTime)}</td></tr>
                <tr><td><strong>Revisions</strong></td><td>${esc(s.packages.basic.revisions)}</td><td>${esc(s.packages.standard.revisions)}</td><td>${esc(s.packages.premium.revisions)}</td></tr>
              </tbody>
            </table>
          </div>
          <p class="metrics-footnote">* Provisional USD ($) pricing. ${esc(s.expenseNote)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <h2 style="font-size: 1.75rem; margin-bottom: 1.5rem;">Service FAQs</h2>
          <div class="faq-list">
            ${s.faqs
              .map(
                (f, i) => `
            <div class="faq-item">
              <button class="faq-trigger" type="button" aria-expanded="false" aria-controls="sfaq-${i}">
                <span>${esc(f.q)}</span><span class="faq-icon" aria-hidden="true">+</span>
              </button>
              <div id="sfaq-${i}" class="faq-panel" hidden>${esc(f.a)}</div>
            </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header section-header--split">
            <div><span class="eyebrow">RELATED SERVICES</span><h2 style="font-size: 2rem;">Complementary solutions.</h2></div>
            <a class="btn btn--outline-light" href="../services.html">All 15 Services</a>
          </div>
          <div class="services-grid">
            ${related
              .map(
                (r) => `
            <article class="service-card">
              <div class="service-card__media"><img src="../${r.thumbnail}" alt="${esc(r.title)}" width="800" height="500" loading="lazy"></div>
              <div class="service-card__body">
                <div class="service-card__meta"><span>${esc(r.category)}</span><span>From $${r.startingPrice}*</span></div>
                <h3 class="service-card__title">${esc(r.title)}</h3>
                <p class="service-card__desc">${esc(r.shortDescription)}</p>
                <a class="btn btn--sm btn--primary-light" href="./${r.slug}.html">View Details</a>
              </div>
            </article>`
              )
              .join("")}
          </div>
        </div>
      </section>
      `,
    })
  );
}

// 9. Individual Portfolio Pages
const portfolioOutDir = path.join(rootDir, "portfolio");
fs.mkdirSync(portfolioOutDir, { recursive: true });

for (const p of PORTFOLIO) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "../index.html" },
      { "@type": "ListItem", position: 2, name: "Work", item: "../portfolio.html" },
      { "@type": "ListItem", position: 3, name: p.title }
    ]
  };

  fs.writeFileSync(
    path.join(portfolioOutDir, `${p.slug}.html`),
    layout({
      prefix: "../",
      title: p.metaTitle,
      description: p.metaDescription,
      activeNav: "portfolio",
      schemaJson: schema,
      bodyHtml: `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html">Home</a> <span>/</span> <a href="../portfolio.html">Work</a> <span>/</span> <span>${esc(p.title)}</span>
          </nav>
          <span class="eyebrow">${esc(p.industry)}</span>
          <h1 class="section-title" style="margin-top: 0.75rem;">${esc(p.title)}</h1>
          <p class="section-lead" style="margin-top: 1rem;">${esc(p.summary)}</p>
          <div class="tag-list" style="margin-top: 1.5rem;">
            ${p.services.map((sv) => `<span class="tag">${esc(sv)}</span>`).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <img src="../${p.thumbnail}" alt="${esc(p.title)} case study" width="960" height="600" style="width: 100%; max-height: 480px; object-fit: cover; border: 1px solid var(--border); margin-bottom: 3rem;">
          <div class="editorial-split">
            <div>
              <h2 style="font-size: 1.5rem; margin-bottom: 0.75rem;">Project Overview</h2>
              <p style="margin-bottom: 1.75rem; color: var(--fg-muted);">${esc(p.overview)}</p>
              <h2 style="font-size: 1.5rem; margin-bottom: 0.75rem;">Client Objective</h2>
              <p style="margin-bottom: 1.75rem; color: var(--fg-muted);">${esc(p.objective)}</p>
              <h2 style="font-size: 1.5rem; margin-bottom: 0.75rem;">Strategy</h2>
              <p style="color: var(--fg-muted);">${esc(p.strategy)}</p>
            </div>
            <div class="pillar-grid" style="grid-template-columns: 1fr;">
              <div class="pillar-card">
                <h3>Work Delivered</h3>
                <ul style="margin-top: 0.75rem; display: flex; flex-direction: column; gap: 0.5rem; color: var(--fg-muted);">
                  ${p.workDelivered.map((w) => `<li>&mdash; ${esc(w)}</li>`).join("")}
                </ul>
              </div>
              <div class="pillar-card">
                <h3>Available Results</h3>
                ${
                  p.hasSuppliedResults
                    ? `<ul style="margin-top: 0.75rem; display: flex; flex-direction: column; gap: 0.75rem;">
                        ${p.results.map((r) => `<li><strong style="font-size: 1.5rem; font-family: var(--font-display); display: block;">${esc(r.value)}</strong><span style="color: var(--fg-muted);">${esc(r.label)}</span></li>`).join("")}
                      </ul>`
                    : `<p style="margin-top: 0.5rem; color: var(--fg-muted);">Performance metrics are not publicly disclosed for this project.</p>`
                }
              </div>
              <div class="pillar-card">
                <h3>Project Gallery</h3>
                <p style="margin-top: 0.5rem; color: var(--fg-muted);">${esc(p.galleryNote)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      `,
    })
  );
}

// 10. robots.txt & sitemap.xml
fs.writeFileSync(
  path.join(rootDir, "robots.txt"),
  `User-agent: *\nAllow: /\n\n# Update with production domain once deployed:\n# Sitemap: https://USERNAME.github.io/orion-digital/sitemap.xml\n`,
  "utf8"
);

const allPages = [
  "index.html", "about.html", "services.html", "portfolio.html", "contact.html", "privacy.html", "terms.html",
  ...SERVICES.map((s) => `services/${s.slug}.html`),
  ...PORTFOLIO.map((p) => `portfolio/${p.slug}.html`),
];

fs.writeFileSync(
  path.join(rootDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPages
    .map((p) => `  <url><loc>https://example.com/orion-digital/${p}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
  "utf8"
);

console.log(`Generated 7 root subpages, ${SERVICES.length} service pages, ${PORTFOLIO.length} portfolio pages, robots.txt, and sitemap.xml.`);
