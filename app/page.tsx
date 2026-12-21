"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Mail, Workflow, ShoppingBag, ChartNoAxesCombined, X, ExternalLink, Sparkles } from "lucide-react";

type Visual = { src: string; title: string; brand: string; detail: string };
const studioNoma: Visual[] = [
  { src: "/images/2B08CDBC-69FA-4270-807B-7C482CC34336.png", title: "Studio Noma email concept", brand: "STUDIO NOMA", detail: "Email design" },
  { src: "/images/69017FDF-CE6E-4864-8E89-07C782766D6E.png", title: "Studio Noma email concept", brand: "STUDIO NOMA", detail: "Email design" },
  { src: "/images/B6A30327-D210-4269-A4AD-334EEDBA4D53.png", title: "Studio Noma email concept", brand: "STUDIO NOMA", detail: "Email design" },
  { src: "/images/EDD913B4-809A-4684-B412-FDA1D893BD67.png", title: "Studio Noma email concept", brand: "STUDIO NOMA", detail: "Email design" },
  { src: "/images/IMG_3664.png", title: "Studio Noma email concept", brand: "STUDIO NOMA", detail: "Email design" },
  { src: "/images/IMG_3719.png", title: "Studio Noma email concept", brand: "STUDIO NOMA", detail: "Email design" },
  { src: "/images/IMG_3751.png", title: "Studio Noma email concept", brand: "STUDIO NOMA", detail: "Email design" },
  { src: "/images/fbd80a46-3dc5-4aac-93e1-77bedffbcaca.jpeg", title: "Additional campaign visual", brand: "EMAIL DESIGN", detail: "Campaign visual" }
];
const yoloEmails: Visual[] = [
  { src: "/images/YOLO Fashion Welcome Series.png", title: "YOLO Fashion welcome series", brand: "YOLO FASHION", detail: "Welcome email" },
  { src: "/images/Abandon Cart YOLO.png", title: "YOLO Fashion abandoned cart", brand: "YOLO FASHION", detail: "Abandoned cart email" },
  { src: "/images/Abandon checkout cart YOLO.png", title: "YOLO Fashion checkout reminder", brand: "YOLO FASHION", detail: "Checkout reminder" }
];
const ecommerceProjects = [
  { name: "YOLO Fashion", category: "FASHION E-COMMERCE", description: "A responsive cap-store experience built around a bold streetwear identity, product discovery and a clear shopping journey.", image: "/images/YOLO-Fashion-Landing-page.png", href: "https://yolo-fashion-landing-page.vercel.app/", action: "Explore the live store" },
  { name: "Caaviro", category: "E-COMMERCE STOREFRONT", description: "An e-commerce landing page concept focused on presenting the shop and making product browsing easy to explore.", image: "/images/Caaviro%20.jpg", href: "https://shopcaaviro.lovable.app/#shop", action: "Explore the live shop" }
];

export default function Home() {
  const [activeVisual, setActiveVisual] = useState<Visual | null>(null);
  useEffect(() => {
    const targets = document.querySelectorAll("section, .visual-card, .ecom-card, .services article, .intro-inner p, .about-grid > *, .workflow-art, .contact-link");
    targets.forEach((node, index) => {
      node.setAttribute("data-reveal", "");
      node.setAttribute("data-reveal-delay", String((index % 4) * 90));
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    targets.forEach((node) => observer.observe(node));
    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);
    const update = () => { const max = document.documentElement.scrollHeight - window.innerHeight; progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`; };
    window.addEventListener("scroll", update, { passive: true }); update();
    const move = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--pointer-x", event.clientX + "px");
      document.documentElement.style.setProperty("--pointer-y", event.clientY + "px");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", update); window.removeEventListener("pointermove", move); progress.remove(); };
  }, []);
  useEffect(() => {
    if (!activeVisual) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setActiveVisual(null); };
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", closeOnEscape); document.body.style.overflow = ""; };
  }, [activeVisual]);

  const visualCard = (visual: Visual, index: number) => (
    <button className="visual-card" key={visual.src} type="button" onClick={() => setActiveVisual(visual)} aria-label={`Open ${visual.title}`}>
      <span className="visual-image"><img src={visual.src} alt={visual.title} loading={index > 3 ? "lazy" : "eager"} /><span className="visual-open"><ArrowUpRight size={18}/></span></span>
      <span className="visual-meta"><span><b>{visual.brand}</b><small>{visual.detail}</small></span><span className="visual-number">{String(index + 1).padStart(2, "0")}</span></span>
    </button>
  );

  return <main>
    <header className="nav wrap">
      <a className="wordmark" href="#top">OS<span>.</span></a>
      <nav><a href="#approach">Approach</a><a href="#email-work">Email work</a><a href="#web-projects">Web projects</a><a href="#about">About</a><a className="nav-cta" href="mailto:salauolamid179@gmail.com">Let’s talk <ArrowUpRight size={15}/></a></nav>
      <a className="mobile-mail" href="mailto:salauolamid179@gmail.com" aria-label="Email Olamide"><Mail size={19}/></a>
    </header>

    <section className="hero wrap" id="top">
      <div className="hero-top"><span className="eyebrow"><i/> EMAIL MARKETING · CUSTOMER JOURNEYS · E-COMMERCE</span><span className="availability">PORTFOLIO / 2026</span></div>
      <div className="hero-grid">
        <div><p className="kicker">Thoughtful communication. Better customer experiences.</p>
          <h1>Make every<br/>email <em>mean</em><br/>something<span className="blue">.</span></h1>
        </div>
        <div className="hero-aside"><div className="orb"><span>OS</span><b>✳</b></div><p>I’m Olamide Salau. I bring together email marketing, e-commerce experience and organised workflows to help brands communicate with more purpose.</p><a className="text-link" href="#email-work">Explore my work <ArrowDownRight size={17}/></a><a className="hero-board-link" href="https://miro.com/app/board/uXjVEBD3oRQ=/?share_link_id=569920312898" target="_blank" rel="noreferrer"><Workflow size={15}/> Explore my Miro automation board <ArrowUpRight size={14}/></a></div>
      </div>
      <div className="hero-bottom"><span>LAGOS, NIGERIA</span><span>WORKING WITH TEAMS, WHEREVER THEY ARE</span><span>01 — 04</span></div>
    </section>

    <section className="intro-band"><div className="wrap intro-inner"><span className="eyebrow">THE BIG PICTURE</span><p>Good email marketing is more than sending a message. It is understanding <em>who</em> you are speaking to, <em>why</em> it matters, and what should happen next.</p></div></section>

    <section className="showcase-section wrap" id="email-work">
      <div className="section-head"><span className="eyebrow">01 / EMAIL DESIGN WORK</span><span className="section-note">REAL DESIGN SAMPLES · CLICK TO ENLARGE</span></div>
      <div className="showcase-heading"><div><span className="eyebrow">CAMPAIGNS & CUSTOMER JOURNEYS</span><h2>Email should feel<br/><em>like the brand.</em></h2></div><p>A selection of email concepts created for e-commerce brands, from first welcome to cart recovery and product storytelling. Select any design to view it larger.</p></div>
      <div className="brand-gallery"><div className="brand-heading"><div><span className="eyebrow">01A / STUDIO NOMA</span><h3>Beauty, lifestyle & product storytelling</h3></div><span>EMAIL CONCEPTS</span></div><div className="visual-grid">{studioNoma.map(visualCard)}</div></div>
      <div className="brand-gallery yolo-email-gallery"><div className="brand-heading"><div><span className="eyebrow">01B / YOLO FASHION</span><h3>Welcome, cart recovery & checkout</h3></div><span>EMAIL CONCEPTS</span></div><div className="visual-grid yolo-email-grid">{yoloEmails.map(visualCard)}</div></div>
      <p className="disclaimer">These are portfolio design concepts and examples of my approach. They are not presented as verified live campaign results.</p>
    </section>

    <section className="section wrap" id="approach">
      <div className="section-head"><span className="eyebrow">02 / WHAT I BRING</span><span className="section-note">STRATEGY MEETS THE DETAILS</span></div>
      <div className="services">
        <article><div className="service-icon"><Mail/></div><span>01</span><h3>Email campaigns<br/>& copy</h3><p>Clear campaign messaging, useful content and a consistent voice across the customer journey.</p></article>
        <article><div className="service-icon"><Workflow/></div><span>02</span><h3>Lifecycle &<br/>automation</h3><p>Mapping welcome journeys and customer touchpoints so communication feels timely and relevant.</p></article>
        <article><div className="service-icon"><ShoppingBag/></div><span>03</span><h3>E-commerce<br/>experience</h3><p>Shopify store support, product launches, promotions and customer communication.</p></article>
        <article><div className="service-icon"><ChartNoAxesCombined/></div><span>04</span><h3>Process &<br/>coordination</h3><p>Organised workflows, thoughtful hand-offs and close attention to the details behind the work.</p></article>
      </div>
    </section>

    <section className="web-projects-section" id="web-projects"><div className="wrap section">
      <div className="section-head"><span className="eyebrow">03 / E-COMMERCE & WEB PROJECTS</span><span className="section-note">BUILT EXPERIENCES · LIVE LINKS</span></div>
      <div className="showcase-heading"><div><span className="eyebrow">STORE DESIGN & CUSTOMER EXPERIENCE</span><h2>From the first<br/><em>click onward.</em></h2></div><p>Two e-commerce projects that show how I think about product presentation, storefront journeys and the experience around a purchase.</p></div>
      <div className="ecom-grid">{ecommerceProjects.map((project) => <article className="ecom-card" key={project.name}>
        <button type="button" className="ecom-image" onClick={() => setActiveVisual({src:project.image,title:project.name + " landing page",brand:project.name,detail:"Website preview"})} aria-label={`Enlarge ${project.name} screenshot`}><img src={project.image} alt={project.name + " landing page screenshot"} loading="lazy"/><span className="image-expand"><Sparkles size={15}/> View preview</span></button>
        <div className="ecom-copy"><span className="eyebrow">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><a href={project.href} target="_blank" rel="noreferrer" className="live-link">{project.action} <ExternalLink size={15}/></a></div>
      </article>)}</div>
    </div></section>

    <section className="section wrap" id="about"><div className="section-head"><span className="eyebrow">04 / A LITTLE ABOUT ME</span><span className="section-note">PEOPLE, PROCESS & PURPOSE</span></div>
      <div className="about-grid"><h2>Curious by nature.<br/><em>Considered</em> in practice.</h2><div><p className="about-lead">I’m Olamide, a marketing professional with experience across e-commerce support, customer communication, project coordination and digital workflows.</p><p>My work has included supporting Shopify product launches and promotions, responding to customer and order enquiries, coordinating moving parts and exploring how email can make the customer experience more connected.</p><p>I’m continuing to build my skills in email marketing and automation, with a practical mindset and a strong interest in the details that make good marketing work.</p><a className="text-link" href="https://drive.google.com/drive/folders/1D2PLPwS23Z3Gn19Nz_cc1AqcgLp0_fhB" target="_blank" rel="noreferrer">View my résumé <ArrowUpRight size={16}/></a></div></div>
    </section>

    <section className="automation"><div className="wrap automation-inner"><div><span className="eyebrow">05 / HOW I WORK</span><h2>Make the process<br/><em>visible.</em></h2></div><div><div className="workflow-art"><div className="flow-node">Understand<span>01</span></div><div className="flow-line"/><div className="flow-node">Plan<span>02</span></div><div className="flow-line"/><div className="flow-node">Build<span>03</span></div><div className="flow-line"/><div className="flow-node">Review<span>04</span></div></div><p>I use visual workflows to organise tasks, clarify dependencies and make the next step easier to see.</p><a className="light-link" href="https://miro.com/app/board/uXjVEBD3oRQ=/?share_link_id=569920312898" target="_blank" rel="noreferrer">Explore my Miro automation board <ArrowUpRight size={16}/></a></div></div></section>

    <section className="contact wrap"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s make<br/><em>it connect.</em></h2><a className="contact-link" href="mailto:salauolamid179@gmail.com">Start a conversation <ArrowUpRight/></a><p>salauolamid179@gmail.com · Open to remote opportunities and collaborations.</p></section>
    <footer className="footer wrap"><a className="wordmark" href="#top">OS<span>.</span></a><span>OLAMIDE SALAU · EMAIL MARKETING & AUTOMATION</span><a href="#top">BACK TO TOP ↑</a></footer>

    {activeVisual && <div className="lightbox" role="dialog" aria-modal="true" aria-label={activeVisual.title} onClick={() => setActiveVisual(null)}>
      <button className="lightbox-close" type="button" onClick={() => setActiveVisual(null)} aria-label="Close preview"><X size={22}/></button>
      <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}><div className="lightbox-heading"><span>{activeVisual.brand}</span><span>{activeVisual.detail}</span></div><img src={activeVisual.src} alt={activeVisual.title}/><p>{activeVisual.title}</p></div>
    </div>}
  </main>;
}
