/* Renders the page from window.PROFILE. DOM is built with textContent only (no innerHTML). */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const P = window.PROFILE;
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Create an element: h("a", {href, class}, "text" | [children]) */
  function h(tag, attrs, children) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
    [].concat(children == null ? [] : children).forEach((c) =>
      el.append(c instanceof Node ? c : document.createTextNode(String(c))));
    return el;
  }
  const safeUrl = (u) => (/^(https?:|mailto:|assets\/)/.test(u) ? u : "#");
  const isReal = (v) => Boolean(v) && !/TODO/i.test(v);
  const button = (label, href, primary) =>
    h("a", { class: "btn" + (primary ? " primary" : ""), href: safeUrl(href), rel: "noopener" }, label);
  /** Buttons for [label, href, primary] triples, skipping links that are still TODO or empty. */
  const buttons = (items) => items.filter(([, href]) => isReal(href.replace(/^mailto:/, ""))).map((a) => button(...a));

  function renderHero() {
    $("name").textContent = P.name;
    $("tagline").textContent = P.tagline;
    const avail = $("availability");
    avail.textContent = P.availability;
    avail.hidden = !P.availability;
    $("brand").append(P.initials.slice(0, -1), h("b", {}, P.initials.slice(-1)));
    document.title = P.name + " | " + P.roles[0];
    const cta = $("cta");
    cta.append(...buttons([
      ["Contact me", "mailto:" + P.links.email, true],
      ["LinkedIn", P.links.linkedin],
      ["GitHub", P.links.github],
      ["Resume", P.links.resume],
    ]));
    $("stats").append(...P.stats.map((s) => {
      const num = h("strong", { "data-to": s.value, "data-suffix": s.suffix }, "0" + s.suffix);
      return h("div", { class: "stat" }, [num, h("span", {}, s.label)]);
    }));
  }

  function renderSections() {
    $("aboutText").append(...P.about.map((t) => h("p", {}, t)));
    $("skillGrid").append(...P.skills.map((g) => h("article", { class: "card" }, [
      h("div", { class: "meta" }, g.group),
      h("div", { class: "chips" }, g.items.map((i) => h("span", { class: "chip" }, i))),
    ])));
    $("timeline").append(...P.experience.map((e) => h("li", {}, [
      h("div", { class: "when" }, e.period),
      h("h3", {}, e.role + " · " + e.org),
      h("ul", {}, e.points.map((p) => h("li", {}, p))),
    ])));
    $("certList").append(...P.certifications.map((c) => h("span", { class: "chip" }, c)));
    $("contactLinks").append(...buttons([
      [P.links.email, "mailto:" + P.links.email, true],
      ["LinkedIn", P.links.linkedin],
      ["GitHub", P.links.github],
      ["Trailblazer", P.links.trailblazer],
    ]));
    if (P.posts.items.length) {
      $("writing").hidden = false;
      $("postsHeading").textContent = P.posts.heading;
      $("postList").append(...P.posts.items.map((p) => h("li", {}, h("a", { href: safeUrl(p.url), rel: "noopener" }, p.title))));
    }
    $("year").textContent = "© " + new Date().getFullYear() + " " + P.name;
  }

  function projectCard(p) {
    const body = [
      h("div", { class: "meta" }, p.client), h("h3", {}, p.title), h("p", {}, p.summary),
      h("div", { class: "impact" }, p.impact),
      h("div", { class: "chips" }, p.tags.map((t) => h("span", { class: "chip" }, t))),
    ];
    return p.link ? h("a", { class: "card", href: safeUrl(p.link), rel: "noopener" }, body) : h("article", { class: "card" }, body);
  }

  function renderProjects() {
    const tags = ["All", ...new Set(P.projects.flatMap((p) => p.tags))];
    const grid = $("projectGrid");
    const show = (tag) => {
      grid.replaceChildren(...P.projects.filter((p) => tag === "All" || p.tags.includes(tag)).map(projectCard));
      [...$("filters").children].forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tag === tag)));
    };
    $("filters").append(...tags.map((t) => {
      const b = h("button", { role: "tab", "data-tag": t }, t);
      b.addEventListener("click", () => show(t));
      return b;
    }));
    show("All");
  }

  function typeRoles() {
    const el = $("typed");
    if (reduceMotion) { el.textContent = P.roles[0]; return; }
    let r = 0, c = 0, del = false;
    (function tick() {
      const word = P.roles[r];
      c += del ? -1 : 1;
      el.textContent = word.slice(0, c);
      let wait = del ? 40 : 85;
      if (!del && c === word.length) { del = true; wait = 1500; }
      else if (del && c === 0) { del = false; r = (r + 1) % P.roles.length; wait = 350; }
      setTimeout(tick, wait);
    })();
  }

  function countUp(el) {
    const to = Number(el.dataset.to), suffix = el.dataset.suffix;
    if (reduceMotion) { el.textContent = to + suffix; return; }
    const t0 = performance.now(), dur = 1400;
    (function step(now) {
      const k = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suffix;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  function observe() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll("[data-to]").forEach(countUp);
      io.unobserve(e.target);
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal, .stats").forEach((n) => io.observe(n));
    const links = [...document.querySelectorAll(".nav nav a")];
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
  }

  function interactions() {
    const bar = $("progress");
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
        ticking = false;
      });
    }, { passive: true });
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
    const root = document.documentElement;
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
    $("theme").addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", root.dataset.theme);
    });
  }

  renderHero(); renderSections(); renderProjects(); typeRoles(); observe(); interactions();
})();
