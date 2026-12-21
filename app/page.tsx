"use client";

import { useEffect } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Mail, Workflow, ShoppingBag, ChartNoAxesCombined, Menu } from "lucide-react";

const projects = [
  { n: "01", type: "LIFECYCLE STRATEGY", title: "A welcome journey that starts the relationship well.", desc: "A practical welcome sequence designed around the moment someone chooses to hear from a brand. The focus: clear value, a useful first impression and a natural next step.", tags: ["Welcome flow", "Customer journey", "Klaviyo"], label: "STRATEGY CONCEPT" },
  { n: "02", type: "E-COMMERCE OPERATIONS", title: "Campaign support for a store built to move.", desc: "Shopify product launches and promotional campaign support, with customer enquiries and order communication kept close to the day-to-day store experience.", tags: ["Shopify", "Campaign support", "Customer experience"], label: "PRACTICAL EXPERIENCE" },
  { n: "03", type: "AUTOMATION THINKING", title: "From scattered steps to a considered workflow.", desc: "A visual map of how I break work into clear stages, connect actions and make hand-offs easier to follow.", tags: ["Workflow mapping", "Miro", "Process design"], label: "WORKFLOW MAP" }
];

export default function Home() {
  useEffect(() => {
    const targets = document.querySelectorAll("section, .project, .services article, .intro-inner p, .about-grid > *, .workflow-art, .contact-link");
    targets.forEach((node, index) => {
      node.setAttribute("data-reveal", "");
      node.setAttribute("data-reveal-delay", String((index % 4) * 90));
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });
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
  return <main>
    <header className="nav wrap">
      <a className="wordmark" href="#top">OS<span>.</span></a>
      <nav><a href="#approach">Approach</a><a href="#work">Selected work</a><a href="#about">About</a><a className="nav-cta" href="mailto:Salauolamide179@gmail.com">Let’s talk <ArrowUpRight size={15}/></a></nav>
      <a className="mobile-mail" href="mailto:Salauolamide179@gmail.com" aria-label="Email Olamide"><Mail size={19}/></a>
    </header>

    <section className="hero wrap" id="top">
      <div className="hero-top"><span className="eyebrow"><i/> EMAIL MARKETING · CUSTOMER JOURNEYS · AUTOMATION</span><span className="availability">PORTFOLIO / 2026</span></div>
      <div className="hero-grid">
        <div><p className="kicker">Thoughtful communication. Better customer experiences.</p>
          <h1>Make every<br/>email <em>mean</em><br/>something<span className="blue">.</span></h1>
        </div>
        <div className="hero-aside"><div className="orb"><span>OS</span><b>✳</b></div><p>I’m Olamide Salau. I bring together email marketing, e-commerce experience and organised workflows to help brands communicate with more purpose.</p><a className="text-link" href="#work">Explore my work <ArrowDownRight size={17}/></a></div>
      </div>
      <div className="hero-bottom"><span>LAGOS, NIGERIA</span><span>WORKING WITH TEAMS, WHEREVER THEY ARE</span><span>01 — 04</span></div>
    </section>

    <section className="intro-band"><div className="wrap intro-inner"><span className="eyebrow">THE BIG PICTURE</span><p>Good email marketing is more than sending a message. It is understanding <em>who</em> you are speaking to, <em>why</em> it matters, and what should happen next.</p></div></section>

    <section className="section wrap" id="approach">
      <div className="section-head"><span className="eyebrow">01 / WHAT I BRING</span><span className="section-note">STRATEGY MEETS THE DETAILS</span></div>
      <div className="services">
        <article><div className="service-icon"><Mail/></div><span>01</span><h3>Email campaigns<br/>& copy</h3><p>Clear campaign messaging, useful content and a consistent voice across the customer journey.</p></article>
        <article><div className="service-icon"><Workflow/></div><span>02</span><h3>Lifecycle &<br/>automation</h3><p>Mapping welcome journeys and customer touchpoints so communication feels timely and relevant.</p></article>
        <article><div className="service-icon"><ShoppingBag/></div><span>03</span><h3>E-commerce<br/>experience</h3><p>Shopify store support, product launches, promotions and customer communication.</p></article>
        <article><div className="service-icon"><ChartNoAxesCombined/></div><span>04</span><h3>Process &<br/>coordination</h3><p>Organised workflows, thoughtful hand-offs and close attention to the details behind the work.</p></article>
      </div>
    </section>

    <section className="work-section" id="work"><div className="wrap section">
      <div className="section-head"><span className="eyebrow">02 / SELECTED WORK</span><span className="section-note">A MIX OF PRACTICAL EXPERIENCE & CONCEPT WORK</span></div>
      <div className="work-intro"><h2>Work with<br/><em>a reason.</em></h2><p>I believe good work should be easy to understand. Here are a few examples of how I think about customer communication, store activity and connected workflows.</p></div>
      <div className="projects">{projects.map(p=><article className="project" key={p.n}><div className="project-no">{p.n}</div><div className="project-main"><span className="eyebrow">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-end"><span className="project-label">{p.label}</span><ArrowUpRight size={20}/></div></article>)}</div>
      <p className="disclaimer">Portfolio note: concept work is labelled as such. No campaign performance figures or client results are implied where they have not been verified.</p>
    </div></section>

    <section className="section wrap" id="about"><div className="section-head"><span className="eyebrow">03 / A LITTLE ABOUT ME</span><span className="section-note">PEOPLE, PROCESS & PURPOSE</span></div>
      <div className="about-grid"><h2>Curious by nature.<br/><em>Considered</em> in practice.</h2><div><p className="about-lead">I’m Olamide, a marketing professional with experience across e-commerce support, customer communication, project coordination and digital workflows.</p><p>My work has included supporting Shopify product launches and promotions, responding to customer and order enquiries, coordinating moving parts and exploring how email can make the customer experience more connected.</p><p>I’m continuing to build my skills in email marketing and automation, with a practical mindset and a strong interest in the details that make good marketing work.</p><a className="text-link" href="https://drive.google.com/drive/folders/1D2PLPwS23Z3Gn19Nz_cc1AqcgLp0_fhB" target="_blank" rel="noreferrer">View my résumé <ArrowUpRight size={16}/></a></div></div>
    </section>

    <section className="automation"><div className="wrap automation-inner"><div><span className="eyebrow">04 / HOW I WORK</span><h2>Make the process<br/><em>visible.</em></h2></div><div><div className="workflow-art"><div className="flow-node">Understand<span>01</span></div><div className="flow-line"/><div className="flow-node">Plan<span>02</span></div><div className="flow-line"/><div className="flow-node">Build<span>03</span></div><div className="flow-line"/><div className="flow-node">Review<span>04</span></div></div><p>I use visual workflows to organise tasks, clarify dependencies and make the next step easier to see.</p><a className="light-link" href="https://miro.com/app/board/uXjVEBD3oRQ=/?share_link_id=569920312898" target="_blank" rel="noreferrer">Explore my Miro automation board <ArrowUpRight size={16}/></a></div></div></section>

    <section className="contact wrap"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s make<br/><em>it connect.</em></h2><a className="contact-link" href="mailto:Salauolamide179@gmail.com">Start a conversation <ArrowUpRight/></a><p>Open to remote opportunities and collaborations.</p></section>
    <footer className="footer wrap"><a className="wordmark" href="#top">OS<span>.</span></a><span>OLAMIDE SALAU · EMAIL MARKETING & AUTOMATION</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}