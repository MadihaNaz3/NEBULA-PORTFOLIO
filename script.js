
/* =================================
   NEBULA - MADIHA NAZ
   Interactive Portfolio JavaScript
================================= */

// 1. LOADING SCREEN

// 1. LOADING SCREEN

document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");

    if (!loader) return;

    const hideLoader = () => {
        loader.classList.add("hide");
    };

    setTimeout(hideLoader, 800);
    setTimeout(hideLoader, 5000);
});


// 2. MOBILE NAVBAR

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


// 3. SKILLS DATA

const skills = [
    { name: "HTML", icon: "code" },
    { name: "CSS", icon: "palette" },
    { name: "JavaScript", icon: "file-code" },
    { name: "Bootstrap", icon: "layers" },
    { name: "WordPress", icon: "globe" },
    { name: "jQuery", icon: "code-xml" },
    { name: "Figma", icon: "figma" },
    { name: "GitHub", icon: "github" },
    { name: "MS Office", icon: "file-text" },
    { name: "SDLC", icon: "workflow" },
    { name: "UI/UX Design", icon: "pen-tool" }
];

const skillsGrid = document.getElementById("skillsGrid");
let Skills = JSON.parse(localStorage.getItem("nebulaSkills")) || [];

function displaySkills() {
    skillsGrid.innerHTML = "";

    skills.forEach(skill => {
        const card = document.createElement("div");

        card.className = "skill-card";

        const icon = document.createElement("i");
        icon.setAttribute("data-lucide", skill.icon || "code");

        const heading = document.createElement("h3");
        heading.textContent = skill.name;

        card.append(icon, heading);
        skillsGrid.appendChild(card);
    });

    if (window.lucide) {
        lucide.createIcons();
    }
}

displaySkills();


// 4. PROJECTS DATA
let projects = JSON.parse(localStorage.getItem("nebulaProjects")) || [ 
    {
        name: "Mountain Tourism Website",
        description: "A beautiful mountain tourism website with scenic destinations.",
        tech: "HTML • CSS • JavaScript",
        github: " https://madihanaz3.github.io/MOUNTAIN-WEBSITE/",
        demo: ""
    },
    {
        name: "Mountain Project",
        description: "A creative mountain themed web design project.",
        tech: "HTML • CSS",
        github: "https://madihanaz3.github.io/mountain-/",
        demo: ""
    },
    {
        name: "Alpine Ascents",
        description: "An adventure inspired mountain website.",
        tech: "HTML • CSS • JavaScript",
        github: "https://madihanaz3.github.io/ALPHINE-ASCENTS/",
        demo: ""
    },
    {
        name: "Sweets Website",
        description: "A sweet and delightful website showcasing desserts.",
        tech: "HTML • CSS • JavaScript",
        github: " https://madihanaz3.github.io/sweets-website/",
        demo: ""
    },
    {
        name: "Personal Portfolio",
        description: "My personal creative portfolio with glassmorphism design.",
        tech: "HTML • CSS • JavaScript",
        github: " https://madihanaz3.github.io/portfoilo-website/",
        demo: ""
    }
];
// Save original projects for Admin Panel
if (!localStorage.getItem("nebulaProjects")) {
    localStorage.setItem(
        "nebulaProjects",
        JSON.stringify(projects)
    );
}

const projectsGrid = document.getElementById("projectsGrid");


function displayProjects() {

    // Always load latest projects from Admin Panel
    projects = JSON.parse(
        localStorage.getItem("nebulaProjects")
    ) || projects;

    projectsGrid.innerHTML = "";
if (!projects.some(p => p.id === "nebula-admin")) {
   
}
  const displayProjectsList = projects;
displayProjectsList.forEach((project, index) => {

        const card = document.createElement("article");
        const image = document.createElement("img");

const imageFiles = [
    "Mountain Tourism website.png",
    "Mountain project.png",
    "Alpine Ascents.png",
    "sweets website.png",
    "personal portfolio website.png"
];

image.src = `assets/images/${imageFiles[index]}`;
image.alt = project.name;
image.className = "project-image";

image.loading = "lazy";
image.decoding = "async";

        card.className = "project-card";

        const number = document.createElement("span");
        number.className = "project-number";
        number.textContent = `PROJECT / 0${index + 1}`;

        const title = document.createElement("h3");
        title.textContent = project.name;

        const description = document.createElement("p");
        description.textContent = project.description || "";

        const tech = document.createElement("div");
        tech.className = "project-tech";
        tech.textContent = project.tech || "";

        const links = document.createElement("div");
        links.className = "project-links";

        if (project.github) {
            const githubLink = document.createElement("a");
            githubLink.href = project.github;
            githubLink.target = "_blank";
            githubLink.rel = "noopener noreferrer";
            githubLink.textContent = "View Source Code ↗";
            links.appendChild(githubLink);
        }

        if (project.demo) {
            const demoLink = document.createElement("a");
            demoLink.href = project.demo;
            demoLink.target = "_blank";
            demoLink.rel = "noopener noreferrer";
            demoLink.textContent = "VIEW LIVE WEBSITE ↗";
demoLink.className = "live-website-btn";
            links.appendChild(demoLink);
        }

        card.append(image, number, title, description, tech, links);
        projectsGrid.appendChild(card);
    });
}

displayProjects();



// 5. CUSTOM CURSOR GLOW

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (event) => {
        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
    });
}


// 6. ACTIVE NAVBAR ON SCROLL

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// 7. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, .glass-panel, .skill-card, .project-card, .service-card"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 8. FOOTER YEAR

const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.textContent =
        `Designed & Built by Madiha Naz © ${new Date().getFullYear()}`;
}


// 9. REDUCED MOTION SUPPORT

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.style.scrollBehavior = "auto";
}
