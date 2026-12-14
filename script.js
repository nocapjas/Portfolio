(() => {
  "use strict";
  const config = window.PORTFOLIO || {};
  const projects = window.PROJECTS || [];
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const escapeHTML = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[char])
    );
  const safeURL = (value) => {
    if (!value || !String(value).trim()) return null;
    try {
      const url = new URL(value, window.location.href);
      if (["https:", "http:"].includes(url.protocol)) return url.href;
      if (
        window.location.protocol === "file:" &&
        url.protocol === "file:" &&
        !String(value).includes(":")
      )
        return url.href;
    } catch (_) {
      /* Missing or invalid configuration is left inactive. */
    }
    return null;
  };
  const externalLink = (url, label) =>
    `<a class="button" href="${escapeHTML(
      url
    )}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;
  document.querySelectorAll("[data-name]").forEach((node) => {
    node.textContent = config.name || "Jasmine";
  });
  document.querySelectorAll("[data-certification]").forEach((node) => {
    node.textContent = config.certificationStatus || "Planned certification";
  });
  const headshot = document.getElementById("headshot");
  if (headshot && safeURL(config.headshot)) {
    headshot.src = safeURL(config.headshot);
    headshot.alt = `Portrait of ${config.name || "Jasmine Madora-Rivas"}`;
    headshot.hidden = false;
    headshot.addEventListener("error", () => {
      headshot.hidden = true;
    });
  }

  const skillButtons = [...document.querySelectorAll(".skill-bubble")];
  skillButtons.forEach((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    button.addEventListener("click", () => {
      const shouldOpen = panel.hidden;
      skillButtons.forEach((other) => {
        const otherPanel = document.getElementById(
          other.getAttribute("aria-controls")
        );
        if (otherPanel) otherPanel.hidden = true;
        other.setAttribute("aria-expanded", "false");
      });
      panel.hidden = !shouldOpen;
      button.setAttribute("aria-expanded", String(shouldOpen));
    });
  });

  function card(project) {
    return `<article class="project-card">
    <button class="card-image" type="button" data-project="${
      project.id
    }" aria-label="Explore ${escapeHTML(project.name)}">
    <img src="assets/${project.image}" alt="${escapeHTML(
      project.name
    )} concept illustration" width="800" height="520" loading="lazy">
    </button>
    <div class="card-content">
    <p class="eyebrow">${escapeHTML(project.category)}</p>
    <h3>${escapeHTML(project.name)}</h3>
    <div>
    <span class="badge">${escapeHTML(project.tag)}</span>
    </div>
    <p>${escapeHTML(project.short)}</p>
    <p class="project-role"> <strong>My role:</strong> ${escapeHTML(project.role)}</p>
    <button class="text-link" type="button" data-project="${
      project.id
    }">Explore project <span aria-hidden="true">↗</span></button>
    </div>
    </article>`;
  }
  const carousel = document.getElementById("project-carousel");
  if (carousel) {
    carousel.innerHTML = ["paira", "mente", "milo", "crescia"]
      .map((id) => card(projects.find((project) => project.id === id)))
      .join("");
    document.querySelectorAll("[data-scroll]").forEach((button) =>
      button.addEventListener("click", () => {
        const width =
          carousel.querySelector(".project-card").getBoundingClientRect()
            .width + 24;
        carousel.scrollBy({
          left: Number(button.dataset.scroll) * width,
          behavior: reducedMotion ? "instant" : "smooth",
        });
      })
    );
    carousel.addEventListener("keydown", (event) => {
      if (
        event.target !== carousel ||
        !["ArrowLeft", "ArrowRight"].includes(event.key)
      )
        return;
      event.preventDefault();
      carousel.scrollBy({
        left: event.key === "ArrowRight" ? 320 : -320,
        behavior: reducedMotion ? "instant" : "smooth",
      });
    });
  }
  const grid = document.getElementById("projects-grid");
  function renderGrid(filter = "all") {
    if (!grid) return;
    const shown = projects.filter(
      (project) =>
        filter === "all" ||
        (filter === "team" && ["mente", "milo"].includes(project.id)) ||
        (filter === "concept" && project.tag === "App concept") ||
        (filter === "personal" && project.id === "portfolio")
    );
    grid.innerHTML = shown.map(card).join("");
    document.getElementById(
      "filter-status"
    ).textContent = `${shown.length} projects shown.`;
  }
  renderGrid();
  document.querySelectorAll("[data-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      document
        .querySelectorAll("[data-filter]")
        .forEach((other) =>
          other.setAttribute("aria-pressed", String(other === button))
        );
      renderGrid(button.dataset.filter);
    })
  );

  const projectDialog = document.getElementById("project-dialog");
  const projectContent = document.getElementById("project-dialog-content");
  let modalTrigger = null;
  let hashBeforeProject = "";
  let projectChangedHash = false;
  function syncScrollLock() {
    document.body.classList.toggle(
      "modal-open",
      Boolean(document.querySelector("dialog[open]"))
    );
  }
  function showProject(id, trigger = null, changeHash = true) {
    const project = projects.find((item) => item.id === id);
    if (!project || !projectDialog) return;
    modalTrigger = trigger;
    const blocks = [
      ["The project", project.overview],
      ["My contribution", project.contribution],
      ["The original vision", project.vision],
      ["Current stage", project.status],
      ["What comes next", project.next],
    ];
    const repo =
      project.id === "mente" ? safeURL(config.menteRepository) : null;
    projectContent.innerHTML = `<p class="eyebrow">${escapeHTML(
      project.category
    )}</p><h2 id="project-dialog-title">${escapeHTML(
      project.name
    )}</h2><span class="badge">${escapeHTML(
      project.tag
    )}</span><span class="badge">${escapeHTML(
      project.role
    )}</span><figure class="dialog-figure"><img src="assets/${
      project.image
    }" alt="${escapeHTML(
      project.name
    )} concept illustration" width="800" height="520"><figcaption>Concept illustration · not a screenshot of a completed product</figcaption></figure>${blocks
      .map(
        ([title, text]) =>
          `<section class="detail-block"><h3>${title}</h3><p>${escapeHTML(
            text
          )}</p></section>`
      )
      .join("")}<div class="detail-skills">${project.skills
      .map((skill) => `<span class="badge">${escapeHTML(skill)}</span>`)
      .join("")}</div>${
      repo ? externalLink(repo, "View team repository") : ""
    }${
      project.id === "mente" && !repo
        ? '<p class="setup-note">Team repository link will be added after it is verified.</p>'
        : ""
    }<p class="credits">Team size and real project artifacts will be added when confirmed.</p>`;
    if (!projectDialog.open) {
      hashBeforeProject = window.location.hash;
      projectDialog.showModal();
    }
    if (changeHash) {
      try {
        history.replaceState(null, "", `#project-${id}`);
        projectChangedHash = true;
      } catch (_) {
        /* Local preview still works without URL updates. */
      }
    }
    projectDialog.scrollTop = 0;
    syncScrollLock();
  }
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project]");
    if (trigger) showProject(trigger.dataset.project, trigger);
  });
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog
      .querySelector("[data-close]")
      .addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
        dialog.close();
    });
    dialog.addEventListener("close", () => {
      syncScrollLock();
      if (dialog === projectDialog && projectChangedHash) {
        try {
          history.replaceState(
            null,
            "",
            window.location.pathname +
              window.location.search +
              (hashBeforeProject.startsWith("#project-")
                ? ""
                : hashBeforeProject)
          );
        } catch (_) {}
        projectChangedHash = false;
      }
      if (modalTrigger && modalTrigger.isConnected)
        modalTrigger.focus({ preventScroll: true });
      modalTrigger = null;
    });
  });
  const resumeDialog = document.getElementById("resume-dialog");
  document.querySelectorAll("[data-resume]").forEach((button) =>
    button.addEventListener("click", () => {
      modalTrigger = button;
      const url = safeURL(config.resume);
      document.getElementById("resume-content").innerHTML = url
        ? `<p>A snapshot of my education, experience, and projects.</p><iframe class="resume-frame" src="${escapeHTML(
            url
          )}" title="Résumé PDF preview"></iframe><p>If the preview is unavailable, open the PDF below.</p>${externalLink(
            url,
            "Open résumé PDF"
          )} <a class="text-link" href="${escapeHTML(
            url
          )}" download>Download PDF ↓</a>`
        : `<p class="setup-note">The final résumé PDF has not been added yet. This is a portfolio summary, not a completed résumé.</p><div class="resume-preview"><h3>${escapeHTML(
            config.name || "Jasmine"
          )}</h3><p>Computer Science student · Seattle Pacific University<br>Data Analytics minor · Expected June 2027</p><h3>Projects</h3><ul><li>Mente Learning: original concept and Chrome extension proposal; implemented by teammates.</li><li>MILO: speech and audio research for a team project in development.</li><li>Paira Vêtement and Crescia: personal app concepts.</li><li>Portfolio website: development practice with AI assistance.</li></ul><h3>Experience</h3><p>Amazon · Seattle Public Schools · Boys & Girls Club South Puget Sound</p></div><p>Add your PDF path to <code>resume</code> in <code>config.js</code> to enable the preview and download.</p>`;
      resumeDialog.showModal();
      syncScrollLock();
    })
  );
  function openFromHash() {
    if (window.location.hash.startsWith("#project-"))
      showProject(window.location.hash.slice(9), null, false);
  }
  openFromHash();
  window.addEventListener("hashchange", () => {
    if (window.location.hash.startsWith("#project-")) openFromHash();
    else if (projectDialog.open) projectDialog.close();
  });

  const links = document.getElementById("contact-links");
  if (links) {
    const contacts = [];
    if (config.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email))
      contacts.push({
        label: "Email",
        icon: "@",
        url: `mailto:${config.email}`,
      });
    if (safeURL(config.linkedin))
      contacts.push({
        label: "LinkedIn",
        icon: "in",
        url: safeURL(config.linkedin),
      });
    if (safeURL(config.github))
      contacts.push({
        label: "GitHub",
        icon: "⌘",
        url: safeURL(config.github),
      });
    links.innerHTML = contacts
      .map(
        (item) =>
          `<a class="contact-row" href="${escapeHTML(item.url)}" ${
            item.label === "Email"
              ? ""
              : 'target="_blank" rel="noopener noreferrer"'
          }><span class="contact-icon" aria-hidden="true">${item.icon}</span>${
            item.label
          }<span aria-hidden="true">↗</span></a>`
      )
      .join("");
    document.getElementById("contact-empty").hidden = contacts.length === 3;
  }
})();
