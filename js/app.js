function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".module-section").forEach(sec => {
    sec.classList.toggle("active", sec.id === `section-${tabName}`);
  });
}

function findPeerForSkill(skillTag) {
  switchTab("skills");
  const searchInput = document.getElementById("search-skill");
  searchInput.value = skillTag;

  const banner = document.getElementById("bridge-banner");
  const bannerText = document.getElementById("bridge-banner-text");
  bannerText.innerHTML = `Filtered SkillSwap for deadline skill: <strong>${skillTag}</strong>`;
  banner.classList.remove("hidden");

  renderSkills();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("tab-deadlines").addEventListener("click", () => switchTab("deadlines"));
  document.getElementById("tab-skills").addEventListener("click", () => switchTab("skills"));

  const dlForm = document.getElementById("deadline-form");
  document.getElementById("toggle-deadline-form").addEventListener("click", () => dlForm.classList.toggle("hidden"));
  document.getElementById("cancel-deadline-form").addEventListener("click", () => dlForm.classList.add("hidden"));

  dlForm.addEventListener("submit", e => {
    e.preventDefault();
    const list = getDeadlines();
    list.push({
      id: "dl-" + Date.now(),
      title: document.getElementById("dl-title").value.trim(),
      subject: document.getElementById("dl-subject").value,
      type: document.getElementById("dl-type").value,
      dueDate: document.getElementById("dl-date").value,
      skill: document.getElementById("dl-skill").value.trim(),
      completed: false
    });
    saveDeadlines(list);
    dlForm.reset();
    dlForm.classList.add("hidden");
    renderDeadlines();
  });

  const skForm = document.getElementById("skill-form");
  document.getElementById("toggle-skill-form").addEventListener("click", () => skForm.classList.toggle("hidden"));
  document.getElementById("cancel-skill-form").addEventListener("click", () => skForm.classList.add("hidden"));

  skForm.addEventListener("submit", e => {
    e.preventDefault();
    const list = getSkills();
    list.unshift({
      id: "sk-" + Date.now(),
      name: document.getElementById("sk-name").value.trim(),
      mode: document.getElementById("sk-mode").value,
      offer: document.getElementById("sk-offer").value.trim(),
      want: document.getElementById("sk-want").value.trim(),
      note: document.getElementById("sk-note").value.trim(),
      requested: false
    });
    saveSkills(list);
    skForm.reset();
    skForm.classList.add("hidden");
    renderSkills();
  });

  document.getElementById("filter-subject").addEventListener("change", renderDeadlines);
  document.getElementById("filter-urgency").addEventListener("change", renderDeadlines);
  document.getElementById("search-skill").addEventListener("input", renderSkills);
  document.getElementById("filter-post-type").addEventListener("change", renderSkills);

  document.getElementById("clear-skill-filter").addEventListener("click", () => {
    document.getElementById("search-skill").value = "";
    document.getElementById("bridge-banner").classList.add("hidden");
    renderSkills();
  });

  renderDeadlines();
  renderSkills();
});