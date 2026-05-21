const projects = [
  {
    title: "Portfolio Website",
    description:
      "A responsive personal website for presenting projects, technical focus areas, and contact links in one polished place.",
    tags: ["HTML", "CSS", "JavaScript"],
    initial: "P",
    color: "linear-gradient(135deg, #0f766e 0%, #18212f 100%)",
    links: [
      { label: "Live", href: "#" },
      { label: "Code", href: "#" },
    ],
  },
  {
    title: "Algorithm Visualizer",
    description:
      "An interactive learning tool that animates sorting and pathfinding concepts with controls for speed and data size.",
    tags: ["React", "Data Structures", "UI"],
    initial: "A",
    color: "linear-gradient(135deg, #b85b74 0%, #36213e 100%)",
    links: [
      { label: "Demo", href: "#" },
      { label: "Repo", href: "#" },
    ],
  },
  {
    title: "Task Automation Hub",
    description:
      "A small dashboard concept for organizing recurring workflows, status checks, and notes around daily development work.",
    tags: ["Node.js", "APIs", "Product"],
    initial: "T",
    color: "linear-gradient(135deg, #c68b31 0%, #264653 100%)",
    links: [
      { label: "Case Study", href: "#" },
      { label: "Repo", href: "#" },
    ],
  },
];

const projectGrid = document.querySelector("#projectGrid");
const header = document.querySelector(".site-header");

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.style.setProperty("--card-bg", project.color);

  const links = project.links
    .map(
      (link) =>
        `<a href="${link.href}" ${link.href === "#" ? "" : 'target="_blank" rel="noreferrer"'}>${link.label}</a>`,
    )
    .join("");

  card.innerHTML = `
    <div class="project-visual" aria-hidden="true">
      <span>${project.initial}</span>
    </div>
    <div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <ul class="tag-list">
        ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
      </ul>
    </div>
    <div class="project-links">
      ${links}
    </div>
  `;

  return card;
}

projects.forEach((project) => {
  projectGrid.appendChild(createProjectCard(project));
});

document.querySelector("#year").textContent = new Date().getFullYear();

function syncHeaderElevation() {
  header.dataset.elevated = window.scrollY > 12 ? "true" : "false";
}

syncHeaderElevation();
window.addEventListener("scroll", syncHeaderElevation, { passive: true });
