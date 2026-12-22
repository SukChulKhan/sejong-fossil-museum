(function () {
  const view = document.getElementById("view");
  const tabs = document.getElementById("tabs");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  const categories = window.MUSEUM.categories;
  const fossils = window.MUSEUM.fossils;
  const byId = Object.fromEntries(fossils.map((item) => [item.id, item]));
  const byCat = Object.fromEntries(categories.map((cat) => [cat.id, cat]));
  let periodFilter = "all";
  let filterCat = null;

  const periodAlias = {
    neogene: ["miocene", "pliocene"],
    paleogene: ["oligocene", "eocene", "paleocene"],
    quaternary: ["holocene", "pleistocene"]
  };

  function fossilsOf(catId) {
    return fossils.filter((item) => item.cat === catId);
  }

  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const parts = raw.split("/").filter(Boolean);
    if (parts[0] === "cat" && byCat[parts[1]]) {
      return { page: "cat", cat: parts[1], fossil: parts[2] || null };
    }
    if (parts[0] === "fossil" && byId[parts[1]]) {
      const fossil = byId[parts[1]];
      return { page: "cat", cat: fossil.cat, fossil: fossil.id };
    }
    if (parts[0] === "search") {
      return { page: "search", q: decodeURIComponent(parts.slice(1).join("/") || "") };
    }
    return { page: "home" };
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function renderTabs(state) {
    const items = [{ id: "home", label: "홈", href: "#/" }].concat(
      categories.map((cat) => ({ id: cat.id, label: cat.tab, href: "#/cat/" + cat.id }))
    );
    tabs.innerHTML = items.map((item) => {
      const active = item.id === "home" ? state.page === "home" : state.page === "cat" && state.cat === item.id;
      return `<button type="button" data-href="${item.href}" class="${active ? "active" : ""}" ${active ? 'aria-current="page"' : ""}>${item.label}</button>`;
    }).join("");
  }

  function galleryIcon() {
    return `<button type="button" class="class-card gallery-icon" data-open-gallery aria-label="전시관의 사진">
      <img src="assets/cards/gallery.svg" alt="분류, 전체, 전체. 전시관의 사진">
    </button>`;
  }

  const galleryPhotos = Array.from({ length: 22 }, (_, index) => {
    return "assets/gallery/" + String(index + 1).padStart(2, "0") + ".jpg";
  });

  const panoramaPhotos = ["assets/gallery/welcome.jpg"].concat(galleryPhotos);

  const oldHallPhotos = [1, 2, 3, 4].map((index) => {
    return "assets/old-hall/" + String(index).padStart(2, "0") + ".jpg";
  });

  function renderHome() {
    const cards = categories.map((cat) => {
      const count = fossilsOf(cat.id).length;
      return `<button type="button" class="class-card" data-href="#/cat/${cat.id}" aria-label="${cat.title} 분류 기호 ${cat.id}, 화석 ${count}점. 누르면 해당 지질 시대로 이동합니다.">
        <img src="assets/cards/${cat.id}.svg" alt="${cat.id}. ${cat.title} (${cat.en})">
      </button>`;
    }).join("");
    const tileCount = Math.ceil(galleryPhotos.length / 6) * 6;
    const tiles = Array.from({ length: tileCount }, (_, index) => galleryPhotos[index % galleryPhotos.length]);
    const mosaic = tiles.map((src) => `<img src="${src}" alt="">`).join("");
    const strip = panoramaPhotos.map((src, index) => `<img src="${src}" alt="${index === 0 ? "세종과학고 화석관에 오신 것을 환영합니다" : "전시관 사진 " + index}">`).join("");

    view.innerHTML = `
      <div class="case-bg" aria-hidden="true">${mosaic}</div>
      <section class="home-stage" aria-labelledby="homeTitle">
        <div class="hero-head">
          <div>
            <p class="kicker">FOSSILS OF PHANEROZOIC LIFE</p>
            <h1 id="homeTitle">현생누대의 생물 화석</h1>
          </div>
          <p>P, M, C 각 분류 칸 전체를 누르면 해당 지질 시대 화석으로 이동합니다.</p>
        </div>
        <div class="class-grid">
          ${cards}
          ${galleryIcon()}
        </div>
      </section>
      <section class="intro" aria-label="화석관 소개">
        <p>현생누대는 약 5억 3,880만 년 전부터 현재까지 이어지는 지질 시대로, 생물의 화석이 풍부하게 나타나는 시기입니다. 현생누대는 크게 고생대, 중생대, 신생대로 나뉘며, 각 시대의 대표적인 생물의 특징은 다음과 같습니다.</p>
        <p>고생대의 삼엽충은 고생대 3억 년 동안 2만 종 이상이 번성한 절지동물입니다. 초기인 캄브리아기에 출현한 파라독시데스는 레드리키아목에 속하며 40cm 이상까지 자라는 대형 삼엽충이므로 삼엽충의 왕이라고 할 수 있습니다. 바다전갈은 뉴욕주의 실루리아기 지층에서 풍부하게 산출되어 1984년 뉴욕주 공식 주화석으로 지정된 생물화석입니다.</p>
        <p>중생대는 “무서운 도마뱀”이라는 뜻을 가진 “공룡”의 전성시대로, 본 전시관에는 공룡의 흔적화석인 “공룡똥” 화석이 전시되어 있습니다.</p>
        <p>신생대는 포유류와 속씨식물의 전성시대로, 본 전시관에는 다양한 해양 생물도 전시되어 있습니다. 화석은 생명의 진화와 지구의 역사를 밝혀내는 데 이용되며, 원유, 규조토, 석회암은 에너지, 석유화학공업, 건축자재 등에 이용되고 있습니다.</p>
      </section>
      <button type="button" class="old-hall" data-open-gallery="old" aria-label="2026년 8월 27일의 전시관. 누르면 당시 전시 사진이 흐릅니다.">
        <img src="assets/cards/old-hall.png" alt="2026년 8월 27일의 전시관">
      </button>
      <div class="panorama" hidden>
        <div class="panorama-bar">
          <strong>전시관의 사진</strong>
          <button type="button" data-close-gallery>닫기</button>
        </div>
        <div class="panorama-viewport">
          <div class="panorama-track">${strip}${strip}</div>
        </div>
      </div>
    `;
  }

  function setGallery(open, kind) {
    const panorama = document.querySelector(".panorama");
    if (!panorama) return;
    if (open) {
      const old = kind === "old";
      const photos = old ? oldHallPhotos : panoramaPhotos;
      const label = old ? "구 전시관 사진" : "전시관 사진";
      panorama.querySelector("strong").textContent = old ? "2026년 8월 27일의 전시관" : "전시관의 사진";
      const strip = photos.map((src, index) => `<img src="${src}" alt="${label} ${index + 1}">`).join("");
      const track = panorama.querySelector(".panorama-track");
      track.innerHTML = strip + strip;
      track.style.animationDuration = old ? "48s" : "90s";
    }
    panorama.hidden = !open;
    document.body.classList.toggle("gallery-open", open);
  }

  function matchesPeriod(period, key) {
    const text = period.toLowerCase();
    if (text.includes(key)) return true;
    return (periodAlias[key] || []).some((word) => text.includes(word));
  }

  function plateHtml(item) {
    return `<figure class="plate photo">
      <img src="assets/specimens/${item.id}.jpg" alt="${escapeHtml(item.name)} 표본">
      <figcaption>
        <span><em>번호</em> ${item.id}</span>
        <span><em>화석명</em> ${escapeHtml(item.name)}</span>
        <span><em>산출지</em> ${escapeHtml(item.locality)}</span>
      </figcaption>
    </figure>`;
  }

  function featureFiguresHtml(item) {
    const figures = item.figures || [];
    if (!figures.length) return "";
    return `<div class="essay-figures">${figures.map((figure) => `
      <figure>
        <img src="${escapeHtml(figure.src)}" alt="${escapeHtml(figure.alt)}">
        ${figure.caption ? `<figcaption>${escapeHtml(figure.caption)}</figcaption>` : ""}
      </figure>`).join("")}
    </div>`;
  }

  function renderCategory(state) {
    const cat = byCat[state.cat];
    if (filterCat !== cat.id) {
      periodFilter = "all";
      filterCat = cat.id;
    }
    const all = fossilsOf(cat.id);
    const list = periodFilter === "all" ? all : all.filter((item) => matchesPeriod(item.period, periodFilter));
    const current = (state.fossil && byId[state.fossil] && byId[state.fossil].cat === cat.id && list.some((item) => item.id === state.fossil))
      ? byId[state.fossil]
      : list[0];

    const periodButtons = [{ key: "all", label: "전체 " + all.length }].concat(cat.periods.map((period) => {
      const count = all.filter((item) => matchesPeriod(item.period, period.key)).length;
      return { key: period.key, label: period.ko + " " + count };
    })).map((period) => {
      const active = periodFilter === period.key;
      return `<button type="button" class="period-chip ${active ? "active" : ""}" data-period="${period.key}" aria-pressed="${active}">${period.label}</button>`;
    }).join("");

    const timeline = cat.periods.map((period) => {
      return `<li><strong>${period.ko}</strong> <em>${period.en}</em><span>${period.range}</span><small>${period.note}</small></li>`;
    }).join("");

    let detail = `<p class="empty-note">이 시기로 적힌 표찰이 없습니다. 전체를 눌러 모든 화석을 볼 수 있습니다.</p>`;
    let tabsHtml = "";
    if (current) {
      const index = list.findIndex((item) => item.id === current.id);
      const prev = list[index - 1];
      const next = list[index + 1];
      tabsHtml = list.map((item) => {
        const active = item.id === current.id;
        return `<button type="button" role="tab" aria-selected="${active}" class="${active ? "active" : ""}" data-href="#/fossil/${item.id}"><small>${item.id} · ${escapeHtml(item.period)}</small>${escapeHtml(item.name)}</button>`;
      }).join("");
      detail = `
        <section class="detail" aria-live="polite">
          ${plateHtml(current)}
          <div>
            <h3>${escapeHtml(current.name)}</h3>
            <p class="en-name">${escapeHtml(current.en)}</p>
            <dl class="facts">
              <div><dt>전시 번호</dt><dd>${current.id}</dd></div>
              <div><dt>학명</dt><dd>${escapeHtml(current.en)}</dd></div>
              <div><dt>대</dt><dd>${cat.title} · ${cat.en}</dd></div>
              <div><dt>기</dt><dd>${escapeHtml(current.period)}</dd></div>
              <div><dt>원산지</dt><dd>${escapeHtml(current.locality)}</dd></div>
            </dl>
            <div class="essay">
              <h4>표본의 특징</h4>
              ${current.feature.split(/\n\n+/).map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
              ${featureFiguresHtml(current)}
            </div>
            <div class="pager">
              <button type="button" data-href="${prev ? "#/fossil/" + prev.id : ""}" ${prev ? "" : "disabled"}>이전 화석</button>
              <button type="button" data-href="${next ? "#/fossil/" + next.id : ""}" ${next ? "" : "disabled"}>다음 화석</button>
            </div>
          </div>
        </section>`;
    }

    view.innerHTML = `
      <article class="panel">
        <p class="kicker">${cat.id} · ${cat.en}</p>
        <h2>${cat.title}</h2>
        <p class="lead">${cat.span}</p>
        <div class="meta-row">
          <span class="chip">전시 화석 ${all.length}점</span>
          <span class="chip">${cat.en}</span>
        </div>
        <p>${cat.summary}</p>
        <ol class="timeline">${timeline}</ol>
        <div class="period-row" role="toolbar" aria-label="시기 고르기">${periodButtons}</div>
        <div class="fossil-tabs" role="tablist" aria-label="${cat.title} 화석">${tabsHtml}</div>
        ${detail}
      </article>
    `;
    document.title = current
      ? `${current.name} · ${cat.title} · 세종과학고 화석관`
      : `${cat.title} · 세종과학고 화석관`;
  }

  function renderSearch(state) {
    const q = (state.q || "").trim().toLowerCase();
    const compact = q.replace(/\s+/g, "");
    const hits = fossils.filter((item) => {
      const cat = byCat[item.cat];
      const blob = [item.id, item.name, item.en, item.period, item.locality, item.feature, cat.title, cat.tab, cat.en].join(" ").toLowerCase();
      const idCompact = item.id.toLowerCase();
      return q && (blob.includes(q) || idCompact === compact || (idCompact.slice(0, 1) + idCompact.slice(1).replace(/^0/, "")) === compact);
    });
    view.innerHTML = `
      <section class="panel">
        <p class="kicker">SEARCH</p>
        <h2>화석 찾기</h2>
        <p class="lead">${q ? `“${escapeHtml(state.q)}” 검색 결과 ${hits.length}점` : "화석 이름, 학명, 전시 번호를 입력해 주세요."}</p>
        <div class="results">
          ${hits.map((item) => `<button type="button" class="result" data-href="#/fossil/${item.id}"><strong>${escapeHtml(item.name)}</strong> · ${escapeHtml(item.en)}<br><small>${item.id} · ${byCat[item.cat].title} · ${escapeHtml(item.period)} · ${escapeHtml(item.locality)}</small></button>`).join("") || (q ? "<p>해당하는 화석이 없습니다.</p>" : "")}
        </div>
      </section>
    `;
    document.title = "화석 찾기 · 세종과학고 화석관";
    searchInput.value = state.q || "";
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  let scrollImageToTopOnRender = false;

  function scrollSpecimenImageToTop() {
    const img = view.querySelector(".plate.photo img");
    if (!img) {
      window.scrollTo(0, 0);
      return;
    }
    const header = document.querySelector(".site-header");
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const top = img.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" });
  }

  function render(scroll) {
    const state = parseHash();
    const keepImageAtTop = scrollImageToTopOnRender;
    scrollImageToTopOnRender = false;
    renderTabs(state);
    document.body.classList.toggle("home-view", state.page === "home");
    if (state.page === "home") {
      document.title = "세종과학고 화석관";
      renderHome();
    } else if (state.page === "search") {
      renderSearch(state);
    } else {
      renderCategory(state);
    }
    if (keepImageAtTop) {
      scrollSpecimenImageToTop();
      const photo = view.querySelector(".plate.photo img");
      if (photo && !photo.complete) {
        photo.addEventListener("load", scrollSpecimenImageToTop, { once: true });
      }
      return;
    }
    if (scroll !== false) window.scrollTo(0, 0);
  }

  document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-open-gallery]");
    if (opener) {
      setGallery(true, opener.getAttribute("data-open-gallery"));
      return;
    }
    if (event.target.closest("[data-close-gallery]")) {
      setGallery(false);
      return;
    }
    const period = event.target.closest("[data-period]");
    if (period) {
      periodFilter = period.getAttribute("data-period");
      const state = parseHash();
      if (state.fossil) {
        const item = byId[state.fossil];
        const still = periodFilter === "all" || (item && matchesPeriod(item.period, periodFilter));
        if (!still) {
          go("#/cat/" + state.cat);
          return;
        }
      }
      render(false);
      return;
    }
    const target = event.target.closest("[data-href]");
    if (!target || target.disabled) return;
    const href = target.getAttribute("data-href");
    if (!href) return;
    event.preventDefault();
    setGallery(false);
    scrollImageToTopOnRender = Boolean(target.closest(".pager") || target.closest(".fossil-tabs"));
    go(href);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setGallery(false);
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = searchInput.value.trim();
    go("#/search/" + encodeURIComponent(q));
  });

  window.addEventListener("hashchange", render);
  render();
})();
