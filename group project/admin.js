const STORAGE_KEY = "ucscrf_data";

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function initThemeToggle() {
  const button = document.getElementById("toggleTheme");
  button.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
  });
}

function renderResourceList(data) {
  const container = document.getElementById("resourceList");
  container.innerHTML = "";
  data.studyResources.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800";
    row.innerHTML = `
      <div>
        <div class="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <i data-lucide="sparkles" class="h-3 w-3 text-sky-500"></i>
          ${item.title}
        </div>
        <div class="mt-1 text-xs text-slate-600 dark:text-slate-300">${item.description}</div>
      </div>
      <div class="flex gap-2">
        <button data-index="${index}" class="editResource rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500">Edit</button>
        <button data-index="${index}" class="deleteResource rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-400">Delete</button>
      </div>
    `;
    container.appendChild(row);
  });
  container.querySelectorAll(".deleteResource").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      data.studyResources.splice(index, 1);
      saveData(data);
      renderResourceList(data);
      window.location.reload();
    });
  });
  container.querySelectorAll(".editResource").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      const item = data.studyResources[index];
      const title = prompt("Resource title:", item.title);
      if (!title) return;
      const description = prompt("Resource description:", item.description);
      if (description === null) return;
      const link = prompt("Resource link:", item.link);
      if (link === null) return;
      item.title = title;
      item.description = description;
      item.link = link;
      saveData(data);
      renderResourceList(data);
      window.location.reload();
    });
  });
}

function renderCodingList(data) {
  const container = document.getElementById("codingList");
  container.innerHTML = "";
  data.codingWebsites.forEach((site, index) => {
    const row = document.createElement("div");
    row.className = "flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800";
    row.innerHTML = `
      <div>
        <div class="text-sm font-semibold text-slate-900 dark:text-slate-100">${site.name}</div>
        <div class="mt-1 text-xs text-slate-600 dark:text-slate-300">${site.url}</div>
      </div>
      <div class="flex gap-2">
        <button data-index="${index}" class="editCoding rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500">Edit</button>
        <button data-index="${index}" class="deleteCoding rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-400">Delete</button>
      </div>
    `;
    container.appendChild(row);
  });
  container.querySelectorAll(".deleteCoding").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      data.codingWebsites.splice(index, 1);
      saveData(data);
      renderCodingList(data);
      window.location.reload();
    });
  });
  container.querySelectorAll(".editCoding").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      const site = data.codingWebsites[index];
      const name = prompt("Site name:", site.name);
      if (!name) return;
      const url = prompt("Site URL:", site.url);
      if (!url) return;
      const logo = prompt("Logo URL:", site.logo);
      if (!logo) return;
      site.name = name;
      site.url = url;
      site.logo = logo;
      saveData(data);
      renderCodingList(data);
      window.location.reload();
    });
  });
}

function renderScholarshipList(data) {
  const container = document.getElementById("scholarshipList");
  container.innerHTML = "";
  data.scholarships.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800";
    row.innerHTML = `
      <div>
        <div class="text-sm font-semibold text-slate-900 dark:text-slate-100">${item.name}</div>
        <div class="mt-1 text-xs text-slate-600 dark:text-slate-300">${item.url}</div>
      </div>
      <div class="flex gap-2">
        <button data-index="${index}" class="editScholar rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500">Edit</button>
        <button data-index="${index}" class="deleteScholar rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-400">Delete</button>
      </div>
    `;
    container.appendChild(row);
  });
  container.querySelectorAll(".deleteScholar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      data.scholarships.splice(index, 1);
      saveData(data);
      renderScholarshipList(data);
      window.location.reload();
    });
  });
  container.querySelectorAll(".editScholar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      const item = data.scholarships[index];
      const name = prompt("Program name:", item.name);
      if (!name) return;
      const url = prompt("Program URL:", item.url);
      if (!url) return;
      const description = prompt("Description:", item.description);
      if (description === null) return;
      item.name = name;
      item.url = url;
      item.description = description;
      saveData(data);
      renderScholarshipList(data);
      window.location.reload();
    });
  });
}

function initAdmin() {
  const data = loadData();
  if (!data) return;

  document.getElementById("adminLogin").addEventListener("click", () => {
    const pass = document.getElementById("adminPass").value;
    if (pass !== "admin2026") {
      document.getElementById("loginError").classList.remove("hidden");
      return;
    }
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("adminPanel").classList.remove("hidden");
    renderResourceList(data);
    renderCodingList(data);
    renderScholarshipList(data);
  });

  document.getElementById("addPastPapers").addEventListener("click", () => {
    const title = document.getElementById("newResourceTitle").value.trim();
    const description = document.getElementById("newResourceDesc").value.trim();
    const link = document.getElementById("newResourceLink").value.trim();
    if (!title || !description) return;
    data.studyResources.push({ title, description, icon: "file-text", tags: ["user"], link });
    saveData(data);
    renderResourceList(data);
    window.location.reload();
  });

  document.getElementById("addLectureNotes").addEventListener("click", () => {
    const title = document.getElementById("newResourceTitle").value.trim();
    const description = document.getElementById("newResourceDesc").value.trim();
    const link = document.getElementById("newResourceLink").value.trim();
    if (!title || !description) return;
    data.studyResources.push({ title, description, icon: "book-open", tags: ["user"], link });
    saveData(data);
    renderResourceList(data);
    window.location.reload();
  });

  document.getElementById("addCodingSite").addEventListener("click", () => {
    const name = document.getElementById("newCodingName").value.trim();
    const url = document.getElementById("newCodingUrl").value.trim();
    const logo = document.getElementById("newCodingLogo").value.trim();
    if (!name || !url) return;
    data.codingWebsites.push({ name, description: "Added by admin", url, logo: logo || "https://via.placeholder.com/64" });
    saveData(data);
    renderCodingList(data);
    window.location.reload();
  });

  document.getElementById("addScholarship").addEventListener("click", () => {
    const name = document.getElementById("newScholarName").value.trim();
    const url = document.getElementById("newScholarUrl").value.trim();
    const desc = document.getElementById("newScholarDesc").value.trim();
    if (!name || !url) return;
    data.scholarships.push({ name, url, description: desc || "" });
    saveData(data);
    renderScholarshipList(data);
    window.location.reload();
  });

  initThemeToggle();
}

initAdmin();
