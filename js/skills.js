const SKILLS_KEY = "campussync_skills_v1";

const DEFAULT_SKILLS = [
  {
    id: "sk-1",
    name: "Rohan Sharma (4th Sem)",
    mode: "OFFER",
    offer: "Git, GitHub, Linux CLI",
    want: "SQL & DBMS Normalization",
    note: "Available after 4:30 PM near CS Lab",
    requested: false
  },
  {
    id: "sk-2",
    name: "Ananya Rao (4th Sem)",
    mode: "OFFER",
    offer: "Python, Data Structures",
    want: "HTML/CSS & UI Design",
    note: "Can review BST & recursion code online",
    requested: false
  },
  {
    id: "sk-3",
    name: "Karthik Nair (4th Sem)",
    mode: "OFFER",
    offer: "SQL, MySQL, ER Modeling",
    want: "Java OOP Concepts",
    note: "Free during lunch break in Library",
    requested: false
  },
  {
    id: "sk-4",
    name: "Meera Menon (4th Sem)",
    mode: "REQUEST",
    offer: "Graphic Design & Canva",
    want: "Git Branching & Rebase",
    note: "Looking for help before mini-project viva",
    requested: false
  }
];

function getSkills() {
  const stored = localStorage.getItem(SKILLS_KEY);
  if (!stored) {
    localStorage.setItem(SKILLS_KEY, JSON.stringify(DEFAULT_SKILLS));
    return [...DEFAULT_SKILLS];
  }
  return JSON.parse(stored);
}

function saveSkills(list) {
  localStorage.setItem(SKILLS_KEY, JSON.stringify(list));
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  const query = document.getElementById("search-skill").value.trim().toLowerCase();
  const modeFilter = document.getElementById("filter-post-type").value;
  const skills = getSkills();

  document.getElementById("stat-peers").textContent = `${skills.length} Skill Peers`;

  const filtered = skills
    .filter(s => modeFilter === "ALL" || s.mode === modeFilter)
    .filter(s => {
      if (!query) return true;
      return (
        s.offer.toLowerCase().includes(query) ||
        s.want.toLowerCase().includes(query) ||
        s.name.toLowerCase().includes(query)
      );
    });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p class="meta-text">No peers matched that skill yet. Post a learning request above!</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="card item-card">
      <div>
        <div class="card-header">
          <span class="badge ${item.mode === "OFFER" ? "offer" : "request"}">
            ${item.mode === "OFFER" ? "Offering Skill" : "Learning Request"}
          </span>
        </div>
        <h4 class="card-title">${item.name}</h4>
        <div class="skill-tags">
          <span class="tag-pill">Teaches: ${item.offer}</span>
          <span class="tag-pill">Wants: ${item.want}</span>
        </div>
        <p class="meta-text" style="margin-top: 0.6rem;">${item.note}</p>
      </div>
      <div class="card-footer">
        <span class="meta-text">Peer Exchange</span>
        <button
          class="btn small ${item.requested ? "connected" : "primary"}"
          onclick="toggleSwapRequest('${item.id}')"
        >
          ${item.requested ? "Swap Requested" : "Propose Swap"}
        </button>
      </div>
    </article>
  `).join("");
}

function toggleSwapRequest(id) {
  const list = getSkills().map(s => (s.id === id ? { ...s, requested: !s.requested } : s));
  saveSkills(list);
  renderSkills();
}