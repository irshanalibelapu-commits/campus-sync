const DEADLINE_KEY = "campussync_deadlines_v1";

function offsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

const DEFAULT_DEADLINES = [
  {
    id: "dl-1",
    title: "Git Lab Record (Experiments 1-12)",
    subject: "Git & Version Control",
    type: "Lab Record",
    dueDate: offsetDate(1),
    skill: "Git",
    completed: false
  },
  {
    id: "dl-2",
    title: "Binary Search Tree Implementation",
    subject: "Data Structures",
    type: "Assignment",
    dueDate: offsetDate(4),
    skill: "Python",
    completed: false
  },
  {
    id: "dl-3",
    title: "ER Diagram & Normalization Schema",
    subject: "DBMS",
    type: "Mini-Project",
    dueDate: offsetDate(8),
    skill: "SQL",
    completed: false
  }
];

function getDeadlines() {
  const stored = localStorage.getItem(DEADLINE_KEY);
  if (!stored) {
    localStorage.setItem(DEADLINE_KEY, JSON.stringify(DEFAULT_DEADLINES));
    return [...DEFAULT_DEADLINES];
  }
  return JSON.parse(stored);
}

function saveDeadlines(list) {
  localStorage.setItem(DEADLINE_KEY, JSON.stringify(list));
}

function getDaysLeft(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

function renderDeadlines() {
  const grid = document.getElementById("deadlines-grid");
  const subjectFilter = document.getElementById("filter-subject").value;
  const urgencyFilter = document.getElementById("filter-urgency").value;
  const deadlines = getDeadlines();

  const pendingCount = deadlines.filter(d => !d.completed).length;
  const urgentCount = deadlines.filter(d => !d.completed && getDaysLeft(d.dueDate) <= 2).length;
  document.getElementById("stat-pending").textContent = `${pendingCount} Pending`;
  document.getElementById("stat-urgent").textContent = `${urgentCount} Urgent (<=48h)`;

  const filtered = deadlines
    .filter(item => subjectFilter === "ALL" || item.subject === subjectFilter)
    .filter(item => {
      const days = getDaysLeft(item.dueDate);
      if (urgencyFilter === "URGENT") return !item.completed && days <= 2;
      if (urgencyFilter === "PENDING") return !item.completed;
      if (urgencyFilter === "COMPLETED") return item.completed;
      return true;
    })
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p class="meta-text">No deadlines match the selected filter.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const days = getDaysLeft(item.dueDate);
    let statusBadge = `<span class="badge upcoming">Due in ${days}d (${item.dueDate})</span>`;
    if (item.completed) {
      statusBadge = `<span class="badge done">Completed</span>`;
    } else if (days < 0) {
      statusBadge = `<span class="badge urgent">Overdue (${item.dueDate})</span>`;
    } else if (days <= 2) {
      statusBadge = `<span class="badge urgent">Urgent: ${days === 0 ? "Due Today" : days === 1 ? "Due Tomorrow" : "Due in 2d"}</span>`;
    }

    return `
      <article class="card item-card ${item.completed ? "completed" : ""}">
        <div>
          <div class="card-header">
            <span class="badge subject">${item.subject}</span>
            ${statusBadge}
          </div>
          <h4 class="card-title">${item.title}</h4>
          <p class="meta-text">Type: ${item.type} &bull; Skill Tag: <strong>${item.skill}</strong></p>
        </div>
        <div class="card-footer">
          <label class="meta-text">
            <input type="checkbox" ${item.completed ? "checked" : ""} onchange="toggleDeadline('${item.id}')" />
            Done
          </label>
          <div>
            <button class="btn small bridge" onclick="findPeerForSkill('${item.skill}')">Need Help? Find Peer</button>
            <button class="btn small ghost" onclick="deleteDeadline('${item.id}')">&times;</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function toggleDeadline(id) {
  const list = getDeadlines().map(d => (d.id === id ? { ...d, completed: !d.completed } : d));
  saveDeadlines(list);
  renderDeadlines();
}

function deleteDeadline(id) {
  const list = getDeadlines().filter(d => d.id !== id);
  saveDeadlines(list);
  renderDeadlines();
}