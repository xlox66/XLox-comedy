
/* ==================================
   EXROX AI - MAIN JAVASCRIPT
================================== */

const $ = id => document.getElementById(id);

let currentFiles = {
  "index.html": "",
  "style.css": "",
  "script.js": ""
};

let projects = JSON.parse(localStorage.getItem("exroxProjects") || "[]");

const templates = [
  {
    name: "Business Website",
    icon: "🏢",
    description: "Professional business website with services and contact sections.",
    type: "Business"
  },
  {
    name: "Online Shopping",
    icon: "🛒",
    description: "E-commerce storefront with products and shopping interface.",
    type: "E-commerce"
  },
  {
    name: "Education Platform",
    icon: "🎓",
    description: "School, online learning and educational platform.",
    type: "Education"
  },
  {
    name: "Healthcare Website",
    icon: "🏥",
    description: "Healthcare information and appointment website.",
    type: "Healthcare"
  },
  {
    name: "Entertainment",
    icon: "🎬",
    description: "Entertainment, media and video website.",
    type: "Entertainment"
  },
  {
    name: "Portfolio",
    icon: "💼",
    description: "Personal portfolio and professional presentation.",
    type: "Portfolio"
  },
  {
    name: "Agriculture",
    icon: "🌱",
    description: "Farming, agricultural services and marketplace.",
    type: "Agriculture"
  },
  {
    name: "Finance",
    icon: "📈",
    description: "Finance and financial information dashboard.",
    type: "Finance"
  },
  {
    name: "News Website",
    icon: "📰",
    description: "News, articles and publishing platform.",
    type: "Blog"
  },
  {
    name: "Real Estate",
    icon: "🏠",
    description: "Property listings and real estate website.",
    type: "Business"
  },
  {
    name: "Technology",
    icon: "💻",
    description: "Technology company and software website.",
    type: "Business"
  },
  {
    name: "Custom Application",
    icon: "⚡",
    description: "A starting point for a custom web application.",
    type: "Custom"
  }
];

/* ==================================
   NAVIGATION
================================== */

function navigate(page) {
  document.querySelectorAll(".page").forEach(el => {
    el.classList.remove("active");
  });

  document.querySelectorAll(".nav").forEach(el => {
    el.classList.remove("active");
  });

  const target = $(page);

  if (!target) return;

  target.classList.add("active");

  const nav = document.querySelector(
    `.nav[data-page="${page}"]`
  );

  if (nav) nav.classList.add("active");

  $("pageName").textContent =
    page.charAt(0).toUpperCase() + page.slice(1);

  if (page === "projects") renderProjects();
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    navigate(button.dataset.page);
  });
});

/* ==================================
   TEMPLATE DISPLAY
================================== */

function renderTemplates() {
  $("templateGrid").innerHTML = templates.map((t, index) => `
    <div class="template-card">
      <div class="template-art">${t.icon}</div>
      <div class="template-info">
        <h3>${t.name}</h3>
        <p>${t.description}</p>
        <button class="primary-btn" onclick="useTemplate(${index})">
          Use Template
        </button>
      </div>
    </div>
  `).join("");
}

function useTemplate(index) {
  const template = templates[index];

  $("siteType").value = template.type;
  $("websitePrompt").value =
    `Create a professional ${template.name} with a beautiful responsive design, navigation, homepage, useful sections and contact information.`;

  navigate("builder");
}

/* ==================================
   WEBSITE GENERATOR
================================== */

/*
  This starter includes a local template generator.

  For genuine AI generation, connect:
  POST /api/generate

  Expected request:
  { prompt: "...", type: "Business" }

  Expected response:
  {
    "files": {
      "index.html": "...",
      "style.css": "...",
      "script.js": "..."
    }
  }
*/

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function createStarterWebsite(prompt, type) {
  const safePrompt = escapeHTML(prompt);
  const safeType = escapeHTML(type);

  return {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${safeType} Website</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
  <h2>MY WEBSITE</h2>
  <nav>
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#services">Services</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<section class="hero" id="home">
  <p>${safeType.toUpperCase()}</p>
  <h1>Welcome to Your New Website</h1>
  <p>${safePrompt}</p>
  <a class="btn" href="#services">Explore More</a>
</section>

<section id="about">
  <h2>About Us</h2>
  <p>Build your brand with a professional online presence.</p>
</section>

<section id="services">
  <h2>Our Services</h2>
  <div class="cards">
    <article><h3>Service One</h3><p>Customize this section.</p></article>
    <article><h3>Service Two</h3><p>Customize this section.</p></article>
    <article><h3>Service Three</h3><p>Customize this section.</p></article>
  </div>
</section>

<section id="contact">
  <h2>Contact Us</h2>
  <form id="contactForm">
    <input placeholder="Your name" required>
    <input type="email" placeholder="Your email" required>
    <textarea placeholder="Your message" required></textarea>
    <button type="submit">Send Message</button>
  </form>
  <p id="formMessage"></p>
</section>

<footer>
  <p>© 2026 My Website. All rights reserved.</p>
</footer>

<script src="script.js"><\/script>
</body>
</html>`,

    "style.css": `* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #222;
}
header {
  background: #101b28;
  color: white;
  padding: 20px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}
nav a {
  color: white;
  margin: 10px;
  text-decoration: none;
}
.hero {
  background: linear-gradient(120deg,#102d27,#254c78);
  color: white;
  text-align: center;
  padding: 100px 20px;
}
.hero h1 {
  font-size: clamp(32px,5vw,55px);
}
.hero p {
  line-height: 1.7;
}
.btn, button {
  display: inline-block;
  background: #18ce86;
  color: #08150e;
  border: 0;
  padding: 13px 22px;
  border-radius: 6px;
  text-decoration: none;
  cursor: pointer;
}
section:not(.hero) {
  padding: 60px 8%;
  text-align: center;
}
.cards {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}
article {
  background: #f1f4f6;
  padding: 25px;
  flex: 1;
  min-width: 180px;
  border-radius: 10px;
}
form {
  max-width: 500px;
  margin: auto;
  display: grid;
  gap: 12px;
}
input, textarea {
  padding: 13px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
textarea {
  min-height: 100px;
}
footer {
  background: #101b28;
  color: white;
  text-align: center;
  padding: 25px;
}
@media(max-width:600px) {
  header {
    flex-direction: column;
  }
  nav a {
    display: inline-block;
  }
}`,

    "script.js": `document.getElementById("contactForm")
.addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("formMessage").textContent =
    "Thank you! Connect a backend to receive messages.";
  this.reset();
});`
  };
}

async function generateWebsite() {
  const prompt = $("websitePrompt").value.trim();
  const type = $("siteType").value;
  const button = $("generateBtn");

  if (!prompt) {
    alert("Please describe the website you want to build.");
    return;
  }

  button.disabled = true;
  button.textContent = "Building...";

  try {
    /*
      Connect this endpoint to your real AI backend.
      The backend should return generated source files.
    */

    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, type })
    });

    if (!response.ok) {
      throw new Error("AI service is not connected.");
    }

    const result = await response.json();

    if (!result.files ||
        typeof result.files["index.html"] !== "string" ||
        typeof result.files["style.css"] !== "string" ||
        typeof result.files["script.js"] !== "string") {
      throw new Error("The AI returned an invalid project.");
    }

    currentFiles = result.files;

  } catch (error) {
    // Provide a local starter project if the AI backend
    // has not yet been installed.
    currentFiles = createStarterWebsite(prompt, type);

    alert(
      "AI backend is not connected. A starter website has been generated locally. " +
      "Connect your AI backend for custom AI generation."
    );
  }

  updatePreview();
  button.disabled = false;
  button.textContent = "✦ Generate Website";
}

$("generateBtn").addEventListener("click", generateWebsite);

/* ==================================
   LIVE PREVIEW
================================== */

function updatePreview() {
  const html = currentFiles["index.html"] || "";
  const css = currentFiles["style.css"] || "";
  const js = currentFiles["script.js"] || "";

  const frame = $("previewFrame");

  const documentHTML = html.replace(
    "</head>",
    `<style>${css.replace(/<\/style/gi, "<\\/style")}</style></head>`
  ).replace(
    /<script\s+src=["']script\.js["']><\/script>/i,
    `<script>${js.replace(/<\/script/gi, "<\\/script")}<\/script>`
  );

  frame.srcdoc = documentHTML;
}

$("refreshPreview").addEventListener("click", updatePreview);

/* ==================================
   DOWNLOAD FILES
================================== */

function downloadFile(filename, content) {
  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$("downloadProject").addEventListener("click", () => {
  Object.entries(currentFiles).forEach(([name, content]) => {
    downloadFile(name, content);
  });
});

$("downloadCode").addEventListener("click", () => {
  const language = $("language").value;
  const extensions = {
    html: "html",
    css: "css",
    javascript: "js",
    python: "py",
    php: "php",
    json: "json",
    sql: "sql"
  };

  downloadFile(
    `exrox-code.${extensions[language]}`,
    $("codeEditor").value
  );
});

$("clearCode").addEventListener("click", () => {
  if (confirm("Clear the code editor?")) {
    $("codeEditor").value = "";
  }
});

/* ==================================
   SAVE PROJECTS
================================== */

function saveProject() {
  const prompt = $("websitePrompt").value.trim();

  if (!currentFiles["index.html"]) {
    alert("Generate a website first.");
    return;
  }

  const project = {
    id: Date.now(),
    name: prompt.slice(0, 45) || "Untitled Website",
    files: currentFiles,
    date: new Date().toLocaleString()
  };

  projects.push(project);

  localStorage.setItem(
    "exroxProjects",
    JSON.stringify(projects)
  );

  renderProjects();

  alert("Project saved in this browser!");
}

$("saveProject").addEventListener("click", saveProject);

function renderProjects() {
  const html = projects.length
    ? projects.map(project => `
      <div class="project-item">
        <div>
          <strong>${escapeHTML(project.name)}</strong>
          <small>${escapeHTML(project.date)}</small>
        </div>
        <button class="outline-btn"
          onclick="openProject(${project.id})">
          Open
        </button>
      </div>
    `).join("")
    : "No projects created yet.";

  $("allProjects").innerHTML = html;
  $("recentProjects").innerHTML = html;
  $("projectCount").textContent = projects.length;
}

function openProject(id) {
  const project = projects.find(p => p.id === id);

  if (!project) return;

  currentFiles = project.files;
  $("websitePrompt").value = project.name;

  navigate("builder");
  updatePreview();
}

/* ==================================
   CODE EDITOR
================================== */

$("runCode").addEventListener("click", () => {
  const code = $("codeEditor").value;
  const language = $("language").value;

  if (!code.trim()) {
    alert("Paste some code first.");
    return;
  }

  if (language === "html") {
    $("codePreview").srcdoc = code;
  }

  else if (language === "javascript") {
    $("codePreview").srcdoc = `
      <body style="font-family:Arial;padding:20px">
        <h3>JavaScript Output</h3>
        <pre id="output"></pre>
        <script>
          const output = document.getElementById("output");
          const originalLog = console.log;
          console.log = (...args) => {
            output.textContent += args.join(" ") + "\\n";
          };
          try {
            ${code.replace(/<\/script/gi, "<\\/script")}
          } catch(error) {
            output.textContent += error.message;
          }
        <\/script>
      </body>
    `;
  }

  else if (language === "css") {
    $("codePreview").srcdoc = `
      <style>${code.replace(/<\/style/gi, "<\\/style")}</style>
      <h1>CSS Preview</h1>
      <p>Your CSS is loaded.</p>
      <button>Sample Button</button>
    `;
  }

  else {
    alert(
      "This language requires a backend runtime. " +
      "Connect a secure execution service to run " + language + " code."
    );
  }
});

/* ==================================
   AI COPILOT
================================== */

async function askCopilot() {
  const question = $("aiQuestion").value.trim();

  if (!question) return;

  const chat = $("chatArea");

  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = question;
  chat.appendChild(userMessage);

  $("aiQuestion").value = "";

  const reply = document.createElement("div");
  reply.className = "ai-message";
  reply.textContent = "Connecting to EXROX AI...";
  chat.appendChild(reply);

  chat.scrollTop = chat.scrollHeight;

  try {
    const response = await fetch("/api/copilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });

    if (!response.ok) throw new Error("AI backend unavailable.");

    const result = await response.json();

    reply.textContent = result.answer || "No answer received.";

  } catch (error) {
    reply.textContent =
      "EXROX AI is not connected yet. Configure your AI API " +
      "and backend at /api/copilot to receive real coding assistance.";
  }

  chat.scrollTop = chat.scrollHeight;
}

$("askAI").addEventListener("click", askCopilot);

/* ==================================
   GITHUB CONNECTION
================================== */

$("githubConnect").addEventListener("click", () => {
  /*
    Replace with your real backend OAuth URL.
    Example: /auth/github
  */

  window.location.href = "/auth/github";
});

/* ==================================
   DEPLOYMENT
================================== */

$("deployBtn").addEventListener("click", async () => {
  const subdomain = $("subdomain").value.trim().toLowerCase();
  const result = $("deployResult");
  const button = $("deployBtn");

  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(subdomain)) {
    alert("Enter a valid subdomain name.");
    return;
  }

  button.disabled = true;
  button.textContent = "Deploying...";

  try {
    const response = await fetch("/api/deploy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subdomain,
        files: currentFiles
      })
    });

    if (!response.ok) throw new Error("Deployment service unavailable.");

    const data = await response.json();

    if (!data.url) throw new Error("No deployment URL returned.");

    const url = new URL(data.url);

    if (
      url.protocol !== "https:" ||
      url.hostname !== "exrox.dev" &&
      !url.hostname.endsWith(".exrox.dev")
    ) {
      throw new Error("The deployment provider returned an invalid URL.");
    }

    result.innerHTML = "";

    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Open deployed website ↗";

    result.appendChild(link);

  } catch (error) {
    result.textContent =
      "Deployment unavailable. Configure your hosting backend, " +
      "domain DNS and deployment API first.";
  }

  button.disabled = false;
  button.textContent = "Deploy Website";
});

/* ==================================
   DOMAIN SEARCH
================================== */

$("searchDomain").addEventListener("click", async () => {
  const name = $("domainSearch").value.trim().toLowerCase();
  const extension = $("domainExtension").value;
  const result = $("domainResult");

  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(name)) {
    alert("Enter a valid domain name.");
    return;
  }

  result.textContent = "Checking domain provider...";

  try {
    const response = await fetch("/api/domains/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        domain: name + extension
      })
    });

    if (!response.ok) throw new Error("Provider unavailable.");

    const data = await response.json();

    result.textContent = data.available
      ? `${name}${extension} is available. Price: ${data.price || "Check provider"}`
      : `${name}${extension} is not available.`;

  } catch (error) {
    result.textContent =
      "Domain search requires a configured Namecheap API or approved domain provider.";
  }
});

/* ==================================
   INITIALIZE PLATFORM
================================== */

renderTemplates();
renderProjects();

$("codeEditor").value =
`<!DOCTYPE html>
<html>
<head>
  <title>My EXROX Project</title>
</head>
<body>
  <h1>Hello EXROX AI!</h1>
  <p>Start coding your website.</p>
</body>
</html>`;

</script>
