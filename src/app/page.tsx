"use client";

import { useEffect, useRef } from "react";

const BODY = `
<div class="aura"></div>

<nav class="railnav">
  <a href="#impact"><span class="bar"></span>01 IMPACT</a>
  <a href="#work"><span class="bar"></span>02 WORK</a>
  <a href="#built"><span class="bar"></span>03 BUILT</a>
  <a href="#path"><span class="bar"></span>04 PATH</a>
  <a href="#about"><span class="bar"></span>05 ABOUT</a>
  <a href="#contact"><span class="bar"></span>06 CONTACT</a>
</nav>

<div class="shell">
  <div class="top">
    <span class="name">ANIKET PARIHAR / 2026</span>
    <span class="avail"><i></i> Berlin, available now</span>
  </div>

  <header class="hero" id="hero">
    <div class="herowrap">
      <div class="hmain">
        <h1>
          <span class="ln"><span>I find the</span></span>
          <span class="ln"><span><span class="grad">opportunity.</span></span></span>
          <span class="ln"><span>I ship it.</span></span>
        </h1>
        <p class="lede">I turn unclear problems into products people actually use, inside companies and on my own. <b>Hands-on Senior PM and ex-founder.</b></p>
        <div class="actions">
          <a class="btn solid" href="#work">See selected work ↘</a>
          <a class="btn ghost" href="mailto:writetoaniketparihar@gmail.com">Get in touch</a>
        </div>
      </div>

      <aside class="snap">
        <span class="badge"><i></i> AVAILABLE NOW · BERLIN</span>
        <img class="por" src="/aniket.jpg" alt="Aniket Parihar">
        <div class="sname">Aniket Parihar</div>
        <div class="srole">Senior Product Manager · 10+ years · ex-founder</div>
        <div class="prev">
          <span class="plabel">PREVIOUSLY</span>
          <span class="pcos">Zalando · Paytm · Placker · Creative Tinsel</span>
        </div>
      </aside>
    </div>
  </header>

  <section id="impact">
    <div class="shead rv"><h2>By the numbers</h2><span class="ix">01 / IMPACT</span></div>
    <div class="grid6">
      <div class="stat rv"><div class="f met" data-to="45" data-suffix="M+">0</div><div class="l">Users impacted</div><div class="d">Across Zalando (30M+ DAUs) and Paytm (100M+ users)</div></div>
      <div class="stat rv"><div class="f met" data-to="2.5" data-dec="1" data-prefix="€" data-suffix="M+">0</div><div class="l">Revenue driven</div><div class="d">Direct uplift across CMS and marketplace products</div></div>
      <div class="stat rv"><div class="f met" data-to="160" data-prefix="$" data-suffix="K+">0</div><div class="l">Costs saved</div><div class="d">By invalidating concepts before build</div></div>
      <div class="stat rv"><div class="f met" data-to="10" data-suffix="+">0</div><div class="l">Years in tech</div><div class="d">8+ years in Product Management, 3 continents</div></div>
      <div class="stat rv"><div class="f met" data-to="8" data-suffix="+">0</div><div class="l">Products shipped</div><div class="d">Including 4 AI-powered tools, end-to-end</div></div>
      <div class="stat rv"><div class="f met" data-to="150" data-suffix="+">0</div><div class="l">PMs mentored</div><div class="d">Coached via CareerFoundry and Fiverr</div></div>
    </div>
  </section>

  <section id="work">
    <div class="shead rv"><h2>Things I've shipped</h2><span class="ix">02 / WORK</span></div>

    <div class="chapter">
      <div class="rv">
        <div class="cn">01</div><div class="ct">Zero-to-One Content Platform</div><div class="cco">Zalando SE</div>
        <div class="cd">Built a content management system from scratch for 300 internal users that powered content for 45M daily active users. Cut time-to-publish from 2 days to 12 hours and drove 1.5x more articles.</div>
        <div class="pills"><span class="pill">€2M revenue uplift</span><span class="pill">2 days → 12 hours</span><span class="pill">1.5x more articles</span></div>
        <button class="more">Read the full story <span class="pl">+</span></button>
        <div class="detail"><div class="inner"><div class="detin">
          <div class="db"><span class="dl">THE PROBLEM</span><p>Zalando wanted to double the articles on the platform, but the CMS was a 10-year-old desktop app used by 300 photographers, retouchers, and copywriters producing content for 45M daily active users. It was buggy and slow, new features took weeks, and people had built workarounds for basic tasks. It could never scale to 2x.</p></div>
          <div class="db"><span class="dl">WHAT I DID</span><ul><li>Wrote the strategy paper for long-term content creation.</li><li>Aligned every stakeholder on one north star: time to go online.</li><li>Shadowed all three user groups to map their real pain points.</li><li>Prioritized and co-created solutions with engineering and design.</li><li>Rolled out incrementally: photographers first, then retouchers, then copywriters.</li></ul></div>
          <div class="db"><span class="dl">THE IMPACT</span><ul><li>Time to go online dropped from 2 days to 12 hours.</li><li>1.5x more articles in year two, on track for the 2x target.</li><li>€2M in additional revenue generated.</li></ul></div>
        </div></div></div>
      </div>
      <div class="cmet rv"><div class="big met" data-to="2" data-prefix="€" data-suffix="M">0</div><div class="cl">additional revenue generated</div></div>
    </div>

    <div class="chapter">
      <div class="rv">
        <div class="cn">02</div><div class="ct">Reducing Image-Related Returns</div><div class="cco">Zalando SE</div>
        <div class="cd">Led a cross-team A/B test on product-image quality across footwear, premium apparel, and accessories. Served 2x-density WebP images with no hit to load speed, lifting conversion and cutting "looked different" returns.</div>
        <div class="pills"><span class="pill">+18% zoom interactions</span><span class="pill">+0.5pp add-to-cart</span><span class="pill">load speed unchanged</span></div>
        <button class="more">Read the full story <span class="pl">+</span></button>
        <div class="detail"><div class="inner"><div class="detin">
          <div class="db"><span class="dl">THE PROBLEM</span><p>Across user studies, session data, and return reports, 3-5% of returns said the "product looked different from the images." Users zoomed on photos repeatedly, then dropped off without adding to cart, especially in footwear and premium apparel. The root cause wasn't the photography, it was delivery: standard-resolution JPEGs that looked soft on modern retina and 4K screens. Simply raising resolution would slow the pages down.</p></div>
          <div class="db"><span class="dl">WHAT I DID</span><ul><li>Ran an A/B test across footwear, premium apparel, and accessories.</li><li>Coordinated three teams: PDP front-end, the global image pipeline, and Zalando Fashion Studio.</li><li>Served 2x-density WebP images via CDN with lazy loading and responsive resizing.</li><li>Ran across desktop and mobile web for two weeks.</li></ul></div>
          <div class="db"><span class="dl">THE IMPACT</span><ul><li>Zoom interactions up 18%.</li><li>Add-to-cart +0.5pp; conversion 4.00% → 4.06%.</li><li>Load speed (LCP) unchanged at 2.7 seconds.</li><li>"Looked different" returns down a directional 10-15%.</li></ul></div>
        </div></div></div>
      </div>
      <div class="cmet rv"><div class="big met" data-to="18" data-prefix="+" data-suffix="%">0</div><div class="cl">zoom interactions on PDPs</div></div>
    </div>

    <div class="chapter">
      <div class="rv">
        <div class="cn">03</div><div class="ct">Placker Onboarding</div><div class="cco">Placker</div>
        <div class="cd">Sole PM on a B2B project tool with 1,000+ paying customers. Fixed a 60% drop-off between task creation and inviting teammates with a one-click invite and a contextual nudge. Users who invited a teammate showed 3x higher D14 retention.</div>
        <div class="pills"><span class="pill">16% → 22% activation</span><span class="pill">60% drop-off fixed</span><span class="pill">one-click invite</span></div>
        <button class="more">Read the full story <span class="pl">+</span></button>
        <div class="detail"><div class="inner"><div class="detin">
          <div class="db"><span class="dl">THE PROBLEM</span><p>Activation was 16%, well below the 40% benchmark. A funnel audit showed a 60% drop-off between creating a task and inviting a teammate. The invite was buried in a menu, so users never felt the collaborative value and most churned as solo users.</p></div>
          <div class="db"><span class="dl">WHAT I DID</span><ul><li>Moved "Add Members" out of a hidden menu onto the board workspace.</li><li>Added a contextual nudge right after the first task is created.</li><li>Replaced the multi-step email invite with a one-click invite link.</li><li>A/B tested over 2-3 weeks, tracking task-to-invite, activation, and D7/D14 retention.</li></ul></div>
          <div class="db"><span class="dl">THE IMPACT</span><ul><li>Activation improved from 16% to 22%, a 37% lift.</li><li>Users who invited a teammate showed 3x higher D14 retention.</li><li>Zero negative impact on guardrail metrics.</li></ul></div>
        </div></div></div>
      </div>
      <div class="cmet rv"><div class="big met" data-to="37" data-suffix="%">0</div><div class="cl">lift in activation rate</div></div>
    </div>

    <div class="chapter">
      <div class="rv">
        <div class="cn">04</div><div class="ct">Offline Wallet Payments Pilot</div><div class="cco">Paytm</div>
        <div class="cd">Led Paytm's first offline wallet integration across 20 Café Coffee Day outlets. Designed a sub-10-second pay flow, trained baristas, and proved the model that paved the way for the nationwide merchant rollout.</div>
        <div class="pills"><span class="pill">10K+ monthly transactions</span><span class="pill">20 outlets live</span><span class="pill">first offline pilot</span></div>
        <button class="more">Read the full story <span class="pl">+</span></button>
        <div class="detail"><div class="inner"><div class="detin">
          <div class="db"><span class="dl">THE PROBLEM</span><p>Paytm had 100M+ users, but almost all usage was online. The next growth lever was offline payments, and nothing existed for it: no merchant POS integration, no consumer habit of paying by phone at a counter, and a real trust barrier on both sides. We needed proof before committing to a nationwide rollout.</p></div>
          <div class="db"><span class="dl">WHAT I DID</span><ul><li>Picked Café Coffee Day as the pilot: high footfall, tech-savvy customers, national brand.</li><li>Built wallet integration with engineering for both iOS and Android.</li><li>Trained baristas to accept wallet payments.</li><li>Designed a sub-10-second flow: scan, confirm, done.</li><li>Rolled out across 20 outlets, monitoring success rates and complaints daily.</li></ul></div>
          <div class="db"><span class="dl">THE IMPACT</span><ul><li>10K+ monthly transactions within the first quarter.</li><li>Transaction success rate above 95% after early fixes.</li><li>Proved the model that paved the way for Paytm's merchant rollout.</li></ul></div>
        </div></div></div>
      </div>
      <div class="cmet rv"><div class="big met" data-to="10" data-suffix="K+">0</div><div class="cl">monthly transactions in Q1</div></div>
    </div>

    <div class="chapter">
      <div class="rv">
        <div class="cn">05</div><div class="ct">Product Strategy &amp; Validation</div><div class="cco">Multiple Startups</div>
        <div class="cd">Fractional PM running 3-week validation sprints for seed-stage founders across gaming, edtech, and marketplace. Invalidated 2 concepts before build, scoped 1 to launch, and saved founders real runway.</div>
        <div class="pills"><span class="pill">$160K+ costs saved</span><span class="pill">3 concepts validated</span><span class="pill">3-week sprints</span></div>
        <button class="more">Read the full story <span class="pl">+</span></button>
        <div class="detail"><div class="inner"><div class="detin">
          <div class="db"><span class="dl">THE PROBLEM</span><p>Seed-stage founders across gaming, edtech, and marketplace were building on assumptions, not evidence. No structured discovery, no validation framework, and a high risk of burning runway on the wrong product.</p></div>
          <div class="db"><span class="dl">WHAT I DID</span><ul><li>Ran 3-week validation sprints, one per concept.</li><li>User interviews, competitive analysis, and market sizing.</li><li>Rapid prototypes to test the core assumptions.</li><li>A clear go/no-go recommendation backed by evidence.</li></ul></div>
          <div class="db"><span class="dl">THE IMPACT</span><ul><li>$160K+ in development costs saved.</li><li>2 concepts invalidated before build, 1 scoped to launch.</li><li>Founders redirected to validated opportunities.</li></ul></div>
        </div></div></div>
      </div>
      <div class="cmet rv"><div class="big met" data-to="160" data-prefix="$" data-suffix="K+">0</div><div class="cl">development costs saved</div></div>
    </div>
  </section>

  <section id="built">
    <div class="shead rv"><h2>AI products, built solo</h2><span class="ix">03 / BUILT</span></div>
    <div class="cards">
      <a class="card rv" href="https://claudespend.live" target="_blank" rel="noopener noreferrer"><div class="lbl"><span>CLAUDE SPEND</span><span class="live">● LIVE</span></div><div class="f met" data-to="600" data-suffix="+">0</div><div class="d">Users tracking their Claude Code spend, costs, and sessions in one clean dashboard.</div><div class="cfoot"><span>claudespend.live</span><span class="arw">View →</span></div></a>
      <a class="card rv" href="#geo"><div class="lbl"><span>GEO VISIBILITY</span><span class="live">● CLIENT</span></div><div class="f met" data-to="300" data-prefix="€" data-suffix="/mo">0</div><div class="d">Scores how a brand shows up in AI search. Won the founder his first paying client.</div><div class="cfoot"><span>Built solo · Claude Code</span><span class="arw">View →</span></div></a>
      <a class="card rv" href="https://financeforpms.com/" target="_blank" rel="noopener noreferrer"><div class="lbl"><span>FINANCE FOR PMs</span><span class="live">● LIVE</span></div><div class="f met" data-to="50" data-suffix="+">0</div><div class="d">A learning tool for PMs to understand finance through real product scenarios.</div><div class="cfoot"><span>financeforpms.com</span><span class="arw">View →</span></div></a>
      <a class="card rv" href="#aryabhata"><div class="lbl"><span>ARYABHATA</span><span>WORKFLOW</span></div><div class="f met" data-to="10" data-suffix="+">0</div><div class="d">A Claude Code workflow that helps PMs make better product decisions with structured frameworks.</div><div class="cfoot"><span>Built solo · Claude Code</span><span class="arw">View →</span></div></a>
    </div>
  </section>

  <section id="path">
    <div class="shead rv"><h2>Experience</h2><span class="ix">04 / PATH</span></div>
    <div class="exp rv"><div class="when">2023 — Present</div><div><div class="er">Fractional Senior Product Manager</div><div class="ec">Multiple Startups · Berlin</div><div class="ed">Product strategy and validation for seed-stage founders and B2B SaaS companies across Europe.</div><ul><li>Sole PM at Placker (1,000+ paying teams); lifted activation 16% → 22%.</li><li>Saved founders $160K+ by invalidating 2 concepts before build.</li></ul></div></div>
    <div class="exp rv"><div class="when">2017 — 2022</div><div><div class="er">Product Manager</div><div class="ec">Zalando SE · Berlin</div><div class="ed">Europe's leading fashion marketplace. €14.6B+ GMV, 50M+ customers.</div><ul><li>Owned CMS for 300+ internal users and 200+ partners; €2.5M revenue uplift for 30M+ DAUs.</li><li>Shipped an ML image-tagging model at 85% accuracy across 2,000+ SKUs.</li></ul></div></div>
    <div class="exp rv"><div class="when">2015 — 2017</div><div><div class="er">Associate Product Manager</div><div class="ec">Paytm · India</div><div class="ed">India's leading fintech. 100M+ users, $5B GMV, 5M+ merchants.</div><ul><li>Launched brand stores for 100+ brands, +10% brand sales.</li><li>Ran the first Paytm wallet offline pilot: 10K+ monthly transactions.</li></ul></div></div>
    <div class="exp rv"><div class="when">2013 — 2015</div><div><div class="er">Co-Founder</div><div class="ec">Creative Tinsel Pvt. Ltd. · India</div><div class="ed">Bootstrapped eCommerce for upcycled gifts. 1,000 orders/month.</div><ul><li>Built and scaled from scratch; managed a 4-person team.</li><li>Onboarded 50+ artisans across the full supply chain.</li></ul></div></div>
  </section>

  <section>
    <div class="shead rv"><h2>How I work</h2><span class="ix">— / CRAFT</span></div>
    <div class="skills">
      <div class="skill rv"><div class="k">Product</div><div class="v"><span>Product Strategy</span><span>Roadmap Planning</span><span>0-to-1 Development</span><span>Prioritization</span><span>Go-to-Market</span><span>PMF</span></div></div>
      <div class="skill rv"><div class="k">Discovery</div><div class="v"><span>Customer Interviews</span><span>Journey Mapping</span><span>Usability Testing</span><span>Competitive Analysis</span><span>A/B Experimentation</span></div></div>
      <div class="skill rv"><div class="k">Analytics</div><div class="v"><span>KPI Definition</span><span>Funnel Optimization</span><span>Churn Analysis</span><span>SQL</span><span>Data Analysis</span></div></div>
      <div class="skill rv"><div class="k">AI &amp; Build</div><div class="v"><span>LLMs</span><span>Prompt Engineering</span><span>Context Engineering</span><span>Claude Code</span><span>N8N</span><span>Lovable</span></div></div>
    </div>
  </section>

  <section>
    <div class="shead rv"><h2>Beyond shipping</h2><span class="ix">— / GIVE BACK</span></div>
    <div class="grid4">
      <div class="m rv"><div class="mv met" data-to="150" data-suffix="+">0</div><div class="ml">PMs mentored via CareerFoundry</div></div>
      <div class="m rv"><div class="mv met" data-to="50" data-suffix="+">0</div><div class="ml">Articles published on LogRocket</div></div>
      <div class="m rv"><div class="mv met" data-to="50" data-suffix="+">0</div><div class="ml">PM resumes reviewed on Fiverr</div></div>
      <div class="m rv"><div class="mv met" data-to="4">0</div><div class="ml">AI products built and shipped</div></div>
    </div>
  </section>

  <section id="about">
    <div class="shead rv"><h2>Who's behind it</h2><span class="ix">05 / ABOUT</span></div>
    <div class="about">
      <div class="bio rv">
        <p>I'm Aniket, an ex-founder and Senior PM with 10+ years in tech. I've shipped 8+ products from scratch, 4 of them AI-powered, reaching 45M+ users across eCommerce, fintech, and B2B SaaS.</p>
        <p>I'm a hands-on builder. I prototype and ship AI products end-to-end, not just write specs and hand them off. I care about the outcome, not the artifact.</p>
        <p>Based in Berlin with full EU work authorization. Available now.</p>
      </div>
      <aside class="facts rv">
        <div class="qr"><span class="k">Location</span><span class="fv">Berlin, Germany</span></div>
        <div class="qr"><span class="k">Work authorization</span><span class="fv">EU · German PR</span></div>
        <div class="qr"><span class="k">Languages</span><span class="fv">English · German (B1)</span></div>
        <div class="qr"><span class="k">Focus</span><span class="fv">AI products, 0→1</span></div>
        <div class="qr"><span class="k">Status</span><span class="fv" style="color:#5fd08a">Available now</span></div>
      </aside>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="cbig rv">Let's build<br>something <span class="grad">that ships.</span></div>
    <div class="clinks rv">
      <a class="btn solid" href="mailto:writetoaniketparihar@gmail.com">Email me</a>
      <a class="btn ghost" href="https://www.linkedin.com/in/writetoaniketparihar/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
    <div class="cmeta rv">Berlin, Germany · German PR resident · writetoaniketparihar@gmail.com</div>
  </section>

  <footer class="foot">
    <span>ANIKET PARIHAR — 2026</span>
    <span>Berlin 52.52°N</span>
  </footer>
</div>
`;

export default function Home() {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

    requestAnimationFrame(() =>
      document.querySelector(".shell")?.classList.add("go")
    );

    const rvs = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    rvs.forEach((el) => {
      const sibs = Array.from(el.parentElement?.children ?? []).filter((c) =>
        c.classList.contains("rv")
      );
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 60 + "ms";
    });
    if (reduce) {
      rvs.forEach((el) => el.classList.add("in"));
    } else {
      const ro = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              ro.unobserve(e.target);
            }
          }),
        { threshold: 0.14 }
      );
      rvs.forEach((el) => ro.observe(el));
    }

    document.querySelectorAll<HTMLButtonElement>(".more").forEach((btn) => {
      const detail = btn.nextElementSibling as HTMLElement | null;
      btn.addEventListener("click", () => {
        const open = btn.classList.toggle("open");
        detail?.classList.toggle("open", open);
        const pl = btn.querySelector(".pl");
        if (pl) pl.textContent = open ? "−" : "+";
        if (btn.childNodes[0])
          btn.childNodes[0].textContent = open
            ? "Hide the full story "
            : "Read the full story ";
      });
    });

    function countUp(el: HTMLElement) {
      const to = parseFloat(el.dataset.to || "0");
      const dec = +(el.dataset.dec || 0);
      const pre = el.dataset.prefix || "";
      const suf = el.dataset.suffix || "";
      if (reduce) {
        el.textContent = pre + to.toFixed(dec) + suf;
        return;
      }
      const dur = 1200;
      const t0 = performance.now();
      const ease = (x: number) => 1 - Math.pow(1 - x, 3);
      (function f(t: number) {
        const p = Math.min((t - t0) / dur, 1);
        const v = to * ease(p);
        el.textContent = pre + (dec ? v.toFixed(dec) : Math.round(v)) + suf;
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => countUp(e.target as HTMLElement), 300);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.6 }
    );
    document.querySelectorAll<HTMLElement>(".met").forEach((m) => io.observe(m));

    const rail = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".railnav a")
    );
    const secs = rail.map((a) =>
      document.querySelector(a.getAttribute("href") || "")
    );
    const so = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            const i = secs.indexOf(e.target);
            rail.forEach((a, j) => a.classList.toggle("active", j === i));
          }
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secs.forEach((s) => s && so.observe(s));
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: BODY }} />;
}
