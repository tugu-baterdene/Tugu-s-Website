const projects = [
  {
    title: "Hoos Connected Pairing Platform",
    description:
      "A website for Hoos Connected that supports setting up pairings and organizing people into intentional connections.",
    tags: ["Pairing Logic", "Databases", "Community"],
    initial: "H",
    color: "linear-gradient(135deg, #0f766e 0%, #18212f 100%)",
    links: [
      { label: "Repo", href: "https://github.com/tugu-baterdene/Hoos-Connected-Pairings" },
    ],
  },
  {
    title: "Roommate Connecting App",
    description:
      "An app concept for helping people find compatible roommates through preferences, profiles, and structured matching.",
    tags: ["Matching", "Profiles", "UX"],
    initial: "R",
    color: "linear-gradient(135deg, #b85b74 0%, #36213e 100%)",
    links: [
      { label: "Repo", href: "https://github.com/tugu-baterdene/database_project" },
    ],
  },
  {
    title: "Charlottesville Ride Connector",
    description:
      "A website for connecting people with riders in the Charlottesville area, focused on coordination and local access.",
    tags: ["Location", "Coordination", "Web"],
    initial: "C",
    color: "linear-gradient(135deg, #c68b31 0%, #264653 100%)",
    links: [
      { label: "Repo", href: "https://github.com/tugu-baterdene/HoosRide" },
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
        `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`,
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
