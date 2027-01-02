(() => {
  const THEME_KEY = "mauro-blog-theme";
  const RSS_URL = "https://maufq.github.io/blog/feed.xml";
  const GITHUB_URL = "https://github.com/maufq";
  const root = document.documentElement;
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const blogRoot =
    document.querySelector('meta[name="blog-root"]')?.getAttribute("content") || "./";

  const ARTICLES = [
    {
      title: "Silph Co. 0.15: de una oficina 3D a un estudio multiagente",
      description:
        "Qué valor aporta frente a un chat convencional, ejecución real con Gemini 3.5 Flash Lite, diffs verificados y publicación selectiva.",
      date: "02 ENE 2027",
      readTime: "10 MIN",
      tags: ["proyectos", "ingenieria", "sliph", "silph", "gemini", "flash", "estudio", "0.15", "agentes", "threejs", "ia"],
      tagLabel: "Proyecto",
      path: "posts/silph-co.html",
    },
    {
      title: "El código, visto como un grafo",
      description:
        "Code Crawler: herramienta local para ver qué llama a qué, qué se rompe si cambias algo y dónde hay riesgos.",
      date: "10 OCT 2026",
      readTime: "5 MIN",
      tags: ["proyectos", "ingenieria"],
      tagLabel: "Proyecto",
      path: "posts/code-crawler.html",
    },
    {
      title: "Bienvenido a mi nuevo blog",
      description:
        "El propósito de este espacio y las ideas que quiero explorar aquí.",
      date: "11 AGO 2026",
      readTime: "1 MIN",
      tags: ["escritura"],
      tagLabel: "Escritura",
      path: "posts/bienvenido.html",
    },
    {
      title: "Construir software que se entienda",
      description:
        "La claridad como punto de partida de cualquier proyecto técnico.",
      date: "08 AGO 2026",
      readTime: "1 MIN",
      tags: ["ingenieria"],
      tagLabel: "Ingeniería",
      path: "posts/construir-software.html",
    },
    {
      title: "Documentar para pensar mejor",
      description:
        "Escribir no solo conserva decisiones: ayuda a tomar las siguientes.",
      date: "03 AGO 2026",
      readTime: "1 MIN",
      tags: ["escritura", "ingenieria"],
      tagLabel: "Escritura",
      path: "posts/documentar-para-pensar.html",
    },
    {
      title: "Menos herramientas, más foco",
      description:
        "Elegir una herramienta sencilla también es una decisión de diseño.",
      date: "29 JUL 2026",
      readTime: "1 MIN",
      tags: ["foco"],
      tagLabel: "Foco",
      path: "posts/menos-herramientas.html",
    },
  ];

  function normalizeText(value) {
    return (value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function slugify(value) {
    return normalizeText(value)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function resolveUrl(relativePath) {
    if (blogRoot.endsWith("/")) {
      return `${blogRoot}${relativePath}`;
    }
    return `${blogRoot}/${relativePath}`;
  }

  // Toast de aviso reutilizable
  let toastTimer = null;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
        return;
      }
    } catch {
      // Fallback manual abajo
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch {
      showToast("No se pudo copiar al portapapeles");
    }
    helper.remove();
  }

  // Tema claro / oscuro
  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  }

  function applyTheme(theme, persist = false) {
    const resolved = theme === "dark" ? "dark" : "light";
    root.dataset.theme = resolved;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "dark" ? "#130c19" : "#2c001e");
    }

    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      const isDark = resolved === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute(
        "aria-label",
        isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
      toggle.setAttribute(
        "title",
        isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, resolved);
      } catch {
        // Ignorar si localStorage no está disponible
      }
    }
  }

  function toggleTheme() {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
    showToast(next === "dark" ? "Modo oscuro activado" : "Modo claro activado");
  }

  const initialTheme = getSavedTheme() || (mediaDark.matches ? "dark" : "light");
  applyTheme(initialTheme, false);

  const toggleBtn = document.querySelector(".theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleTheme);
  }

  mediaDark.addEventListener("change", (event) => {
    if (!getSavedTheme()) {
      applyTheme(event.matches ? "dark" : "light", false);
    }
  });

  // Ajustar etiqueta del atajo según plataforma (Ctrl+K en Linux/Windows, ⌘K en Mac)
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || "");
  if (!isMac) {
    document.querySelectorAll(".search-trigger kbd, .secondary-link kbd").forEach((el) => {
      if (el.textContent.trim() === "⌘K") {
        el.textContent = "Ctrl K";
      }
    });
  }

  // Botones de copiar enlace / RSS
  document.querySelectorAll("[data-copy-url]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(window.location.href, "Enlace copiado al portapapeles");
    });
  });

  document.querySelectorAll("[data-copy-rss]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(RSS_URL, "URL del feed RSS copiada");
    });
  });

  // Efecto spotlight sutil en la tarjeta Hero "Ahora"
  const heroPanel = document.querySelector(".hero-panel");
  if (heroPanel && !reducedMotion) {
    heroPanel.addEventListener("pointermove", (event) => {
      const rect = heroPanel.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      heroPanel.style.setProperty("--mx", `${x.toFixed(1)}%`);
      heroPanel.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  }

  // Animaciones reveal progresivas (sin dejar contenido oculto tras saltos de ancla)
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  let revealAboveViewport = null;

  if (!reducedMotion && "IntersectionObserver" in window && revealElements.length > 0) {
    root.classList.add("js-reveal");

    revealAboveViewport = () => {
      const cutoff = window.innerHeight * 0.98;
      revealElements.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) {
          el.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    revealElements.forEach((el) => observer.observe(el));
    revealAboveViewport();
    window.addEventListener("hashchange", () => {
      requestAnimationFrame(revealAboveViewport);
    });
  }

  // Filtros temáticos en portada
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const postCards = Array.from(document.querySelectorAll(".post-card[data-tags]"));
  const sectionCount = document.querySelector(".section-count");

  if (filterButtons.length > 0 && postCards.length > 0) {
    const applyFilter = (filterValue) => {
      let visibleCount = 0;
      postCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(/\s+/).filter(Boolean);
        const match = filterValue === "all" || tags.includes(filterValue);
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
          visibleCount += 1;
        }
      });

      filterButtons.forEach((btn) => {
        const active = btn.dataset.filter === filterValue;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (sectionCount) {
        const padded = String(visibleCount).padStart(2, "0");
        sectionCount.textContent = `${padded} ${visibleCount === 1 ? "NOTA" : "NOTAS"}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.dataset.filter || "all");
      });
    });
  }

  // Cabecera con sombra al hacer scroll + botón volver arriba + barra de progreso
  const siteHeader = document.querySelector(".site-header");
  const siteFooter = document.querySelector(".site-footer");
  const article = document.querySelector("main.article");
  let progressBar = null;
  let updateActiveToc = null;

  if (article) {
    progressBar = document.createElement("div");
    progressBar.className = "reading-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.prepend(progressBar);
  }

  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.className = "back-to-top";
  backToTop.setAttribute("aria-label", "Volver arriba");
  backToTop.setAttribute("title", "Volver arriba");
  backToTop.textContent = "↑";
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });
  document.body.appendChild(backToTop);

  let scrollTicking = false;
  const onScrollUpdate = () => {
    scrollTicking = false;
    const scrollTop = window.scrollY;

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
    }

    backToTop.classList.toggle("is-visible", scrollTop > 460);

    if (siteFooter) {
      const footerRect = siteFooter.getBoundingClientRect();
      const overlap = Math.max(0, window.innerHeight - footerRect.top);
      const baseOffset = window.innerWidth <= 560 ? 16 : 24;
      backToTop.style.bottom = `${baseOffset + overlap}px`;
    }

    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    }

    if (revealAboveViewport) {
      revealAboveViewport();
    }

    if (updateActiveToc) {
      updateActiveToc();
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(onScrollUpdate);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", onScrollUpdate, { passive: true });
  onScrollUpdate();

  // Artículos: anclas en títulos + índice lateral fijo (TOC)
  if (article) {
    const body = article.querySelector(".article-body");
    if (body) {
      const allHeadings = Array.from(body.querySelectorAll("h2, h3"));
      const usedSlugs = new Set();

      allHeadings.forEach((heading) => {
        if (!heading.id) {
          let base = slugify(heading.textContent) || "seccion";
          let candidate = base;
          let idx = 2;
          while (usedSlugs.has(candidate)) {
            candidate = `${base}-${idx}`;
            idx += 1;
          }
          usedSlugs.add(candidate);
          heading.id = candidate;
        }

        const anchor = document.createElement("a");
        anchor.className = "heading-anchor";
        anchor.href = `#${heading.id}`;
        anchor.setAttribute("aria-label", `Copiar enlace a ${heading.textContent}`);
        anchor.textContent = "#";
        anchor.addEventListener("click", (event) => {
          event.preventDefault();
          const deepUrl = `${window.location.origin}${window.location.pathname}#${heading.id}`;
          window.history.replaceState(null, "", `#${heading.id}`);
          copyText(deepUrl, "Enlace a la sección copiado");
        });
        heading.appendChild(anchor);
      });

      const h2Headings = Array.from(body.querySelectorAll("h2"));
      if (h2Headings.length >= 2) {
        article.classList.add("has-toc");
        const layout = document.createElement("div");
        layout.className = "article-layout";
        body.parentNode.insertBefore(layout, body);
        layout.appendChild(body);

        const toc = document.createElement("aside");
        toc.className = "article-toc";
        toc.setAttribute("aria-label", "Índice del artículo");

        const tocTitle = document.createElement("p");
        tocTitle.className = "article-toc-title";
        tocTitle.textContent = "EN ESTE ARTÍCULO";
        toc.appendChild(tocTitle);

        const list = document.createElement("ul");
        const tocLinks = new Map();

        h2Headings.forEach((h2) => {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.href = `#${h2.id}`;
          link.textContent = h2.firstChild ? h2.firstChild.textContent.trim() : h2.textContent.replace(/#$/, "").trim();
          item.appendChild(link);
          list.appendChild(item);
          tocLinks.set(h2.id, link);
        });

        toc.appendChild(list);
        layout.appendChild(toc);

        const setActiveToc = (id) => {
          tocLinks.forEach((link, key) => {
            link.classList.toggle("is-active", key === id);
          });
        };

        updateActiveToc = () => {
          const atBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
          if (atBottom) {
            setActiveToc(h2Headings[h2Headings.length - 1].id);
            return;
          }
          let activeId = h2Headings[0].id;
          for (const h2 of h2Headings) {
            if (h2.getBoundingClientRect().top <= 135) {
              activeId = h2.id;
            } else {
              break;
            }
          }
          setActiveToc(activeId);
        };

        updateActiveToc();
      }
    }
  }

  // Lightbox con navegación de galería para figuras de artículos
  const figureImages = Array.from(document.querySelectorAll(".article-figure img"));
  if (figureImages.length > 0) {
    figureImages.forEach((img) => {
      if (!img.parentElement.classList.contains("figure-frame")) {
        const frame = document.createElement("div");
        frame.className = "figure-frame";
        img.parentNode.insertBefore(frame, img);
        frame.appendChild(img);

        const hint = document.createElement("span");
        hint.className = "figure-zoom-hint";
        hint.setAttribute("aria-hidden", "true");
        hint.textContent = "Ampliar ⤢";
        frame.appendChild(hint);
      }
    });

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Imagen ampliada");
    lightbox.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Cerrar imagen">&times;</button>
      <button type="button" class="lightbox-nav lightbox-prev" aria-label="Imagen anterior">&#8249;</button>
      <div class="lightbox-stage">
        <img src="" alt="" />
      </div>
      <button type="button" class="lightbox-nav lightbox-next" aria-label="Imagen siguiente">&#8250;</button>
      <div class="lightbox-meta">
        <span class="lightbox-counter"></span>
        <p class="lightbox-caption"></p>
      </div>
    `;
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector("img");
    const lbCaption = lightbox.querySelector(".lightbox-caption");
    const lbCounter = lightbox.querySelector(".lightbox-counter");
    const lbClose = lightbox.querySelector(".lightbox-close");
    const lbPrev = lightbox.querySelector(".lightbox-prev");
    const lbNext = lightbox.querySelector(".lightbox-next");

    let currentIndex = 0;
    let lastTrigger = null;

    const renderLightboxIndex = (index) => {
      currentIndex = (index + figureImages.length) % figureImages.length;
      const img = figureImages[currentIndex];
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      const caption = img.closest("figure")?.querySelector("figcaption");
      lbCaption.textContent = caption ? caption.textContent.trim() : img.alt || "";

      const hasMultiple = figureImages.length > 1;
      lbPrev.hidden = !hasMultiple;
      lbNext.hidden = !hasMultiple;
      lbCounter.hidden = !hasMultiple;
      if (hasMultiple) {
        lbCounter.textContent = `${currentIndex + 1} / ${figureImages.length}`;
      }
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    };

    const openLightbox = (index, trigger) => {
      lastTrigger = trigger;
      renderLightboxIndex(index);
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    };

    figureImages.forEach((img, index) => {
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", `Ampliar imagen: ${img.alt || "captura"}`);
      img.addEventListener("click", () => openLightbox(index, img));
      img.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(index, img);
        }
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => renderLightboxIndex(currentIndex - 1));
    lbNext.addEventListener("click", () => renderLightboxIndex(currentIndex + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft" && figureImages.length > 1) {
        renderLightboxIndex(currentIndex - 1);
      } else if (event.key === "ArrowRight" && figureImages.length > 1) {
        renderLightboxIndex(currentIndex + 1);
      }
    });
  }

  // Paleta de comandos global (Cmd+K / Ctrl+K / /)
  const cmdOverlay = document.createElement("div");
  cmdOverlay.className = "cmd-overlay";
  cmdOverlay.setAttribute("role", "dialog");
  cmdOverlay.setAttribute("aria-modal", "true");
  cmdOverlay.setAttribute("aria-label", "Buscador y comandos rápidos");
  cmdOverlay.innerHTML = `
    <div class="cmd-dialog">
      <div class="cmd-header">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input type="search" class="cmd-input" placeholder="Buscar artículos, temas o acciones..." autocomplete="off" spellcheck="false" />
        <span class="cmd-kbd">ESC</span>
      </div>
      <div class="cmd-results" role="listbox"></div>
      <div class="cmd-footer">
        <div class="cmd-hints">
          <span>↑↓ navegar</span>
          <span>↵ abrir</span>
          <span>esc cerrar</span>
        </div>
        <span>maufq/blog</span>
      </div>
    </div>
  `;
  document.body.appendChild(cmdOverlay);

  const cmdInput = cmdOverlay.querySelector(".cmd-input");
  const cmdResults = cmdOverlay.querySelector(".cmd-results");
  let cmdActiveIndex = 0;
  let cmdLastFocus = null;
  let currentEntries = [];

  function buildActions() {
    const isDark = root.dataset.theme === "dark";
    return [
      {
        group: "ACCIONES",
        title: isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
        sub: "Alternar la paleta visual del blog",
        meta: "TEMA",
        keywords: "tema oscuro claro dark light modo apariencia",
        run: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        group: "ACCIONES",
        title: "Copiar enlace de esta página",
        sub: window.location.href,
        meta: "COPIAR",
        keywords: "copiar enlace url compartir link",
        run: () => {
          copyText(window.location.href, "Enlace copiado al portapapeles");
          closePalette();
        },
      },
      {
        group: "ACCIONES",
        title: "Copiar URL del feed RSS",
        sub: RSS_URL,
        meta: "RSS",
        keywords: "rss feed suscribir xml atom",
        run: () => {
          copyText(RSS_URL, "URL del feed RSS copiada");
          closePalette();
        },
      },
      {
        group: "ACCIONES",
        title: "Ir al perfil de GitHub",
        sub: "github.com/maufq",
        meta: "GITHUB ↗",
        keywords: "github perfil codigo repositorios maufq contacto",
        run: () => {
          window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        group: "ACCIONES",
        title: "Volver a la portada",
        sub: "Mauro · Notas y proyectos",
        meta: "INICIO",
        keywords: "inicio home portada articulos",
        run: () => {
          window.location.href = resolveUrl("");
        },
      },
    ];
  }

  function renderPalette(query) {
    const normalized = normalizeText(query).trim();
    const articleEntries = ARTICLES.map((item) => ({
      group: "ARTÍCULOS",
      title: item.title,
      sub: item.description,
      meta: `${item.tagLabel.toUpperCase()} · ${item.readTime}`,
      keywords: `${item.title} ${item.description} ${item.tags.join(" ")} ${item.tagLabel} ${item.date}`,
      run: () => {
        window.location.href = resolveUrl(item.path);
      },
    }));

    const allEntries = [...articleEntries, ...buildActions()];
    currentEntries = normalized
      ? allEntries.filter((entry) => normalizeText(entry.keywords).includes(normalized))
      : allEntries;

    cmdActiveIndex = 0;
    cmdResults.innerHTML = "";

    if (currentEntries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cmd-empty";
      empty.textContent = `Sin resultados para «${query.trim()}»`;
      cmdResults.appendChild(empty);
      return;
    }

    let lastGroup = "";
    currentEntries.forEach((entry, index) => {
      if (entry.group !== lastGroup) {
        lastGroup = entry.group;
        const label = document.createElement("div");
        label.className = "cmd-group-label";
        label.textContent = entry.group;
        cmdResults.appendChild(label);
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = `cmd-item${index === 0 ? " is-active" : ""}`;
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", String(index === 0));
      button.dataset.index = String(index);
      button.innerHTML = `
        <span class="cmd-item-main">
          <span class="cmd-item-title"></span>
          <span class="cmd-item-sub"></span>
        </span>
        <span class="cmd-item-meta"></span>
      `;
      button.querySelector(".cmd-item-title").textContent = entry.title;
      button.querySelector(".cmd-item-sub").textContent = entry.sub;
      button.querySelector(".cmd-item-meta").textContent = entry.meta;

      button.addEventListener("mouseenter", () => setActivePaletteItem(index));
      button.addEventListener("click", () => entry.run());
      cmdResults.appendChild(button);
    });
  }

  function setActivePaletteItem(index) {
    if (currentEntries.length === 0) return;
    cmdActiveIndex = (index + currentEntries.length) % currentEntries.length;
    const buttons = cmdResults.querySelectorAll(".cmd-item");
    buttons.forEach((btn, idx) => {
      const active = idx === cmdActiveIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        btn.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function openPalette() {
    cmdLastFocus = document.activeElement;
    cmdInput.value = "";
    renderPalette("");
    cmdOverlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => cmdInput.focus());
  }

  function closePalette() {
    if (!cmdOverlay.classList.contains("is-open")) return;
    cmdOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
    if (cmdLastFocus && typeof cmdLastFocus.focus === "function") {
      cmdLastFocus.focus();
    }
  }

  document.querySelectorAll("[data-open-palette]").forEach((trigger) => {
    trigger.addEventListener("click", openPalette);
  });

  cmdInput.addEventListener("input", () => {
    renderPalette(cmdInput.value);
  });

  cmdOverlay.addEventListener("click", (event) => {
    if (event.target === cmdOverlay) {
      closePalette();
    }
  });

  document.addEventListener("keydown", (event) => {
    const isPaletteOpen = cmdOverlay.classList.contains("is-open");

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (isPaletteOpen) {
        closePalette();
      } else {
        openPalette();
      }
      return;
    }

    if (
      !isPaletteOpen &&
      event.key === "/" &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !/^(INPUT|TEXTAREA|SELECT)$/i.test(document.activeElement?.tagName || "")
    ) {
      event.preventDefault();
      openPalette();
      return;
    }

    if (!isPaletteOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActivePaletteItem(cmdActiveIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActivePaletteItem(cmdActiveIndex - 1);
    } else if (event.key === "Enter" && currentEntries[cmdActiveIndex]) {
      event.preventDefault();
      currentEntries[cmdActiveIndex].run();
    }
  });
})();
