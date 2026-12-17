
// NEBULA PORTFOLIO ADMIN PANEL

// Load saved data
let projects = JSON.parse(localStorage.getItem("nebulaProjects")) || [];
let skills = JSON.parse(localStorage.getItem("nebulaSkills")) || [];

// Save data
function saveData() {
    localStorage.setItem("nebulaProjects", JSON.stringify(projects));
    localStorage.setItem("nebulaSkills", JSON.stringify(skills));
}

// Update dashboard
function updateDashboard() {
    document.getElementById("projectCount").textContent = projects.length;
    document.getElementById("skillCount").textContent = skills.length;

    renderProjects();
    renderSkills();
}

// Add project
function addProject() {
    const name = prompt("Enter project name:");
    if (!name || !name.trim()) return;

    const description = prompt("Enter project description:");
    if (description === null) return;

    const tech = prompt("Enter technologies (HTML, CSS, JS):") || "";
    const github = prompt("Enter GitHub link:") || "";
    const demo = prompt("Enter Live Demo link:") || "";

    projects.push({
        id: Date.now(),
        name: name.trim(),
        description: description.trim(),
        tech: tech.trim(),
        github: github.trim(),
        demo: demo.trim()
    });

    saveData();
    updateDashboard();

    alert("Project added successfully!");
}

// Render projects
function renderProjects() {
    const list = document.getElementById("projectList");
    list.innerHTML = "";

    const button = document.createElement("button");
    button.textContent = "+ Add New Project";
    button.className = "admin-action-btn";
    button.onclick = addProject;
    list.appendChild(button);

    projects.forEach((project) => {
        const item = document.createElement("div");
        item.className = "admin-item";

        const title = document.createElement("strong");
        title.textContent = project.name;

        const description = document.createElement("p");
        description.textContent = project.description;

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editProject(project.id);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.onclick = () => deleteProject(project.id);

        item.append(title, description, edit, remove);
        list.appendChild(item);
    });
}

// Edit project

function editProject(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;

    const name = prompt("Update project name:", project.name);
    if (!name || !name.trim()) return;

    const description = prompt("Update description:", project.description);
    if (description === null) return;

    const tech = prompt("Update technologies:", project.tech || "");
    if (tech === null) return;

    const github = prompt("Update GitHub link:", project.github || "");
    if (github === null) return;

    const demo = prompt("Update Live Demo link:", project.demo || "");
    if (demo === null) return;

    project.name = name.trim();
    project.description = description.trim();
    project.tech = tech.trim();
    project.github = github.trim();
    project.demo = demo.trim();

    saveData();
    updateDashboard();

    alert("Project updated successfully!");
}

// Delete project
function deleteProject(id) {
    if (!confirm("Delete this project?")) return;

    projects = projects.filter(p => p.id !== id);

    saveData();
    updateDashboard();
}

// Add skill
function addSkill() {
    const name = prompt("Enter skill name:");
    if (!name || !name.trim()) return;

    skills.push({
        id: Date.now(),
        name: name.trim()
    });

    saveData();
    updateDashboard();
    alert("Skill added successfully!");
}

// Render skills
function renderSkills() {
    const list = document.getElementById("skillList");
    list.innerHTML = "";

    const button = document.createElement("button");
    button.textContent = "+ Add New Skill";
    button.className = "admin-action-btn";
    button.onclick = addSkill;
    list.appendChild(button);

    skills.forEach((skill) => {
        const item = document.createElement("div");
        item.className = "admin-item";

        const title = document.createElement("strong");
        title.textContent = skill.name;

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editSkill(skill.id);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.onclick = () => deleteSkill(skill.id);

        item.append(title, edit, remove);
        list.appendChild(item);
    });
}

// Edit skill
function editSkill(id) {
    const skill = skills.find(s => s.id === id);
    if (!skill) return;

    const name = prompt("Update skill name:", skill.name);
    if (!name || !name.trim()) return;

    skill.name = name.trim();

    saveData();
    updateDashboard();
}

// Delete skill
function deleteSkill(id) {
    if (!confirm("Delete this skill?")) return;

    skills = skills.filter(s => s.id !== id);

    saveData();
    updateDashboard();
}

// Add styling for buttons and items
const adminStyle = document.createElement("style");
adminStyle.textContent = `
.admin-action-btn {
    background: #35d6ad;
    color: #082019;
    border: none;
    padding: 12px 20px;
    border-radius: 9px;
    font-weight: bold;
    cursor: pointer;
    margin-bottom: 20px;
}

.admin-item {
    background: #0d211a;
    border: 1px solid #294b3e;
    padding: 18px;
    border-radius: 12px;
    margin: 12px 0;
}

.admin-item strong {
    display: block;
    margin-bottom: 10px;
}

.admin-item p {
    margin-bottom: 12px;
}

.admin-item button {
    padding: 8px 15px;
    margin-right: 8px;
    border: none;
    border-radius: 7px;
    cursor: pointer;
    background: #35d6ad;
    color: #082019;
    font-weight: bold;
}

.admin-item button:last-child {
    background: #e45b68;
    color: white;
}
`;
document.head.appendChild(adminStyle);

// Start dashboard
updateDashboard();
