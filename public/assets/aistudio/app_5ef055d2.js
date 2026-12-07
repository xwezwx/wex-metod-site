document.documentElement.classList.add("js");

const SITE_CONFIG = {
  version: "1.0.2",
  downloadUrl: "./Wex.Metod.exe",
  telegramUrl: "https://t.me/wex_metod"
};

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const phone = matchMedia("(pointer: coarse)").matches && !/Windows NT/.test(navigator.userAgent);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

let lenisInstance = null;

document.addEventListener("DOMContentLoaded", () => {
  initAuralisShaders();
  initShowcaseTabs();
  scaleAppCanvases();
  initSmoothScroll();
  navState();
  initCompareSliders();

  if (phone) phoneDownload();
  else desktopDownload();

  if (!calm) {
    initScrollProgress();
  }
});

function initAuralisShaders() {
  const canvases = [...document.querySelectorAll("canvas.auralis-canvas")];
  if (!canvases.length) return;

  const vsSrc = `
    attribute vec2 position;
    varying vec2 vUv;
    void main() {
      vUv = position * 0.5 + 0.5;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision highp float;
    varying vec2 vUv;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_grain;
    uniform vec3 u_colors[3];

    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m; m = m*m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = vUv;
      float ratio = u_resolution.x / max(1.0, u_resolution.y);
      vec2 p = uv * vec2(ratio, 1.0);
      float t = u_time * 0.2;
      float n1 = snoise(p * 0.5 + t);
      float n2 = snoise(p * 0.9 - t * 0.5 + n1);
      float light = pow(abs(n2), 2.5) * 0.4;
      vec3 col = vec3(0.035, 0.035, 0.043);
      col += u_colors[0] * smoothstep(0.15, 1.0, n1) * 0.36;
      col += u_colors[1] * light * 0.65;
      col += u_colors[2] * smoothstep(0.35, 1.0, n2) * 0.14;
      float grain = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453 + u_time);
      col += (grain - 0.5) * u_grain * 0.28;
      float dist = length(uv - 0.5);
      col *= smoothstep(1.18, 0.18, dist);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const crimsonVecs = new Float32Array([
    153 / 255, 27 / 255, 27 / 255,
    220 / 255, 38 / 255, 38 / 255,
    42 / 255, 8 / 255, 17 / 255
  ]);

  canvases.forEach(canvas => {
    const host = canvas.parentElement;
    const gl = canvas.getContext("webgl", { antialias: true, powerPreference: "low-power" });
    if (!gl || !host) return;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uGrain = gl.getUniformLocation(prog, "u_grain");
    const uCols = gl.getUniformLocation(prog, "u_colors");
    const speed = 0.18;
    const grain = 0.34;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(host.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(host.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(host);
    } else {
      addEventListener("resize", resize);
    }
    resize();

    const draw = t => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t * 0.001 * speed);
      gl.uniform1f(uGrain, grain);
      gl.uniform3fv(uCols, crimsonVecs);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    if (calm) {
      draw(1200);
    } else {
      const loop = t => {
        draw(t);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  });
}

function initShowcaseTabs() {
  const tabs = [...document.querySelectorAll("[data-showcase-tab]")];
  const panels = [...document.querySelectorAll("[data-showcase-panel]")];
  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.showcaseTab;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach(p => {
        const show = p.dataset.showcasePanel === target;
        p.hidden = !show;
        p.classList.toggle("is-active", show);
      });
      scaleAppCanvases();
    });
  });
}

function scaleAppCanvases() {
  document.querySelectorAll(".app-canvas").forEach(host => {
    const stage = host.querySelector(".app-stage");
    if (!stage) return;
    const apply = () => {
      const w = host.clientWidth;
      if (w > 0) stage.style.transform = `scale(${w / 900})`;
    };
    apply();
    if (!host.dataset.roAttached && "ResizeObserver" in window) {
      host.dataset.roAttached = "1";
      new ResizeObserver(apply).observe(host);
    }
  });
}

function initSmoothScroll() {
  if (!calm && typeof window.Lenis !== "undefined") {
    lenisInstance = new window.Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95
    });
    const raf = time => {
      lenisInstance?.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || href === "#main") return;
    link.addEventListener("click", e => {
      const target = href === "#top" ? 0 : document.querySelector(href);
      if (target === null) return;
      e.preventDefault();
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: href === "#top" ? 0 : -80, duration: 0.9 });
      } else if (typeof target === "number") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function navState() {
  const header = document.getElementById("topbar");
  const links = [...document.querySelectorAll(".nav-link")];
  const burger = document.getElementById("topbar-burger");
  const drawer = document.getElementById("topbar-drawer");
  const targets = links.map(a => document.querySelector(a.getAttribute("href")));

  const sync = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 18);
    if (window.scrollY < 220) {
      links.forEach(a => a.classList.remove("is-active"));
      return;
    }
    const mid = window.innerHeight * 0.42;
    let activeIdx = 0;
    targets.forEach((sec, idx) => {
      if (sec && sec.getBoundingClientRect().top < mid) activeIdx = idx;
    });
    links.forEach((a, idx) => a.classList.toggle("is-active", idx === activeIdx));
  };

  addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();

  burger?.addEventListener("click", () => {
    if (!drawer) return;
    const open = drawer.hidden;
    drawer.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
  });

  drawer?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      drawer.hidden = true;
      burger?.setAttribute("aria-expanded", "false");
    });
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}

function initCompareSliders() {
  document.querySelectorAll("[data-compare]").forEach(el => {
    let down = false;
    let pos = 52;
    const applyPos = pct => {
      pos = clamp(pct, 12, 88);
      el.style.setProperty("--pos", pos.toFixed(1) + "%");
      el.setAttribute("aria-valuenow", String(Math.round(pos)));
    };
    const setPos = x => {
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      applyPos(((x - r.left) / r.width) * 100);
    };
    el.addEventListener("pointerdown", e => {
      down = true;
      el.setPointerCapture(e.pointerId);
      setPos(e.clientX);
    });
    el.addEventListener("pointermove", e => {
      if (down) setPos(e.clientX);
    });
    const endDrag = () => { down = false; };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") applyPos(pos - 4);
      if (e.key === "ArrowRight") applyPos(pos + 4);
    });
  });
}

function desktopDownload() {
  const modal = document.getElementById("dl-modal");
  const closeModal = () => {
    modal?.classList.remove("open");
    lenisInstance?.start();
  };
  modal?.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });
  modal?.querySelector("[data-close-modal]")?.addEventListener("click", closeModal);
  addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });

  document.querySelectorAll("[data-download]").forEach(a => {
    a.addEventListener("click", async e => {
      const href = SITE_CONFIG.downloadUrl;
      if (/^https?:\/\//i.test(href)) return;
      e.preventDefault();
      for (const candidate of [href, "./WEX.METOD.exe"]) {
        try {
          const res = await fetch(candidate, { method: "HEAD" });
          const ct = res.headers.get("content-type") || "";
          if (res.ok && !ct.includes("text/html")) {
            const link = document.createElement("a");
            link.href = candidate;
            link.download = "Wex.Metod.exe";
            document.body.append(link);
            link.click();
            link.remove();
            return;
          }
        } catch {}
      }
      lenisInstance?.stop();
      modal?.classList.add("open");
    });
  });
}

function phoneDownload() {
  const url = location.origin + "/";
  document.querySelectorAll("[data-download]").forEach(a => {
    a.textContent = a.dataset.mobileLabel || "Отправить ссылку на компьютер";
    a.addEventListener("click", async e => {
      e.preventDefault();
      try {
        if (navigator.share) {
          await navigator.share({
            title: "Wex.Metod",
            text: "Скачать Wex.Metod 1.0.2 для Windows",
            url
          });
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
      try {
        await navigator.clipboard.writeText(url);
        toast("Ссылка скопирована. Открой её на компьютере с Windows");
      } catch {
        toast(url);
      }
    });
  });
  document.querySelectorAll("[data-fine]").forEach(p => {
    p.textContent = "Только для Windows 10 и 11 · Открой ссылку на ПК";
  });
}

function toast(text) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    document.body.append(t);
  }
  t.textContent = text;
  t.classList.remove("show");
  void t.offsetWidth;
  t.classList.add("show");
  clearTimeout(t._hide);
  t._hide = setTimeout(() => t.classList.remove("show"), 3200);
}
