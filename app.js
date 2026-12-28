(function () {
  const CONFIG = window.FAMILY_TREE_CONFIG;
  const DATA = window.FAMILY_TREE_DATA;
  const DRAFT_KEY = "arvore_familia_rascunho_v3";

  const params = new URLSearchParams(window.location.search);
  const ramoParam = params.get("ramo");
  const pessoaParam = params.get("pessoa");
  const isAdmin = params.get("admin") === "1";

  const activeFamily =
    (ramoParam && DATA.families[ramoParam]) || DATA.families.vitor;

  const rootPersonId =
    (pessoaParam && DATA.people[pessoaParam] && pessoaParam) ||
    activeFamily.rootId;

  const state = {
    expanded: new Set(
      pessoaParam && DATA.people[pessoaParam]
        ? [pessoaParam]
        : activeFamily.initialExpanded || [rootPersonId]
    ),
    zoom: 1
  };

  // Elements
  const heroPlaces = document.getElementById("heroPlaces");
  const heroTitle = document.getElementById("heroTitle");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const adminPanel = document.getElementById("adminPanel");
  const adminLinks = document.getElementById("adminLinks");

  const treeViewport = document.getElementById("treeViewport");
  const treeCanvas = document.getElementById("treeCanvas");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomLabel = document.getElementById("zoomLabel");
  const centerTreeBtn = document.getElementById("centerTreeBtn");
  const resetTreeBtn = document.getElementById("resetTreeBtn");

  const missionsSection = document.getElementById("missionsSection");
  const missionsGrid = document.getElementById("missionsGrid");
  const lastUpdatedNote = document.getElementById("lastUpdatedNote");

  // Detail sheet
  const detailModal = document.getElementById("detailModal");
  const detailRelation = document.getElementById("detailRelation");
  const detailName = document.getElementById("detailName");
  const detailBody = document.getElementById("detailBody");
  const closeDetailBtn = document.getElementById("closeDetailBtn");

  // Contribute sheet
  const modalBackdrop = document.getElementById("contributeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBranchLabel = document.getElementById("modalBranchLabel");
  const modalHint = document.getElementById("modalHint");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openGeneralBtn = document.getElementById("openGeneralBtn");

  const subjectInput = document.getElementById("subjectInput");
  const senderNameInput = document.getElementById("senderNameInput");
  const senderRelInput = document.getElementById("senderRelInput");
  const categorySelect = document.getElementById("categorySelect");
  const detailsInput = document.getElementById("detailsInput");
  const hasDocCheckbox = document.getElementById("hasDocCheckbox");
  const messagePreview = document.getElementById("messagePreview");
  const draftSavedBadge = document.getElementById("draftSavedBadge");
  const formError = document.getElementById("formError");
  const actionFeedback = document.getElementById("actionFeedback");
  const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");
  const openFormBtn = document.getElementById("openFormBtn");
  const copyMessageBtn = document.getElementById("copyMessageBtn");

  const CHEVRON_RIGHT =
    '<svg class="chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7.5 5l5 5-5 5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEVRON_UP =
    '<svg class="icon" style="width:13px;height:13px" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5.5 12.5L10 8l4.5 4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEVRON_DOWN =
    '<svg class="icon" style="width:13px;height:13px" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5.5 7.5L10 12l4.5-4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const STATUS_LABEL = {
    confirmed: "Confirmado",
    clue: "Pista a confirmar",
    missing: "Falta informação"
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHeader() {
    if (pessoaParam && DATA.people[pessoaParam]) {
      const p = DATA.people[pessoaParam];
      heroPlaces.textContent = p.place || "Árvore da família";
      heroTitle.textContent = `Árvore de ${p.name}`;
      heroSubtitle.textContent =
        "Toque em expandir para subir gerações, ou toque em qualquer pessoa para adicionar pais, irmãos ou datas.";
      document.title = `Árvore de ${p.name}`;
    } else {
      heroPlaces.textContent = activeFamily.places;
      heroTitle.textContent = activeFamily.title;
      heroSubtitle.textContent = activeFamily.subtitle;
      document.title = activeFamily.title;
    }

    lastUpdatedNote.textContent = `Atualizado em ${CONFIG.lastUpdated}`;

    if (isAdmin) {
      const baseUrl = window.location.origin + window.location.pathname;
      const items = [
        { label: "Vitor (raiz)", url: baseUrl },
        { label: "Bahia Paterno", url: `${baseUrl}?ramo=bahia-paterno` },
        { label: "Cordeiro & Martins", url: `${baseUrl}?ramo=bahia-cordeiro` },
        { label: "Minas & Açores", url: `${baseUrl}?ramo=minas-acores` },
        { label: "Lyrio & Cardoso", url: `${baseUrl}?ramo=bahia-lyrio` }
      ];
      adminLinks.innerHTML = items
        .map(
          (item) => `
        <div class="admin-link-chip">
          <a href="${escapeHtml(item.url)}">${escapeHtml(item.label)}</a>
          <button type="button" class="copy-mini-btn" data-copy-url="${escapeHtml(item.url)}">Copiar</button>
        </div>
      `
        )
        .join("");
      adminPanel.hidden = false;
    }
  }

  function countHiddenAncestors(personId, visited = new Set()) {
    const person = DATA.people[personId];
    if (!person || !person.parents || person.parents.length === 0) return 0;
    let count = 0;
    person.parents.forEach((pid) => {
      if (DATA.people[pid] && !visited.has(pid)) {
        visited.add(pid);
        count += 1 + countHiddenAncestors(pid, visited);
      }
    });
    return count;
  }

  function renderTreeNode(personId, isRoot = false) {
    const person = DATA.people[personId];
    if (!person) return "";

    const validParents = (person.parents || []).filter((pid) => Boolean(DATA.people[pid]));
    const hasParents = validParents.length > 0;
    const isExpanded = state.expanded.has(personId);
    const statusCls = `dot-${person.status || "confirmed"}`;
    const statusTitle = STATUS_LABEL[person.status] || STATUS_LABEL.confirmed;

    let parentsHtml = "";
    if (hasParents && isExpanded) {
      const rowCls = validParents.length > 1 ? "parents-row two-parents" : "parents-row";
      parentsHtml = `
        <div class="${rowCls}">
          ${validParents
            .map((pid) => `<div class="parent-slot">${renderTreeNode(pid, false)}</div>`)
            .join("")}
        </div>
      `;
    }

    let topControlHtml = "";
    if (hasParents) {
      const hiddenCount = countHiddenAncestors(personId);
      topControlHtml = isExpanded
        ? `<button type="button" class="expand-pill is-expanded" data-toggle-expand="${escapeHtml(personId)}">${CHEVRON_DOWN}<span>Recolher</span></button>`
        : `<button type="button" class="expand-pill" data-toggle-expand="${escapeHtml(personId)}">${CHEVRON_UP}<span>Expandir (+${hiddenCount})</span></button>`;
    } else {
      topControlHtml = `
        <button
          type="button"
          class="add-up-pill"
          data-contribute-subject="Pais de ${escapeHtml(person.name)}"
          data-contribute-category="Pra cima (pais ou avós)"
          data-contribute-hint="Sabe o nome do pai, da mãe ou dos avós de ${escapeHtml(person.name)}?"
        >
          + Adicionar pais
        </button>
      `;
    }

    const metaParts = [];
    if (person.dates) metaParts.push(`<span>${escapeHtml(person.dates)}</span>`);
    if (person.place) metaParts.push(`<span>${escapeHtml(person.place)}</span>`);

    const siblingsText =
      person.siblings && person.siblings.length > 0
        ? `<div class="card-siblings">Irmãos: ${person.siblings
            .map((s) => escapeHtml(s.name))
            .join(", ")}</div>`
        : "";

    const avatarHtml =
      person.photo && !person.living
        ? `<img class="avatar" src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.name)}" loading="lazy" onerror="this.remove()" />`
        : "";

    return `
      <div class="tree-branch">
        ${parentsHtml}
        <div class="node-unit">
          ${topControlHtml}
          <article
            class="tree-card ${isRoot ? "is-root" : ""}"
            data-person-card="${escapeHtml(personId)}"
            data-open-detail="${escapeHtml(personId)}"
            tabindex="0"
            role="button"
            aria-label="Ver detalhes de ${escapeHtml(person.name)}"
          >
            <div class="card-top">
              <div class="card-person-row">
                ${avatarHtml}
                <h3 class="card-name">${escapeHtml(person.name)}</h3>
              </div>
              <i class="dot ${statusCls}" title="${escapeHtml(statusTitle)}" aria-label="${escapeHtml(statusTitle)}"></i>
            </div>
            <p class="card-rel">${escapeHtml(person.relation)}</p>
            ${metaParts.length ? `<div class="card-meta">${metaParts.join("")}</div>` : ""}
            ${siblingsText}
            <div class="card-footer">
              <button
                type="button"
                class="card-link-btn"
                data-contribute-subject="Irmão ou cônjuge de ${escapeHtml(person.name)}"
                data-contribute-category="Pros lados (irmãos, cônjuge ou parentes)"
                data-contribute-hint="Informe nomes de irmãos, irmãs, cônjuge ou tios ligados a ${escapeHtml(person.name)}."
              >
                + Irmão / lado
              </button>
              <span class="card-link-btn card-link-muted">Detalhes</span>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function renderTree(focusPersonId) {
    treeCanvas.innerHTML = renderTreeNode(rootPersonId, true);
    applyZoom();
    if (focusPersonId) {
      requestAnimationFrame(() => {
        const el = treeCanvas.querySelector(`[data-person-card="${focusPersonId}"]`);
        if (el) {
          const vpRect = treeViewport.getBoundingClientRect();
          const elRect = el.getBoundingClientRect();
          const targetLeft =
            treeViewport.scrollLeft + (elRect.left - vpRect.left) - (vpRect.width - elRect.width) / 2;
          const targetTop =
            treeViewport.scrollTop + (elRect.top - vpRect.top) - vpRect.height * 0.48;
          treeViewport.scrollTo({
            left: Math.max(0, targetLeft),
            top: Math.max(0, targetTop),
            behavior: "smooth"
          });
        }
      });
    }
  }

  function applyZoom() {
    treeCanvas.style.transform = `scale(${state.zoom})`;
    zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function centerTree() {
    requestAnimationFrame(() => {
      const maxLeft = Math.max(0, (treeViewport.scrollWidth - treeViewport.clientWidth) / 2);
      treeViewport.scrollTo({
        left: maxLeft,
        top: treeViewport.scrollHeight,
        behavior: "auto"
      });
    });
  }

  function renderMissions() {
    const missions = activeFamily.showMissionsOnRoot ? activeFamily.missions || [] : [];
    if (missions.length === 0) {
      missionsSection.hidden = true;
      return;
    }

    missionsSection.hidden = false;
    missionsGrid.innerHTML = missions
      .map(
        (m) => `
      <button
        type="button"
        class="mission-row"
        data-contribute-subject="${escapeHtml(m.subject)}"
        data-contribute-category="Datas, cidades ou correção"
        data-contribute-hint="${escapeHtml(m.hint)}"
      >
        <div class="mission-copy">
          <span class="mission-kicker">${escapeHtml(m.direction || "Ajuda")}</span>
          <h3 class="mission-title">${escapeHtml(m.title)}</h3>
          <p class="mission-desc">${escapeHtml(m.description)}</p>
        </div>
        ${CHEVRON_RIGHT}
      </button>
    `
      )
      .join("");
  }

  // Detail Sheet
  function openDetailModal(personId) {
    const p = DATA.people[personId];
    if (!p) return;

    detailName.textContent = p.name;
    detailRelation.textContent = p.relation || "Pessoa na árvore";

    const rows = [];
    if (p.dates) rows.push({ label: "Datas", value: p.dates });
    if (p.place) rows.push({ label: "Locais", value: p.place });
    (p.facts || []).forEach((f) => rows.push({ label: f.label, value: f.value }));
    if (p.siblings && p.siblings.length) {
      rows.push({
        label: "Irmãos ou pistas laterais",
        value: p.siblings
          .map((s) => `${s.name}${s.note ? ` (${s.note})` : ""}`)
          .join(", ")
      });
    }

    const detailPortraitHtml =
      p.photo && !p.living
        ? `<div class="detail-portrait-wrap"><img class="detail-portrait" src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.name)}" onerror="this.parentElement.remove()" /></div>`
        : "";

    detailBody.innerHTML = `
      ${detailPortraitHtml}
      ${
        rows.length
          ? `<div class="detail-group">
              ${rows
                .map(
                  (r) => `
                <div class="detail-item">
                  <span class="detail-item-label">${escapeHtml(r.label)}</span>
                  <span class="detail-item-value">${escapeHtml(r.value)}</span>
                </div>
              `
                )
                .join("")}
            </div>`
          : ""
      }
      ${
        p.missing
          ? `<div class="detail-callout detail-callout-missing"><strong>O que falta descobrir:</strong> ${escapeHtml(p.missing)}</div>`
          : ""
      }
      ${p.note ? `<div class="detail-callout detail-callout-note">${escapeHtml(p.note)}</div>` : ""}
      <div class="detail-group">
        <button
          type="button"
          class="action-row"
          data-contribute-subject="Pais ou avós de ${escapeHtml(p.name)}"
          data-contribute-category="Pra cima (pais ou avós)"
          data-contribute-hint="Quem eram os pais ou avós de ${escapeHtml(p.name)}?"
        >
          <span>Adicionar pais ou avós (pra cima)</span>
          ${CHEVRON_RIGHT}
        </button>
        <button
          type="button"
          class="action-row"
          data-contribute-subject="Irmãos ou cônjuge de ${escapeHtml(p.name)}"
          data-contribute-category="Pros lados (irmãos, cônjuge ou parentes)"
          data-contribute-hint="Quem eram os irmãos, irmãs ou cônjuge de ${escapeHtml(p.name)}?"
        >
          <span>Adicionar irmão ou cônjuge (pros lados)</span>
          ${CHEVRON_RIGHT}
        </button>
        <button
          type="button"
          class="action-row"
          data-contribute-subject="${escapeHtml(p.name)}"
          data-contribute-category="Datas, cidades ou correção"
          data-contribute-hint="${escapeHtml(p.missing || `Envie datas, cidades, fotos ou histórias sobre ${p.name}.`)}"
        >
          <span>Completar dados, foto ou história</span>
          ${CHEVRON_RIGHT}
        </button>
      </div>
    `;

    detailModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDetailModal() {
    detailModal.hidden = true;
    if (modalBackdrop.hidden) document.body.style.overflow = "";
  }

  // Contribute Sheet
  function buildMessage() {
    const subject = subjectInput.value.trim() || "(não informado)";
    const sender = senderNameInput.value.trim() || "(seu nome)";
    const rel = senderRelInput.value.trim();
    const category = categorySelect.value;
    const details = detailsInput.value.trim() || "(escreva os detalhes acima)";
    const hasDoc = hasDocCheckbox.checked;

    const lines = [
      "*Contribuição para a Árvore da Família*",
      `• *Sobre:* ${subject}`,
      `• *Onde entra:* ${category}`,
      `• *Enviado por:* ${sender}${rel ? ` (${rel})` : ""}`,
      `• *Informação:* ${details}`
    ];

    if (hasDoc) {
      lines.push("• *Anexo:* Tenho foto ou certidão para enviar junto.");
    }

    return lines.join("\n");
  }

  function updatePreview(saveDraft) {
    messagePreview.textContent = buildMessage();
    if (saveDraft) {
      try {
        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            senderName: senderNameInput.value,
            senderRel: senderRelInput.value
          })
        );
        draftSavedBadge.hidden = false;
      } catch (_) {}
    }
  }

  function loadSavedIdentity() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.senderName && !senderNameInput.value) senderNameInput.value = saved.senderName;
      if (saved.senderRel && !senderRelInput.value) senderRelInput.value = saved.senderRel;
    } catch (_) {}
  }

  function openContributeModal({
    subject = "",
    category = "Datas, cidades ou correção",
    hint = ""
  } = {}) {
    closeDetailModal();
    modalBranchLabel.textContent = activeFamily.title;
    modalTitle.textContent = subject ? subject : "Enviar pista";
    subjectInput.value = subject;
    detailsInput.value = "";
    hasDocCheckbox.checked = false;
    formError.hidden = true;
    actionFeedback.textContent = "";
    draftSavedBadge.hidden = true;

    Array.from(categorySelect.options).forEach((opt) => {
      if (opt.value === category) categorySelect.value = category;
    });

    if (hint) {
      modalHint.textContent = hint;
      modalHint.hidden = false;
    } else {
      modalHint.hidden = true;
    }

    openFormBtn.hidden = !CONFIG.googleFormUrl;
    loadSavedIdentity();
    updatePreview(false);

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    (subject ? detailsInput : subjectInput).focus();
  }

  function closeContributeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function validateForm() {
    if (!subjectInput.value.trim()) {
      formError.textContent = "Informe sobre quem é a informação.";
      formError.hidden = false;
      subjectInput.focus();
      return false;
    }
    if (!senderNameInput.value.trim()) {
      formError.textContent = "Informe seu nome para sabermos quem enviou.";
      formError.hidden = false;
      senderNameInput.focus();
      return false;
    }
    if (!detailsInput.value.trim()) {
      formError.textContent = "Escreva o que você lembra antes de enviar.";
      formError.hidden = false;
      detailsInput.focus();
      return false;
    }
    formError.hidden = true;
    return true;
  }

  // Drag-to-pan on desktop
  let isDragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let scrollLeftStart = 0;
  let scrollTopStart = 0;

  treeViewport.addEventListener("mousedown", (e) => {
    if (e.target.closest("button, a, input")) return;
    isDragging = true;
    moved = false;
    treeViewport.classList.add("is-dragging");
    startX = e.pageX - treeViewport.offsetLeft;
    startY = e.pageY - treeViewport.offsetTop;
    scrollLeftStart = treeViewport.scrollLeft;
    scrollTopStart = treeViewport.scrollTop;
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
    treeViewport.classList.remove("is-dragging");
  });

  treeViewport.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const dx = e.pageX - treeViewport.offsetLeft - startX;
    const dy = e.pageY - treeViewport.offsetTop - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
    if (moved) {
      e.preventDefault();
      treeViewport.scrollLeft = scrollLeftStart - dx;
      treeViewport.scrollTop = scrollTopStart - dy;
    }
  });

  // Delegated interactions
  document.addEventListener("click", async (ev) => {
    if (moved) {
      moved = false;
      return;
    }

    const contribBtn = ev.target.closest("[data-contribute-subject]");
    if (contribBtn) {
      ev.stopPropagation();
      openContributeModal({
        subject: contribBtn.getAttribute("data-contribute-subject") || "",
        category: contribBtn.getAttribute("data-contribute-category") || "Datas, cidades ou correção",
        hint: contribBtn.getAttribute("data-contribute-hint") || ""
      });
      return;
    }

    const toggleBtn = ev.target.closest("[data-toggle-expand]");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-toggle-expand");
      if (state.expanded.has(id)) {
        state.expanded.delete(id);
      } else {
        state.expanded.add(id);
      }
      renderTree(id);
      return;
    }

    const detailTarget = ev.target.closest("[data-open-detail]");
    if (detailTarget) {
      openDetailModal(detailTarget.getAttribute("data-open-detail"));
      return;
    }

    const copyUrlBtn = ev.target.closest("[data-copy-url]");
    if (copyUrlBtn) {
      const url = copyUrlBtn.getAttribute("data-copy-url");
      try {
        await navigator.clipboard.writeText(url);
        copyUrlBtn.textContent = "Copiado";
        setTimeout(() => (copyUrlBtn.textContent = "Copiar"), 1500);
      } catch (_) {}
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (!modalBackdrop.hidden) closeContributeModal();
      else if (!detailModal.hidden) closeDetailModal();
      return;
    }
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches("[data-open-detail]")) {
      ev.preventDefault();
      openDetailModal(ev.target.getAttribute("data-open-detail"));
    }
  });

  // Toolbar controls
  zoomOutBtn.addEventListener("click", () => {
    state.zoom = Math.max(0.65, +(state.zoom - 0.1).toFixed(2));
    applyZoom();
  });

  zoomInBtn.addEventListener("click", () => {
    state.zoom = Math.min(1.25, +(state.zoom + 0.1).toFixed(2));
    applyZoom();
  });

  centerTreeBtn.addEventListener("click", centerTree);

  resetTreeBtn.addEventListener("click", () => {
    state.expanded = new Set(
      pessoaParam && DATA.people[pessoaParam]
        ? [pessoaParam]
        : activeFamily.initialExpanded || [rootPersonId]
    );
    state.zoom = 1;
    renderTree();
    centerTree();
  });

  openGeneralBtn.addEventListener("click", () => {
    openContributeModal({
      subject: "",
      category: "Pros lados (irmãos, cônjuge ou parentes)",
      hint: "Conte quem é a pessoa (irmão, tio, cônjuge ou antepassado) e como ela se liga à família."
    });
  });

  closeDetailBtn.addEventListener("click", closeDetailModal);
  detailModal.addEventListener("click", (ev) => {
    if (ev.target === detailModal) closeDetailModal();
  });

  closeModalBtn.addEventListener("click", closeContributeModal);
  modalBackdrop.addEventListener("click", (ev) => {
    if (ev.target === modalBackdrop) closeContributeModal();
  });

  [subjectInput, senderNameInput, senderRelInput, categorySelect, detailsInput, hasDocCheckbox].forEach(
    (el) => {
      el.addEventListener("input", () => updatePreview(true));
      el.addEventListener("change", () => updatePreview(true));
    }
  );

  sendWhatsappBtn.addEventListener("click", () => {
    if (!validateForm()) return;
    const text = encodeURIComponent(buildMessage());
    const phone = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
    const url = phone
      ? `https://wa.me/${phone}?text=${text}`
      : `https://wa.me/?text=${text}`;

    window.open(url, "_blank", "noopener,noreferrer");
    actionFeedback.textContent = phone
      ? `Abrindo WhatsApp para ${CONFIG.coordinatorName}...`
      : `Abrindo WhatsApp. Escolha ${CONFIG.coordinatorName} para enviar.`;
  });

  openFormBtn.addEventListener("click", () => {
    if (CONFIG.googleFormUrl) {
      window.open(CONFIG.googleFormUrl, "_blank", "noopener,noreferrer");
    }
  });

  copyMessageBtn.addEventListener("click", async () => {
    if (!validateForm()) return;
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      actionFeedback.textContent = "Texto copiado. Cole no WhatsApp para enviar.";
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      actionFeedback.textContent = "Texto copiado. Cole no WhatsApp para enviar.";
    }
  });

  // Init
  renderHeader();
  renderTree();
  renderMissions();
  centerTree();
})();
