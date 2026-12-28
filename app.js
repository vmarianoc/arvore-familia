(function () {
  const CONFIG = window.FAMILY_TREE_CONFIG;
  const DATA = window.FAMILY_TREE_DATA;
  const DRAFT_KEY = "arvore_familia_rascunho_v2";

  const params = new URLSearchParams(window.location.search);
  const ramoParam = params.get("ramo");
  const pessoaParam = params.get("pessoa");
  const isAdmin = params.get("admin") === "1";

  // Descobre qual família está ativa (nunca mistura perguntas de outra família)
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

  // Detail modal
  const detailModal = document.getElementById("detailModal");
  const detailRelation = document.getElementById("detailRelation");
  const detailName = document.getElementById("detailName");
  const detailBody = document.getElementById("detailBody");
  const closeDetailBtn = document.getElementById("closeDetailBtn");

  // Contribute modal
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

  const STATUS_META = {
    confirmed: { label: "Confirmado", cls: "badge-confirmed" },
    clue: { label: "Pista", cls: "badge-clue" },
    missing: { label: "Falta dado", cls: "badge-missing" }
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
      heroPlaces.textContent = p.place || "Árvore da Família";
      heroTitle.textContent = `Árvore de ${p.name}`;
      heroSubtitle.textContent =
        "Clique em \"Expandir pais\" para subir gerações, ou complete pais (pra cima) e irmãos/cônjuges (pros lados).";
      document.title = `Árvore de ${p.name}`;
    } else {
      heroPlaces.textContent = activeFamily.places;
      heroTitle.textContent = activeFamily.title;
      heroSubtitle.textContent = activeFamily.subtitle;
      document.title = activeFamily.title;
    }

    lastUpdatedNote.textContent = `Última atualização dos dados: ${CONFIG.lastUpdated}.`;

    if (isAdmin) {
      const baseUrl = window.location.origin + window.location.pathname;
      const items = [
        { label: "Árvore do Vitor (expansível)", url: baseUrl },
        { label: "Bahia (Lado Paterno)", url: `${baseUrl}?ramo=bahia-paterno` },
        { label: "Bahia (Cordeiro & Martins)", url: `${baseUrl}?ramo=bahia-cordeiro` },
        { label: "Minas Gerais & Açores", url: `${baseUrl}?ramo=minas-acores` },
        { label: "Bahia (Lyrio & Cardoso)", url: `${baseUrl}?ramo=bahia-lyrio` }
      ];
      adminLinks.innerHTML = items
        .map(
          (item) => `
        <div class="admin-link-card">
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
    const statusInfo = STATUS_META[person.status] || STATUS_META.confirmed;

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
        ? `<button type="button" class="expand-btn is-expanded" data-toggle-expand="${escapeHtml(personId)}">▼ Recolher pais</button>`
        : `<button type="button" class="expand-btn" data-toggle-expand="${escapeHtml(personId)}">▲ Expandir pais (+${hiddenCount})</button>`;
    } else {
      topControlHtml = `
        <button
          type="button"
          class="add-up-btn"
          data-contribute-subject="Pais de ${escapeHtml(person.name)}"
          data-contribute-category="Pra cima (pais ou avós)"
          data-contribute-hint="Sabe o nome do pai, da mãe ou dos avós de ${escapeHtml(person.name)}? Escreva o que lembrar."
        >
          ↑ + Adicionar pais
        </button>
      `;
    }

    const siblingsHtml =
      person.siblings && person.siblings.length > 0
        ? `<div class="card-siblings">
            ${person.siblings
              .map(
                (s) =>
                  `<span class="sibling-chip" title="${escapeHtml(s.note || "")}">↔ ${escapeHtml(s.name)}</span>`
              )
              .join("")}
          </div>`
        : "";

    const metaParts = [];
    if (person.dates) metaParts.push(`<span>📅 ${escapeHtml(person.dates)}</span>`);
    if (person.place) metaParts.push(`<span>📍 ${escapeHtml(person.place)}</span>`);

    return `
      <div class="tree-branch">
        ${parentsHtml}
        <div class="node-unit">
          ${topControlHtml}
          <div class="node-row">
            <article class="tree-card status-${escapeHtml(person.status)} ${isRoot ? "is-root" : ""}" data-person-card="${escapeHtml(personId)}">
              <div class="card-head">
                <h3 class="card-name" data-open-detail="${escapeHtml(personId)}">${escapeHtml(person.name)}</h3>
                <span class="badge ${statusInfo.cls}">${statusInfo.label}</span>
              </div>
              <p class="card-rel">${escapeHtml(person.relation)}</p>
              ${metaParts.length ? `<div class="card-meta">${metaParts.join("")}</div>` : ""}
              ${
                person.missing
                  ? `<div class="card-missing-tag"><strong>Falta:</strong> ${escapeHtml(person.missing)}</div>`
                  : ""
              }
              ${siblingsHtml}
              <div class="card-actions">
                <button
                  type="button"
                  class="mini-btn mini-btn-side"
                  data-contribute-subject="Irmão ou cônjuge de ${escapeHtml(person.name)}"
                  data-contribute-category="Pros lados (irmãos, cônjuge ou parentes)"
                  data-contribute-hint="Informe nomes de irmãos, irmãs, cônjuge ou tios ligados a ${escapeHtml(person.name)}."
                >
                  ↔ + Irmão/Lado
                </button>
                <button
                  type="button"
                  class="mini-btn"
                  data-open-detail="${escapeHtml(personId)}"
                >
                  Detalhes / Editar
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    `;
  }

  function renderTree() {
    treeCanvas.innerHTML = renderTreeNode(rootPersonId, true);
    applyZoom();
  }

  function applyZoom() {
    treeCanvas.style.transform = `scale(${state.zoom})`;
    zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function centerTree() {
    requestAnimationFrame(() => {
      const rootCard = treeCanvas.querySelector(".tree-card.is-root");
      if (rootCard) {
        rootCard.scrollIntoView({ behavior: "smooth", block: "end", inline: "center" });
      }
    });
  }

  function renderMissions() {
    // Só exibe perguntas se a família ativa tiver perguntas próprias (isolamento estrito!)
    const missions = activeFamily.showMissionsOnRoot ? activeFamily.missions || [] : [];
    if (missions.length === 0) {
      missionsSection.hidden = true;
      return;
    }

    missionsSection.hidden = false;
    missionsGrid.innerHTML = missions
      .map(
        (m) => `
      <article class="mission-card">
        <span class="mission-tag">${escapeHtml(m.direction || "Ajuda")}</span>
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.description)}</p>
        <button
          type="button"
          class="btn btn-card btn-card-accent"
          data-contribute-subject="${escapeHtml(m.subject)}"
          data-contribute-category="Datas, cidades ou correção"
          data-contribute-hint="${escapeHtml(m.hint)}"
        >
          Tenho uma pista sobre isso
        </button>
      </article>
    `
      )
      .join("");
  }

  // Detail Modal
  function openDetailModal(personId) {
    const p = DATA.people[personId];
    if (!p) return;

    detailRelation.textContent = p.relation || "Pessoa na árvore";
    detailName.textContent = p.name;

    const facts = [];
    if (p.dates) facts.push(`<li><strong>Datas:</strong> ${escapeHtml(p.dates)}</li>`);
    if (p.place) facts.push(`<li><strong>Locais:</strong> ${escapeHtml(p.place)}</li>`);
    (p.facts || []).forEach((f) => {
      facts.push(`<li><strong>${escapeHtml(f.label)}:</strong> ${escapeHtml(f.value)}</li>`);
    });
    if (p.siblings && p.siblings.length) {
      facts.push(
        `<li><strong>Irmãos / Pistas laterais:</strong> ${p.siblings
          .map((s) => `${escapeHtml(s.name)}${s.note ? ` (${escapeHtml(s.note)})` : ""}`)
          .join(", ")}</li>`
      );
    }

    detailBody.innerHTML = `
      ${facts.length ? `<ul class="detail-list">${facts.join("")}</ul>` : ""}
      ${p.note ? `<div class="detail-box detail-box-note">${escapeHtml(p.note)}</div>` : ""}
      ${
        p.missing
          ? `<div class="detail-box detail-box-missing"><strong>O que falta descobrir:</strong> ${escapeHtml(p.missing)}</div>`
          : ""
      }
      <div class="detail-actions">
        <button
          type="button"
          class="btn btn-card"
          data-contribute-subject="Pais ou avós de ${escapeHtml(p.name)}"
          data-contribute-category="Pra cima (pais ou avós)"
          data-contribute-hint="Quem eram os pais ou avós de ${escapeHtml(p.name)}?"
        >
          ↑ Adicionar pais
        </button>
        <button
          type="button"
          class="btn btn-card"
          data-contribute-subject="Irmãos ou cônjuge de ${escapeHtml(p.name)}"
          data-contribute-category="Pros lados (irmãos, cônjuge ou parentes)"
          data-contribute-hint="Quem eram os irmãos, irmãs ou cônjuge de ${escapeHtml(p.name)}?"
        >
          ↔ Adicionar irmãos
        </button>
        <button
          type="button"
          class="btn btn-card btn-card-accent"
          data-contribute-subject="${escapeHtml(p.name)}"
          data-contribute-category="Datas, cidades ou correção"
          data-contribute-hint="${escapeHtml(p.missing || `Envie datas, cidades, fotos ou histórias sobre ${p.name}.`)}"
        >
          ✎ Completar dados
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

  // Contribute Modal
  function buildMessage() {
    const subject = subjectInput.value.trim() || "(não informado)";
    const sender = senderNameInput.value.trim() || "(seu nome)";
    const rel = senderRelInput.value.trim();
    const category = categorySelect.value;
    const details = detailsInput.value.trim() || "(escreva os detalhes acima)";
    const hasDoc = hasDocCheckbox.checked;

    const lines = [
      "🌳 *Contribuição para a Árvore da Família*",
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
    modalTitle.textContent = subject ? subject : "Enviar pessoa ou história";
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
      formError.textContent = "Coloque seu nome para sabermos quem mandou.";
      formError.hidden = false;
      senderNameInput.focus();
      return false;
    }
    if (!detailsInput.value.trim()) {
      formError.textContent = "Escreva o que você sabe ou lembra antes de enviar.";
      formError.hidden = false;
      detailsInput.focus();
      return false;
    }
    formError.hidden = true;
    return true;
  }

  // Drag-to-pan on tree viewport
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let scrollLeftStart = 0;
  let scrollTopStart = 0;

  treeViewport.addEventListener("mousedown", (e) => {
    if (e.target.closest("button, a, input")) return;
    isDragging = true;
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
    e.preventDefault();
    const x = e.pageX - treeViewport.offsetLeft;
    const y = e.pageY - treeViewport.offsetTop;
    treeViewport.scrollLeft = scrollLeftStart - (x - startX);
    treeViewport.scrollTop = scrollTopStart - (y - startY);
  });

  // Global click delegation
  document.addEventListener("click", async (ev) => {
    const toggleBtn = ev.target.closest("[data-toggle-expand]");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-toggle-expand");
      if (state.expanded.has(id)) {
        state.expanded.delete(id);
      } else {
        state.expanded.add(id);
      }
      renderTree();
      return;
    }

    const detailBtn = ev.target.closest("[data-open-detail]");
    if (detailBtn) {
      openDetailModal(detailBtn.getAttribute("data-open-detail"));
      return;
    }

    const contribBtn = ev.target.closest("[data-contribute-subject]");
    if (contribBtn) {
      openContributeModal({
        subject: contribBtn.getAttribute("data-contribute-subject") || "",
        category: contribBtn.getAttribute("data-contribute-category") || "Datas, cidades ou correção",
        hint: contribBtn.getAttribute("data-contribute-hint") || ""
      });
      return;
    }

    const copyUrlBtn = ev.target.closest("[data-copy-url]");
    if (copyUrlBtn) {
      const url = copyUrlBtn.getAttribute("data-copy-url");
      try {
        await navigator.clipboard.writeText(url);
        copyUrlBtn.textContent = "Copiado!";
        setTimeout(() => (copyUrlBtn.textContent = "Copiar"), 1500);
      } catch (_) {}
    }
  });

  // Toolbar controls
  zoomOutBtn.addEventListener("click", () => {
    state.zoom = Math.max(0.6, +(state.zoom - 0.1).toFixed(2));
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
      hint: "Conte quem é a pessoa (irmão, tio, primo, cônjuge ou antepassado) e como ela se liga à família."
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

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (!modalBackdrop.hidden) closeContributeModal();
      else if (!detailModal.hidden) closeDetailModal();
    }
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
      : `Abrindo WhatsApp! Escolha o contato de ${CONFIG.coordinatorName} para enviar.`;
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
      actionFeedback.textContent = "Texto copiado! Agora é só colar no WhatsApp.";
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      actionFeedback.textContent = "Texto copiado! Agora é só colar no WhatsApp.";
    }
  });

  // Init
  renderHeader();
  renderTree();
  renderMissions();
  centerTree();
})();
