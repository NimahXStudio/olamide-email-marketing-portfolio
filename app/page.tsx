"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, Mail, Workflow, ShoppingBag, ChartNoAxesCombined, X, ExternalLink, Copy, Check, Menu } from "lucide-react";

type WorkItem = { src: string; title: string; label: string; note: string };

const noma: WorkItem[] = [
  { src: "/images/2B08CDBC-69FA-4270-807B-7C482CC34336.png", title: "Welcome series", label: "STUDIO NOMA", note: "Welcome journey" },
  { src: "/images/69017FDF-CE6E-4864-8E89-07C782766D6E.png", title: "Brand story & bestsellers", label: "STUDIO NOMA", note: "Brand storytelling" },
  { src: "/images/B6A30327-D210-4269-A4AD-334EEDBA4D53.png", title: "Abandoned cart", label: "STUDIO NOMA", note: "Cart recovery" },
  { src: "/images/EDD913B4-809A-4684-B412-FDA1D893BD67.png", title: "Product feature", label: "STUDIO NOMA", note: "Product storytelling" },
  { src: "/images/IMG_3664.png", title: "VIP early access", label: "STUDIO NOMA", note: "Promotional campaign" },
  { src: "/images/IMG_3719.png", title: "New arrival launch", label: "STUDIO NOMA", note: "Product launch" },
  { src: "/images/IMG_3751.png", title: "Lifestyle campaign", label: "STUDIO NOMA", note: "Campaign concept" },
];
const yolo: WorkItem[] = [
  { src: "/images/YOLO Fashion Welcome Series.png", title: "Welcome series", label: "YOLO FASHION", note: "Welcome email" },
  { src: "/images/Abandon Cart YOLO.png", title: "Abandoned cart", label: "YOLO FASHION", note: "Cart recovery" },
  { src: "/images/Abandon checkout cart YOLO.png", title: "Checkout reminder", label: "YOLO FASHION", note: "Checkout flow" },
];
const sites = [
  { name: "YOLO Fashion", type: "E-COMMERCE WEBSITE", image: "/images/YOLO-Fashion-Landing-page.png", href: "https://yolo-fashion-landing-page.vercel.app/", description: "A streetwear storefront concept shaped around product discovery, a clear shopping path and a bold visual identity." },
  { name: "Caaviro", type: "E-COMMERCE STOREFRONT", image: "/images/Caaviro%20.jpg", href: "https://shopcaaviro.lovable.app/#shop", description: "A storefront experience focused on presenting products clearly and making the shop easy to explore." },
  { name: "ATV Adventure 2026", type: "WAITLIST LANDING PAGE", image: "/images/ATV%20Adventure%202026.jpg", href: "https://ride-on-waitlist.lovable.app", description: "A landing page for an ATV adventure experience, built to introduce the offer and guide visitors towards joining the waitlist." },
];

export default function Home() {
  const [selected, setSelected] = useState<WorkItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", close); };
  }, [selected]);

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("salauolamid179@gmail.com"); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = "mailto:salauolamid179@gmail.com"; }
  };

  const card = (item: WorkItem, index: number) => (
    <button className="email-card" type="button" key={item.src} onClick={() => setSelected(item)} aria-label={"View " + item.title + " email design"}>
      <span className="email-card-image"><img src={item.src} alt={item.title + " email design"} loading={index > 2 ? "lazy" : "eager"} /><span className="zoom-label">VIEW DESIGN <ArrowUpRight size={14}/></span></span>
      <span className="email-card-caption"><span><small>{item.label}</small><strong>{item.title}</strong><em>{item.note}</em></span><b>{String(index + 1).padStart(2, "0")}</b></span>
    </button>
  );

  return <main>
    <header className="site-header shell">
      <a className="brand-mark" href="#top" aria-label="Olamide Salau home">OS<span>·</span></a>
      <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={21}/></button>
      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a><a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a><a href="#websites" onClick={() => setMenuOpen(false)}>Web projects</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Get in touch <ArrowUpRight size={14}/></a>
      </nav>
    </header>

    <section className="hero shell" id="top">
      <div className="hero-overline"><span><i/> INDEPENDENT EMAIL MARKETING PORTFOLIO</span><span>LAGOS, NIGERIA · 2026</span></div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-kicker">EMAIL MARKETING / RETENTION / CUSTOMER EXPERIENCE</p>
          <h1>Make the<br/>message <em>matter.</em></h1>
          <p className="hero-intro">I’m Olamide Salau. I bring together thoughtful email communication, customer journeys and e-commerce experience to help brands make every touchpoint count.</p>
          <div className="hero-actions"><a className="button-primary" href="#work">Explore selected work <ArrowDown size={16}/></a><a className="underlined-link" href="https://miro.com/app/board/uXjVEBD3oRQ=/?share_link_id=569920312898" target="_blank" rel="noreferrer"><Workflow size={16}/> View my Miro automation board <ArrowUpRight size={14}/></a></div>
        </div>
        <div className="hero-art" aria-label="A preview of email design work">
          <div className="art-backdrop"></div>
          <div className="art-label"><span>01 / SELECTED EMAIL WORK</span><span>DESIGN · JOURNEY · DETAIL</span></div>
          <div className="art-stack"><div className="stack-card stack-one"><img src="/images/YOLO Fashion Welcome Series.png" alt="YOLO Fashion welcome email preview"/></div><div className="stack-card stack-two"><img src="/images/2B08CDBC-69FA-4270-807B-7C482CC34336.png" alt="Studio Noma email preview"/></div><div className="stack-card stack-three"><img src="/images/Abandon Cart YOLO.png" alt="YOLO Fashion abandoned cart email preview"/></div><span className="art-stamp">EMAIL<br/>THAT<br/>CONNECTS<span>✳</span></span></div>
          <div className="art-foot"><span>CAMPAIGNS & AUTOMATIONS</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </div>
      <div className="hero-bottom"><span>01 — STRATEGY</span><span>02 — CREATIVE</span><span>03 — CUSTOMER JOURNEYS</span><span>04 — EXECUTION</span></div>
    </section>

    <section className="brand-marquee" aria-label="Brands and projects">
      <div className="marquee-heading">SELECTED BRANDS & PROJECTS / EMAIL, E-COMMERCE & DIGITAL EXPERIENCES</div>
      <div className="marquee-window"><div className="marquee-track">
        <div className="marquee-set"><span>STUDIO NOMA</span><i>✳</i><span>YOLO FASHION</span><i>✳</i><span>CAAVIRO</span><i>✳</i><span>ATV ADVENTURE</span><i>✳</i><span>KLAVIYO</span><i>✳</i><span>SHOPIFY</span><i>✳</i></div>
        <div className="marquee-set" aria-hidden="true"><span>STUDIO NOMA</span><i>✳</i><span>YOLO FASHION</span><i>✳</i><span>CAAVIRO</span><i>✳</i><span>ATV ADVENTURE</span><i>✳</i><span>KLAVIYO</span><i>✳</i><span>SHOPIFY</span><i>✳</i></div>
      </div></div>
    </section>

    <section className="intro-strip"><div className="shell intro-inner"><span className="eyebrow">A THOUGHTFUL APPROACH</span><p>Good email marketing is not just about what gets sent. It is about <em>what the customer experiences</em> before, during and after the click.</p></div></section>

    <section className="work-section shell" id="work">
      <div className="section-top" data-reveal><span className="eyebrow">01 / SELECTED EMAIL WORK</span><span className="section-aside">DESIGN CONCEPTS · CLICK TO ENLARGE</span></div>
      <div className="section-title-row" data-reveal><h2>Ideas made<br/><em>tangible.</em></h2><p>A collection of email concepts exploring welcome journeys, product storytelling, promotions and cart recovery. Each design is a chance to connect brand voice with a useful next step.</p></div>
      <div className="collection-heading" data-reveal><div><span>01A / BEAUTY & LIFESTYLE</span><h3>Studio Noma</h3></div><p>Seven email concepts</p></div>
      <div className="email-grid">{noma.map(card)}</div>
      <div className="collection-heading yolo-heading" data-reveal><div><span>01B / STREETWEAR & E-COMMERCE</span><h3>YOLO Fashion</h3></div><p>Three email concepts</p></div>
      <div className="email-grid yolo-grid">{yolo.map(card)}</div>
      <p className="work-note">These are portfolio design concepts. They demonstrate creative direction and customer-journey thinking, not verified campaign performance or live automation results.</p>
    </section>

    <section className="approach-section" id="approach"><div className="shell approach-inner">
      <div className="section-top" data-reveal><span className="eyebrow">02 / HOW I THINK ABOUT THE WORK</span><span className="section-aside">CLARITY AT EVERY STEP</span></div>
      <div className="approach-heading" data-reveal><h2>From first hello<br/>to <em>come back soon.</em></h2><p>Every message has a job. I think about the audience, the moment, the message and the next action, then bring the details together.</p></div>
      <div className="approach-steps">
        <article data-reveal><span>01</span><div><h3>Understand</h3><p>Get clear on the brand, audience, customer needs and the reason for the message.</p></div></article>
        <article data-reveal><span>02</span><div><h3>Map the journey</h3><p>Plan the right touchpoints, timing and hand-offs across the customer experience.</p></div></article>
        <article data-reveal><span>03</span><div><h3>Create & build</h3><p>Shape the copy, creative and campaign details so each message feels connected.</p></div></article>
        <article data-reveal><span>04</span><div><h3>Review & improve</h3><p>Check the details, learn from the response and look for ways to make the next step better.</p></div></article>
      </div>
      <a className="miro-feature" href="https://miro.com/app/board/uXjVEBD3oRQ=/?share_link_id=569920312898" target="_blank" rel="noreferrer" data-reveal><span className="miro-icon"><Workflow size={22}/></span><span><small>MY VISUAL WORKFLOW</small><strong>Explore my Miro automation board</strong><em>See how I organise a process from idea to execution.</em></span><span className="miro-arrow"><ArrowUpRight size={22}/></span></a>
    </div></section>

    <section className="web-section shell" id="websites">
      <div className="section-top" data-reveal><span className="eyebrow">03 / E-COMMERCE PROJECTS</span><span className="section-aside">LIVE WEBSITE BUILDS</span></div>
      <div className="section-title-row" data-reveal><h2>Beyond the<br/><em>inbox.</em></h2><p>My e-commerce projects show another part of the customer experience: how a brand presents its products, guides discovery and supports the path to purchase.</p></div>
      <div className="site-grid">{sites.map((site, index) => <article className="site-card" key={site.name} data-reveal><a className="site-image" href={site.href} target="_blank" rel="noreferrer"><img src={site.image} alt={site.name + " website screenshot"} loading="lazy"/><span>OPEN LIVE PROJECT <ArrowUpRight size={15}/></span></a><div className="site-info"><div><small>0{index + 1} / {site.type}</small><h3>{site.name}</h3></div><p>{site.description}</p><a className="site-link" href={site.href} target="_blank" rel="noreferrer">Explore project <ExternalLink size={14}/></a></div></article>)}</div>
    </section>

    <section className="about-section" id="about"><div className="shell about-inner">
      <div className="section-top"><span className="eyebrow">04 / ABOUT OLAMIDE</span><span className="section-aside">MARKETING · OPERATIONS · EXPERIENCE</span></div>
      <div className="about-grid"><h2>Curious by nature.<br/><em>Considered</em> in practice.</h2><div><p className="about-lead">I’m a marketing professional with experience across e-commerce support, customer communication, project coordination and digital workflows.</p><p>My work has included supporting Shopify product launches and promotions, responding to customer and order enquiries, coordinating moving parts and exploring how email can make the customer experience more connected.</p><p>I’m continuing to build my skills in email marketing and automation with a practical mindset and close attention to the details behind the work.</p><a className="resume-link" href="https://drive.google.com/drive/folders/1D2PLPwS23Z3Gn19Nz_cc1AqcgLp0_fhB" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={15}/></a></div></div>
    </div></section>

    <section className="contact-section shell" id="contact"><div className="contact-card" data-reveal><div><span className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</span><h2>Let’s make<br/><em>it connect.</em></h2><p>Open to remote opportunities, collaborations and thoughtful conversations about email marketing and customer experience.</p></div><div className="contact-actions"><a className="contact-mail" href="mailto:salauolamid179@gmail.com"><Mail size={17}/> Send me an email <ArrowUpRight size={16}/></a><button type="button" className="copy-mail" onClick={copyEmail}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "Email copied" : "Copy email address"}</button><span>salauolamid179@gmail.com</span></div></div></section>

    <footer className="site-footer shell"><a className="brand-mark" href="#top">OS<span>·</span></a><span>OLAMIDE SALAU / EMAIL MARKETING & CUSTOMER EXPERIENCE</span><a href="#top">BACK TO TOP ↑</a></footer>

    {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Close design preview"><X size={22}/></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><div><span>{selected.label}</span><span>{selected.note}</span></div><img src={selected.src} alt={selected.title}/><p>{selected.title}</p></div></div>}
  </main>;
}
