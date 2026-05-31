/* ============================================================
   NOVA.dev — interaction & visuals
   ============================================================ */
"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Boot sequence ---------------- */
(function boot() {
  const boot = document.getElementById("boot");
  const log = document.getElementById("boot-log");
  const fill = document.getElementById("boot-fill");
  if (!boot) return;

  const lines = [
    "> inicializando runtime DAVID.dev ...... [OK]",
    "> carregando host .NET 9 .............. . [OK]",
    "> montando interface holográfica ....... [OK]",
    "> ativando simulação de partículas ..... [OK]",
    "> compilando módulos do kernel C# ...... [OK]",
    "> estabelecendo canal de comunicação ... [OK]",
    "> BEM-VINDO, OPERADOR.",
  ];

  if (reducedMotion) {
    log.textContent = lines.join("\n");
    fill.style.width = "100%";
    setTimeout(() => boot.classList.add("done"), 300);
    return;
  }

  let i = 0;
  function next() {
    if (i < lines.length) {
      log.textContent += (i ? "\n" : "") + lines[i];
      fill.style.width = Math.round(((i + 1) / lines.length) * 100) + "%";
      i++;
      setTimeout(next, 230);
    } else {
      setTimeout(() => boot.classList.add("done"), 500);
    }
  }
  next();
})();

/* ---------------- Year ---------------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- Typed title ---------------- */
(function typed() {
  const el = document.getElementById("typed-title");
  if (!el) return;
  const phrases = [
    "Tech Lead / Software Engineer",
    "Especialista .NET & C#",
    "Azure Solutions Architect Expert",
    "Arquiteto de Sistemas Escaláveis",
  ];
  if (reducedMotion) { el.textContent = phrases[0]; return; }

  let p = 0, c = 0, deleting = false;
  function tick() {
    const word = phrases[p];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let delay = deleting ? 45 : 80;
    if (!deleting && c === word.length) { delay = 1900; deleting = true; }
    else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
    setTimeout(tick, delay);
  }
  tick();
})();

/* ---------------- Nav scroll state + active link ---------------- */
(function nav() {
  const nav = document.getElementById("nav");
  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    let current = "";
    const pos = window.scrollY + window.innerHeight * 0.35;
    sections.forEach((s) => { if (s.offsetTop <= pos) current = "#" + s.id; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ---------------- Skills data ---------------- */
(function skills() {
  const data = [
    { name: "C#", lvl: 97 },
    { name: ".NET Core", lvl: 95 },
    { name: "ASP.NET", lvl: 94 },
    { name: "Azure", lvl: 92 },
    { name: "EF Core", lvl: 90 },
    { name: "SQL Server", lvl: 90 },
    { name: "Angular", lvl: 85 },
    { name: "Docker", lvl: 85 },
    { name: "RabbitMQ", lvl: 84 },
    { name: "MongoDB", lvl: 82 },
    { name: "Kubernetes", lvl: 80 },
    { name: "AWS", lvl: 78 },
  ];
  const wrap = document.getElementById("orbs");
  data.forEach((s) => {
    const el = document.createElement("div");
    el.className = "orb";
    el.style.setProperty("--lvl", s.lvl + "%");
    el.innerHTML = `
      <div class="orb-inner">
        <span class="orb-name">${s.name}</span>
        <span class="orb-lvl">${s.lvl}%</span>
        <div class="orb-bar"><i></i></div>
      </div>`;
    wrap.appendChild(el);
  });
})();

/* ---------------- Projects data ---------------- */
(function projects() {
  const data = [
    {
      tag: "Logística · Ambev Tech",
      title: "Sparta",
      desc: "Plataforma com front-end para simulação de rotas, organização de entregas e geração de lucro.",
      extra: "Sistema de alta performance em .NET Core liderando squad de 6+ devs, com pipelines CI/CD que reduziram o tempo de deploy em 50%.",
      stack: [".NET Core", "C#", "MongoDB", "SQL Server"],
    },
    {
      tag: "Tempo Real · Ambev Tech",
      title: "Order AS",
      desc: "Gerenciador de status de entregas em tempo real para o usuário final.",
      extra: "APIs e front-end integrados ao ecossistema de entregas, com foco em escalabilidade e rastreabilidade ponta a ponta.",
      stack: [".NET Core", "C#", "MongoDB", "SQL Server"],
    },
    {
      tag: "Financeiro · Ambev Tech",
      title: "Hub de Faturamento",
      desc: "Hub centralizado para controle e consolidação do faturamento.",
      extra: "Arquitetura orientada a serviços em .NET Core, unindo dados de SQL Server e MongoDB em um único ponto de controle.",
      stack: [".NET Core", "C#", "MongoDB", "SQL Server"],
    },
    {
      tag: "Integração · Grupo ZAP",
      title: "Integração de ERP / APIs",
      desc: "APIs e aplicações para integração do ERP no portal ZAP Imóveis.",
      extra: "Construído com DDD, SOLID e CQRS, unindo Web Forms legados e SPAs modernas com Entity Framework e injeção de dependência.",
      stack: ["DDD", "CQRS", "ASP.NET", "Entity Framework"],
    },
    {
      tag: "Mobile · Grupo ZAP",
      title: "App VivaReal Android",
      desc: "Desenvolvimento e manutenção do aplicativo Android do Viva Real.",
      extra: "App nativo em Java com Material Design, consumo de APIs via Retrofit, imagens com Picasso e telemetria via Firebase e Amplitude.",
      stack: ["Java", "Android", "Retrofit", "Firebase"],
    },
    {
      tag: "ERP · Millenium",
      title: "Millenium Formaturas ERP",
      desc: "ERP completo para centralizar e agilizar todos os processos da empresa.",
      extra: "Arquitetura robusta com DDD, SOLID e IoC: ASP.NET MVC, Entity Framework, Dapper, AutoMapper, ASP.NET Identity e Crystal Reports.",
      stack: ["DDD", "ASP.NET MVC", "EF / Dapper", "SQL Server"],
    },
  ];
  const grid = document.getElementById("projects-grid");
  data.forEach((p) => {
    const el = document.createElement("article");
    el.className = "project";
    el.innerHTML = `
      <div class="project-glow"></div>
      <span class="project-tag">${p.tag}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="project-extra">
        <p>${p.extra}</p>
        <div class="project-stack">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
      </div>
      <a class="project-link" href="#contact">View mission</a>`;
    el.addEventListener("mouseenter", (e) => burst(e.clientX, e.clientY));
    grid.appendChild(el);
  });
})();

/* ---------------- Experiência (timeline) ---------------- */
(function experience() {
  const data = [
    {
      period: "12/2025 — Atual",
      role: "Senior Software Engineer",
      company: "UY3",
      points: [
        "Desenvolvimento de soluções para o ecossistema financeiro e de crédito.",
        "Arquitetura de sistemas escaláveis em .NET com foco em performance.",
        "Decisões técnicas críticas e análise de riscos.",
      ],
    },
    {
      period: "03/2024 — 12/2025",
      role: "Senior Software Engineer",
      company: "AMCom",
      points: [
        "Liderança técnica e coordenação de squad multidisciplinar.",
        "Decisões críticas de arquitetura e análise de riscos.",
        "Soluções escaláveis para o ecossistema financeiro.",
      ],
    },
    {
      period: "04/2024 — 08/2024",
      role: "Senior Software Engineer",
      company: "BTG Pactual · Projeto",
      points: [
        "Liderança técnica em squad multidisciplinar.",
        "Arquitetura e análise de riscos para o setor financeiro.",
        "Soluções escaláveis para um dos maiores bancos de investimento da AL.",
      ],
    },
    {
      period: "09/2021 — 01/2024",
      role: "Tech Lead / Software Engineer",
      company: "Ambev Tech",
      points: [
        "Liderança de equipe de 6+ devs em metodologias ágeis.",
        "Sistemas em .NET Core com foco em alta performance e escalabilidade.",
        "Pipelines CI/CD que reduziram o tempo de deploy em 50%.",
        "Desenvolvimento do Sparta e do Order AS (rotas e gestão de entregas).",
      ],
    },
    {
      period: "12/2018 — 10/2021",
      role: "Software Engineer",
      company: "ClearSale",
      points: [
        "Análise, desenvolvimento e integrações dos sistemas da empresa.",
        "Atuação como PO de um squad em parte do ciclo.",
        "Migração de sistemas para a nuvem.",
      ],
    },
    {
      period: "06/2017 — 12/2018",
      role: "Software Engineer",
      company: "Grupo ZAP (Zap + Viva Real)",
      points: [
        "Desenvolvimento do ERP corporativo e integrações de APIs.",
        "Atuação na área de apps mobile da empresa.",
        "Desenvolvimento do aplicativo Android do Viva Real.",
      ],
    },
    {
      period: "2014 — 2017",
      role: "Analista / Desenvolvedor de Sistemas",
      company: "Millenium · Editora Inovação · SPPREV · Artefacto",
      points: [
        "Início de carreira em ASP.NET MVC e Web Forms com C# e SQL Server.",
        "Modelagem de bancos de dados e planejamento de fluxos de sistemas.",
        "ERPs, sistemas web e migração de sistemas legados para a web.",
      ],
    },
  ];
  const wrap = document.getElementById("timeline");
  if (!wrap) return;
  data.forEach((e) => {
    const el = document.createElement("div");
    el.className = "tl-item reveal";
    el.innerHTML = `
      <div class="tl-node"></div>
      <div class="holo-panel tl-card">
        <span class="tl-period">${e.period}</span>
        <h3 class="tl-role">${e.role}</h3>
        <span class="tl-company">${e.company}</span>
        <ul class="tl-points">${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>`;
    wrap.appendChild(el);
  });
})();

/* ---------------- Reveal on scroll ---------------- */
(function reveal() {
  const targets = document.querySelectorAll(".reveal, .orb, .project");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((t) => t.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, idx) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add("in"), (idx % 6) * 70);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  targets.forEach((t) => io.observe(t));
})();

/* ---------------- Contact form ---------------- */
(function form() {
  const f = document.getElementById("contact-form");
  if (!f) return;
  const ACCESS_KEY = "93d83a8d-b38f-48cd-87ef-935aed0ae00d";
  const status = document.getElementById("form-status");
  const label = document.getElementById("submit-label");
  let sending = false;

  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    const name = f.name.value.trim();
    const email = f.email.value.trim();
    const message = f.message.value.trim();
    status.classList.remove("error");
    if (!name || !email || !message) {
      status.textContent = "⚠ Todos os campos são obrigatórios para transmitir.";
      status.classList.add("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "⚠ Formato de canal de comunicação inválido.";
      status.classList.add("error");
      return;
    }

    sending = true;
    label.textContent = "Transmitindo...";
    status.textContent = "";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "Contato via portfólio — " + name,
          from_name: name,
          name: name,
          email: email,
          message: message,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        status.textContent = "✓ Sinal recebido. Resposta a caminho, " + name.split(" ")[0] + ".";
        f.reset();
      } else {
        throw new Error(data.message || "Falha na transmissão.");
      }
    } catch (err) {
      status.classList.add("error");
      status.textContent = "⚠ Falha ao transmitir. Tente novamente ou use davidgomesdosantos@gmail.com.";
    } finally {
      sending = false;
      label.textContent = "Transmitir Mensagem";
    }
  });
})();

/* ---------------- Matrix rain ---------------- */
(function matrix() {
  const canvas = document.getElementById("matrix-rain");
  const ctx = canvas.getContext("2d");
  const glyphs = "01{}();=>/<>аbcΣΔλ私のコードネオ$#&*+-アイウエ.NETC#async".split("");
  let cols, drops, fontSize = 16, w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    cols = Math.floor(w / fontSize);
    drops = Array(cols).fill(0).map(() => Math.random() * -h);
  }
  resize();
  window.addEventListener("resize", resize);

  function draw() {
    ctx.fillStyle = "rgba(4,6,15,0.08)";
    ctx.fillRect(0, 0, w, h);
    ctx.font = fontSize + "px 'JetBrains Mono', monospace";
    for (let i = 0; i < cols; i++) {
      const text = glyphs[Math.floor(Math.random() * glyphs.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      const lead = Math.random() > 0.975;
      ctx.fillStyle = lead ? "#bff7ff" : "rgba(42,246,255,0.55)";
      ctx.fillText(text, x, y);
      if (y > h && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.5;
    }
    requestAnimationFrame(draw);
  }
  if (!reducedMotion) draw();
})();

/* ---------------- Particle burst (project hover) ---------------- */
let burst = function () {};
(function particleBurst() {
  if (reducedMotion) return;
  const layer = document.createElement("canvas");
  layer.style.cssText = "position:fixed;inset:0;z-index:30;pointer-events:none;";
  document.body.appendChild(layer);
  const ctx = layer.getContext("2d");
  let parts = [];

  function resize() { layer.width = window.innerWidth; layer.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  burst = function (x, y) {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 5;
      parts.push({
        x, y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 1,
        hue: Math.random() > 0.5 ? "54,227,255" : "138,107,255",
        size: 1 + Math.random() * 2.5,
      });
    }
  };

  function loop() {
    ctx.clearRect(0, 0, layer.width, layer.height);
    parts = parts.filter((p) => p.life > 0);
    parts.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= 0.022;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${p.life})`;
      ctx.shadowBlur = 12; ctx.shadowColor = `rgba(${p.hue},1)`;
      ctx.fill();
    });
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ---------------- Three.js reactive particle field ---------------- */
(function threeField() {
  if (reducedMotion || typeof THREE === "undefined") return;
  const canvas = document.getElementById("particle-field");

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04060f, 0.055);
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 18;

  // particle cloud
  const COUNT = 1200;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(COUNT * 3);
  const base = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const palette = [
    new THREE.Color(0x2af6ff),
    new THREE.Color(0x3d7bff),
    new THREE.Color(0x8a6bff),
    new THREE.Color(0xc46bff),
  ];
  for (let i = 0; i < COUNT; i++) {
    const x = (Math.random() - 0.5) * 60;
    const y = (Math.random() - 0.5) * 40;
    const z = (Math.random() - 0.5) * 40;
    pos[i * 3] = base[i * 3] = x;
    pos[i * 3 + 1] = base[i * 3 + 1] = y;
    pos[i * 3 + 2] = base[i * 3 + 2] = z;
    const col = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  // soft circular sprite
  const sprite = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.3, "rgba(255,255,255,0.8)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();

  const mat = new THREE.PointsMaterial({
    size: 0.45, map: sprite, vertexColors: true, transparent: true,
    depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9,
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  // mouse
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("mousemove", (e) => {
    mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  window.addEventListener("touchmove", (e) => {
    if (!e.touches[0]) return;
    mouse.tx = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
    mouse.ty = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  const clock = new THREE.Clock();
  const arr = geo.attributes.position.array;

  function animate() {
    const t = clock.getElapsedTime();
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    // gentle drift + mouse repulsion
    const mx = mouse.x * 18, my = -mouse.y * 12;
    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3;
      let x = base[ix] + Math.sin(t * 0.4 + i) * 0.6;
      let y = base[ix + 1] + Math.cos(t * 0.3 + i * 0.5) * 0.6;
      const z = base[ix + 2];
      const dx = x - mx, dy = y - my;
      const dist = dx * dx + dy * dy;
      if (dist < 60) {
        const f = (60 - dist) / 60;
        x += dx * f * 0.25;
        y += dy * f * 0.25;
      }
      arr[ix] = x; arr[ix + 1] = y; arr[ix + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;

    points.rotation.y = t * 0.03 + mouse.x * 0.25;
    points.rotation.x = mouse.y * 0.18;
    camera.position.x += (mouse.x * 3 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
