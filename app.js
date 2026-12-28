(function () {
  const CONFIG = window.FAMILY_TREE_CONFIG;
  const DATA = window.FAMILY_TREE_DATA;
  const DRAFT_KEY = "arvore_familia_rascunho_v1";

  const state = {
    branch: "all",
    query: "",
    onlyMissing: false
  };

  // Elements
  const statsGrid = document.getElementById("statsGrid");
  const missionsGrid = document.getElementById("missionsGrid");
  const branchTabs = document.getElementById("branchTabs");
  const searchInput = document.getElementById("searchInput");
  const onlyMissingToggle = document.getElementById("onlyMissingToggle");
  const treeContainer = document.getElementById("treeContainer");
  const lastUpdatedNote = document.getElementById("lastUpdatedNote");

  // Modal elements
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
    clue: { label: "Pista a confirmar", cls: "badge-clue" },
    missing: { label: "Falta informação", cls: "badge-missing" }
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getAllPeople() {
    const list = [];
    DATA.branches.forEach((b) => {
      b.generations.forEach((g) => {
        g.people.forEach((p) => list.push({ ...p, branchId: b.id, branchName: b.shortName }));
      });
    });
    return list;
  }

  function renderStats() {
    const people = getAllPeople();
    const missingCount = DATA.missions.length;
    const branchCount = DATA.branches.length;

    statsGrid.innerHTML = `
      <div class="stat-card">
        <span class="stat-value">${people.length}</span>
        <span class="stat-label">Registros mapeados</span>
      </div>
      <div class="stat-card">
        <span class="stat-value">${missingCount}</span>
        <span class="stat-label">Perguntas em aberto</span>
      </div>
      <div class="stat-card">
        <span class="stat-value">${branchCount}</span>
        <span class="stat-label">Ramos da família</span>
      </div>
    `;

    lastUpdatedNote.textContent = `Última atualização dos dados: ${CONFIG.lastUpdated}.`;
  }

  function renderMissions() {
    missionsGrid.innerHTML = DATA.missions
      .map(
        (m) => `
      <article class="mission-card">
        <span class="mission-branch">${escapeHtml(m.branchLabel)}</span>
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.description)}</p>
        <button
          type="button"
          class="btn btn-card btn-card-accent"
          data-contribute-subject="${escapeHtml(m.subject)}"
          data-contribute-branch="${escapeHtml(m.branchLabel)}"
          data-contribute-hint="${escapeHtml(m.hint)}"
        >
          Tenho uma pista sobre isso
        </button>
      </article>
    `
      )
      .join("");
  }

  function renderBranchTabs() {
    const tabs = [{ id: "all", label: "Todos os ramos" }].concat(
      DATA.branches.map((b) => ({ id: b.id, label: b.shortName }))
    );

    branchTabs.innerHTML = tabs
      .map(
        (t) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.branch === t.id ? "true" : "false"}"
        class="tab-btn ${state.branch === t.id ? "active" : ""}"
        data-branch="${escapeHtml(t.id)}"
      >
        ${escapeHtml(t.label)}
      </button>
    `
      )
      .join("");
  }

  function personMatches(person, branch) {
    if (state.onlyMissing && !person.missing) {
      return false;
    }
    if (!state.query) {
      return true;
    }
    const q = normalizeText(state.query);
    const haystack = normalizeText(
      [
        person.name,
        person.relation,
        person.missing,
        person.note,
        branch.name,
        branch.places,
        ...(person.facts || []).map((f) => `${f.label} ${f.value}`)
      ].join(" ")
    );
    return haystack.includes(q);
  }

  function renderTree() {
    const visibleBranches = DATA.branches.filter(
      (b) => state.branch === "all" || b.id === state.branch
    );

    const htmlParts = [];

    visibleBranches.forEach((branch) => {
      const filteredGens = branch.generations
        .map((gen) => ({
          label: gen.label,
          people: gen.people.filter((p) => personMatches(p, branch))
        }))
        .filter((gen) => gen.people.length > 0);

      if (filteredGens.length === 0) return;

      const gensHtml = filteredGens
        .map(
          (gen) => `
        <div class="generation-block">
          <span class="generation-label">${escapeHtml(gen.label)}</span>
          <div class="people-grid">
            ${gen.people
              .map((person) => {
                const statusInfo = STATUS_META[person.status] || STATUS_META.confirmed;
                const hasMissing = Boolean(person.missing);
                const factsHtml = (person.facts || [])
                  .map(
                    (f) => `<li><strong>${escapeHtml(f.label)}:</strong> ${escapeHtml(f.value)}</li>`
                  )
                  .join("");

                return `
                <article class="person-card ${hasMissing ? "has-missing" : ""}">
                  <div class="person-top">
                    <div>
                      <h4 class="person-name">${escapeHtml(person.name)}</h4>
                      <p class="person-relation">${escapeHtml(person.relation)}</p>
                    </div>
                    <span class="badge ${statusInfo.cls}">${statusInfo.label}</span>
                  </div>

                  <ul class="person-facts">${factsHtml}</ul>

                  ${
                    person.note
                      ? `<div class="note-box">${escapeHtml(person.note)}</div>`
                      : ""
                  }

                  ${
                    hasMissing
                      ? `<div class="missing-box"><strong>O que falta descobrir</strong>${escapeHtml(person.missing)}</div>`
                      : ""
                  }

                  <div class="person-footer">
                    <button
                      type="button"
                      class="btn btn-card ${hasMissing ? "btn-card-accent" : ""}"
                      data-contribute-subject="${escapeHtml(person.name)}"
                      data-contribute-branch="${escapeHtml(branch.shortName)}"
                      data-contribute-hint="${escapeHtml(person.missing || "Envie qualquer história, data, foto ou correção sobre essa pessoa.")}"
                    >
                      + Completar dados
                    </button>
                  </div>
                </article>
              `;
              })
              .join("")}
          </div>
        </div>
      `
        )
        .join("");

      htmlParts.push(`
        <section class="branch-section">
          <div class="branch-head">
            <h3>${escapeHtml(branch.name)}</h3>
            <span class="branch-places">${escapeHtml(branch.places)}</span>
          </div>
          <p class="branch-summary">${escapeHtml(branch.summary)}</p>
          ${gensHtml}
        </section>
      `);
    });

    if (htmlParts.length === 0) {
      treeContainer.innerHTML = `
        <div class="empty-state">
          <p><strong>Nenhuma pessoa encontrada com esse filtro.</strong></p>
          <p>Tente buscar por outro nome ou cidade, ou clique abaixo para adicionar essa pessoa à nossa pesquisa.</p>
          <button
            type="button"
            class="btn btn-card btn-card-accent"
            style="max-width: 300px; margin-top: 8px;"
            data-contribute-subject="${escapeHtml(state.query || "Nova pessoa na árvore")}"
            data-contribute-branch="Nova contribuição"
            data-contribute-hint="Conte quem é essa pessoa e como ela se liga à família."
          >
            + Enviar essa pessoa para a árvore
          </button>
        </div>
      `;
    } else {
      treeContainer.innerHTML = htmlParts.join("");
    }
  }

  // Modal & Message Builder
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
      `• *Enviado por:* ${sender}${rel ? ` (${rel})` : ""}`,
      `• *Tipo:* ${category}`,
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
      } catch (_) {
        // Ignora se o navegador bloquear localStorage
      }
    }
  }

  function loadSavedIdentity() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.senderName && !senderNameInput.value) {
        senderNameInput.value = saved.senderName;
      }
      if (saved.senderRel && !senderRelInput.value) {
        senderRelInput.value = saved.senderRel;
      }
    } catch (_) {
      // Ignora erro de leitura
    }
  }

  function openModal({ subject = "", branch = "Contribuição para a árvore", hint = "" } = {}) {
    modalBranchLabel.textContent = branch;
    modalTitle.textContent = subject ? `Completar: ${subject}` : "Enviar pessoa ou história";
    subjectInput.value = subject;
    detailsInput.value = "";
    hasDocCheckbox.checked = false;
    formError.hidden = true;
    actionFeedback.textContent = "";
    draftSavedBadge.hidden = true;

    if (hint) {
      modalHint.textContent = hint;
      modalHint.hidden = false;
    } else {
      modalHint.hidden = true;
    }

    if (CONFIG.googleFormUrl) {
      openFormBtn.hidden = false;
    } else {
      openFormBtn.hidden = true;
    }

    loadSavedIdentity();
    updatePreview(false);

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    (subject ? detailsInput : subjectInput).focus();
  }

  function closeModal() {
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
      formError.textContent = "Coloque seu nome para sabermos quem mandou a pista.";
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

  // Event listeners
  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-contribute-subject]");
    if (btn) {
      openModal({
        subject: btn.getAttribute("data-contribute-subject") || "",
        branch: btn.getAttribute("data-contribute-branch") || "Contribuição",
        hint: btn.getAttribute("data-contribute-hint") || ""
      });
      return;
    }

    const tab = ev.target.closest("[data-branch]");
    if (tab) {
      state.branch = tab.getAttribute("data-branch");
      renderBranchTabs();
      renderTree();
    }
  });

  openGeneralBtn.addEventListener("click", () => {
    openModal({
      subject: "",
      branch: "Nova pessoa ou história",
      hint: "Pode ser um tio, avô, irmão, apelido de família ou uma história antiga que ainda não está na árvore."
    });
  });

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (ev) => {
    if (ev.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value.trim();
    renderTree();
  });

  onlyMissingToggle.addEventListener("change", () => {
    state.onlyMissing = onlyMissingToggle.checked;
    renderTree();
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
      : `Abrindo WhatsApp! Escolha o contato de ${CONFIG.coordinatorName} para enviar a mensagem pronta.`;
  });

  openFormBtn.addEventListener("click", () => {
    if (!CONFIG.googleFormUrl) return;
    window.open(CONFIG.googleFormUrl, "_blank", "noopener,noreferrer");
  });

  copyMessageBtn.addEventListener("click", async () => {
    if (!validateForm()) return;
    const msg = buildMessage();
    try {
      await navigator.clipboard.writeText(msg);
      actionFeedback.textContent = "Texto copiado! Agora é só colar no WhatsApp e enviar.";
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      actionFeedback.textContent = "Texto copiado! Agora é só colar no WhatsApp e enviar.";
    }
  });

  // Init
  renderStats();
  renderMissions();
  renderBranchTabs();
  renderTree();
})();