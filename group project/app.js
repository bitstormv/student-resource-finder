// Data stores (easy to edit)
const studyResources = [
  {
    title: "Past Papers",
    description: "Access previous exam papers from multiple semesters to practice under real conditions.",
    icon: "file-text",
    tags: ["exam", "past", "practice"],
    link: "#"
  },
  {
    title: "Lecture Notes",
    description: "Curated lecture notes and slides for core courses across departments.",
    icon: "book-open",
    tags: ["notes", "slides", "lectures"],
    link: "#"
  },
  {
    title: "Reference Books",
    description: "Recommended books, cheat sheets, and reference guides to support your studies.",
    icon: "book",
    tags: ["books", "reference", "guide"],
    link: "#"
  },
  {
    title: "Labs & Tutorials",
    description: "Guides and sample solutions for laboratory exercises and tutorial problems.",
    icon: "cpu",
    tags: ["labs", "tutorial", "practice"],
    link: "#"
  },
  {
    title: "Exam Strategy",
    description: "Tips for managing time, tackling questions, and preparing effectively.",
    icon: "target",
    tags: ["exam", "strategy", "tips"],
    link: "#"
  }
];

const codingWebsites = [
  {
    name: "FreeCodeCamp",
    description: "Interactive web development curriculum and front-end projects.",
    url: "https://www.freecodecamp.org",
    logo: "https://www.freecodecamp.org/news/content/images/2022/11/fcc_primary_large.png"
  },
  {
    name: "LeetCode",
    description: "Practice coding challenges, algorithms, and interview problems.",
    url: "https://leetcode.com",
    logo: "https://leetcode.com/static/images/LeetCode_logo_rvs.png"
  },
  {
    name: "W3Schools",
    description: "Quick references and tutorials for HTML, CSS, JavaScript, and more.",
    url: "https://www.w3schools.com",
    logo: "https://www.w3schools.com/images/w3schools_logo_436_2.png"
  },
  {
    name: "MDN Web Docs",
    description: "Comprehensive documentation for web technologies and APIs.",
    url: "https://developer.mozilla.org",
    logo: "https://developer.mozilla.org/static/img/favicon144.png"
  },
  {
    name: "HackerRank",
    description: "Practice coding skills and compete in algorithm competitions.",
    url: "https://www.hackerrank.com",
    logo: "https://hrcdn.net/fcore/assets/brand/hackerrank-logo-green.svg"
  }
];

const scholarships = [
  {
    name: "Chevening Scholarship",
    description: "UK government scholarship for global leaders to study in the United Kingdom.",
    url: "https://www.chevening.org"
  },
  {
    name: "Fulbright Program",
    description: "US government program for study, research, and teaching abroad.",
    url: "https://us.fulbrightonline.org"
  },
  {
    name: "Erasmus+",
    description: "European Union program supporting education, training, youth and sport.",
    url: "https://erasmus-plus.ec.europa.eu"
  },
  {
    name: "DAAD Scholarships",
    description: "German Academic Exchange Service funding for study and research in Germany.",
    url: "https://www.daad.de/en"
  },
  {
    name: "Rhodes Scholarship",
    description: "Prestigious scholarship for postgraduate study at the University of Oxford.",
    url: "https://www.rhodeshouse.ox.ac.uk"
  }
];

const campusPlaces = [
  {
    id: "lib",
    name: "Main Library",
    category: "Study Space",
    location: "Central Campus",
    description: "A quiet environment with study rooms, computers, and stacks of academic resources.",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=70",
    floorPlan: "https://via.placeholder.com/720x540?text=Library+Floor+Plan"
  },
  {
    id: "engineering",
    name: "Engineering Block",
    category: "Labs & Workshops",
    location: "North Campus",
    description: "Home to engineering labs, maker spaces, and project rooms with 24/7 access.",
    img: "https://images.unsplash.com/photo-1581090700227-b3051b7559b1?auto=format&fit=crop&w=1200&q=70",
    floorPlan: "https://via.placeholder.com/720x540?text=Engineering+Block+Map"
  },
  {
    id: "student-center",
    name: "Student Center",
    category: "Community",
    location: "West Campus",
    description: "A busy hub for clubs, events, and student services, equipped with lounges and food vendors.",
    img: "https://images.unsplash.com/photo-1552566626-52f8b46f7a4a?auto=format&fit=crop&w=1200&q=70",
    floorPlan: "https://via.placeholder.com/720x540?text=Student+Center+Layout"
  },
  {
    id: "science",
    name: "Science Complex",
    category: "Labs & Research",
    location: "East Campus",
    description: "Advanced research facilities for biology, chemistry, and environmental science.",
    img: "https://images.unsplash.com/photo-1591963446866-9c3cd8a93e41?auto=format&fit=crop&w=1200&q=70",
    floorPlan: "https://via.placeholder.com/720x540?text=Science+Complex+Plan"
  },
  {
    id: "sports",
    name: "Sports Complex",
    category: "Wellness",
    location: "South Campus",
    description: "Indoor courts, gym facilities, and outdoor fields for recreation and fitness.",
    img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=70",
    floorPlan: "https://via.placeholder.com/720x540?text=Sports+Complex+Map"
  }
];

const quizQuestions = [
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: 0
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Cascading Style Sheets", "Colorful Styling Syntax", "Custom Style Scripts"],
    answer: 1
  },
  {
    question: "In JavaScript, which keyword declares a block-scoped variable?",
    options: ["var", "let", "const", "both let and const"],
    answer: 3
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },
  {
    question: "What is the purpose of the HTML <meta name=\"viewport\"> tag?",
    options: [
      "To include metadata for web crawlers",
      "To define the page title displayed in the browser tab",
      "To control layout on mobile browsers",
      "To link external CSS files"
    ],
    answer: 2
  }
];

const STORAGE_KEY = "ucscrf_data";

function getDefaultData() {
  return {
    studyResources: [...studyResources],
    codingWebsites: [...codingWebsites],
    scholarships: [...scholarships],
    campusPlaces: [...campusPlaces],
    quizQuestions: [...quizQuestions],
    studentVoice: [],
    feedback: {
      "Past Papers": [],
      "Lecture Notes": []
    },
    theme: "light"
  };
}

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const data = getDefaultData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  }

  try {
    const parsed = JSON.parse(stored);
    return Object.assign(getDefaultData(), parsed);
  } catch (error) {
    console.error("Failed to parse stored data", error);
    const data = getDefaultData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const appData = loadData();

// DOM References
const studyResourceGrid = document.getElementById("studyResourceGrid");
const codingGallery = document.getElementById("codingGallery");
const scholarshipTable = document.getElementById("scholarshipTable");
const placeCards = document.getElementById("placeCards");
const globalSearch = document.getElementById("globalSearch");
const quizContainer = document.getElementById("quizContainer");
const placeModal = document.getElementById("placeModal");
const placeModalClose = document.getElementById("placeModalClose");
const placeModalClose2 = document.getElementById("placeModalClose2");
const placeModalImage = document.getElementById("placeModalImage");
const placeModalFloor = document.getElementById("placeModalFloor");
const placeModalTitle = document.getElementById("placeModalTitle");
const placeModalDesc = document.getElementById("placeModalDesc");
const placeModalLocation = document.getElementById("placeModalLocation");
const placeModalCategory = document.getElementById("placeModalCategory");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const studentVoiceBtn = document.getElementById("openStudentVoice");

// Modals
const studentVoiceModal = document.getElementById("studentVoiceModal");
const feedbackModal = document.getElementById("feedbackModal");
const feedbackModalTitle = document.getElementById("feedbackModalTitle");
const feedbackComments = document.getElementById("feedbackComments");
const feedbackInput = document.getElementById("feedbackInput");
const feedbackSubmit = document.getElementById("feedbackSubmit");

// State
let filteredStudyResources = [...appData.studyResources];
let filteredPlaces = [...appData.campusPlaces];
let quizState = {
  currentIndex: 0,
  score: 0,
  remainingSeconds: 30,
  timerId: null
};
let slideIndex = 0;
let theme = appData.theme || "light";

function formatTags(tags) {
  return tags
    .map((tag) => `<span class="inline-flex items-center rounded-full bg-sky-50 px-2 py-1 text-xs font-medium text-sky-700">${tag}</span>`)
    .join(" ");
}

function renderStudyResources(items) {
  studyResourceGrid.innerHTML = items
    .map(
      (item) => `
        <article class="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div class="flex items-start gap-4">
            <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
              <i data-lucide="${item.icon}" class="h-6 w-6"></i>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <i data-lucide="sparkles" class="h-4 w-4 text-sky-500"></i>
                ${item.title}
              </h3>
              <p class="mt-1 text-sm text-slate-600">${item.description}</p>
            </div>
          </div>
          <div class="mt-5 flex flex-wrap gap-2">${formatTags(item.tags)}</div>
          <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
            <a href="${item.link}" class="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100">
              <span>Explore</span>
              <i data-lucide="chevron-right" class="h-4 w-4"></i>
            </a>
            <span class="text-xs text-slate-400">Updated recently</span>
            ${["Past Papers", "Lecture Notes"].includes(item.title)
              ? `<button data-feedback="${item.title}" class="feedbackBtn inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50">Feedback <i data-lucide="message-circle" class="h-4 w-4"></i></button>`
              : ""}
          </div>
        </article>
      `
    )
    .join("");
  lucide && lucide.update();

  document.querySelectorAll(".feedbackBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-feedback");
      openFeedbackModal(key);
    });
  });
}

function renderCodingGallery(items) {
  codingGallery.innerHTML = items
    .map(
      (site) => `
        <div class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div class="flex items-center gap-4 border-b border-slate-100 px-6 py-5">
            <div class="h-12 w-12 flex-none overflow-hidden rounded-xl bg-slate-50">
              <img src="${site.logo}" alt="${site.name} logo" class="h-full w-full object-contain" />
            </div>
            <div>
              <h3 class="text-base font-semibold text-slate-900">${site.name}</h3>
              <p class="text-sm text-slate-600">${site.description}</p>
            </div>
          </div>
          <div class="mt-4 px-6 pb-6">
            <a
              href="${site.url}"
              target="_blank"
              rel="noreferrer"
              class="inline-flex w-full items-center justify-center rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100"
            >
              Visit Site
            </a>
          </div>
        </div>
      `
    )
    .join("");
}

function renderScholarships(items) {
  scholarshipTable.innerHTML = items
    .map(
      (item) => `
        <tr>
          <td class="px-6 py-4 align-top">
            <div class="text-sm font-semibold text-slate-900">${item.name}</div>
          </td>
          <td class="px-6 py-4 align-top">
            <p class="text-sm text-slate-600">${item.description}</p>
          </td>
          <td class="px-6 py-4 align-top">
            <a
              class="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-100"
              href="${item.url}"
              target="_blank"
              rel="noreferrer"
            >
              Visit
              <i data-lucide="external-link" class="h-4 w-4"></i>
            </a>
          </td>
        </tr>
      `
    )
    .join("");
  lucide && lucide.update();
}

function renderPlaceCards(items) {
  placeCards.innerHTML = items
    .map(
      (place) => `
        <button
          type="button"
          class="group flex flex-col items-start overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          data-id="${place.id}"
        >
          <div class="relative h-44 w-full overflow-hidden">
            <img src="${place.img}" alt="${place.name}" class="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
            <div class="absolute bottom-4 left-4">
              <h3 class="text-lg font-semibold text-white">${place.name}</h3>
              <p class="text-sm text-white/80">${place.category}</p>
            </div>
          </div>
          <div class="flex flex-col gap-2 p-5">
            <p class="text-sm text-slate-600">${place.description}</p>
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                <i data-lucide="map-pin" class="h-4 w-4"></i>
                ${place.location}
              </span>
              <span class="text-xs font-semibold text-slate-500">View details</span>
            </div>
          </div>
        </button>
      `
    )
    .join("");

  placeCards.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const place = appData.campusPlaces.find((p) => p.id === id);
      if (place) {
        openPlaceModal(place);
      }
    });
  });
}

function openPlaceModal(place) {
  placeModalTitle.textContent = place.name;
  placeModalDesc.textContent = place.description;
  placeModalLocation.textContent = place.location;
  placeModalCategory.textContent = place.category;
  placeModalImage.src = place.img;
  placeModalFloor.src = place.floorPlan;
  placeModal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closePlaceModal() {
  placeModal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

function applyTheme(mode) {
  if (mode === "dark") {
    document.documentElement.classList.add("dark");
    themeIcon.dataset.lucide = "sun";
    themeIcon.parentElement.setAttribute("aria-label", "Switch to light mode");
  } else {
    document.documentElement.classList.remove("dark");
    themeIcon.dataset.lucide = "moon";
    themeIcon.parentElement.setAttribute("aria-label", "Switch to dark mode");
  }
  lucide && lucide.update();
  theme = mode;
  appData.theme = mode;
  saveData(appData);
}

function initTheme() {
  applyTheme(theme);
  themeToggle.addEventListener("click", () => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

function initSlideshow() {
  const slides = Array.from(document.querySelectorAll("#heroSlideshow .slide"));
  if (!slides.length) return;
  setInterval(() => {
    slides[slideIndex].classList.remove("opacity-100");
    slides[slideIndex].classList.add("opacity-0");
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.remove("opacity-0");
    slides[slideIndex].classList.add("opacity-100");
  }, 7000);
}

function openStudentVoiceModal() {
  studentVoiceModal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  renderStudentVoiceList();
}

function closeStudentVoiceModal() {
  studentVoiceModal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

function renderStudentVoiceList() {
  if (!Array.isArray(appData.studentVoice)) appData.studentVoice = [];
  const list = appData.studentVoice
    .slice()
    .reverse()
    .map(
      (item) => `
        <div class="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
          <div class="flex items-center justify-between">
            <p class="text-sm font-semibold text-slate-900 dark:text-slate-100">${item.name || "Anonymous"}</p>
            <span class="text-xs text-slate-500 dark:text-slate-400">${new Date(item.when).toLocaleString()}</span>
          </div>
          <p class="mt-2 text-sm text-slate-700 dark:text-slate-200">${item.message}</p>
        </div>
      `
    )
    .join("");

  document.getElementById("studentVoiceList").innerHTML = list || `<p class="text-sm text-slate-500 dark:text-slate-400">No messages yet — be the first!</p>`;
}

function initStudentVoice() {
  studentVoiceBtn.addEventListener("click", openStudentVoiceModal);
  document.getElementById("studentVoiceClose").addEventListener("click", closeStudentVoiceModal);
  studentVoiceModal.addEventListener("click", (event) => {
    if (event.target === studentVoiceModal) closeStudentVoiceModal();
  });

  document.getElementById("studentVoiceSubmit").addEventListener("click", () => {
    const name = document.getElementById("studentVoiceName").value.trim();
    const message = document.getElementById("studentVoiceMessage").value.trim();
    if (!message) return;
    appData.studentVoice = appData.studentVoice || [];
    appData.studentVoice.push({ name, message, when: Date.now() });
    saveData(appData);
    document.getElementById("studentVoiceName").value = "";
    document.getElementById("studentVoiceMessage").value = "";
    renderStudentVoiceList();
  });
}

function openFeedbackModal(resourceKey) {
  feedbackModal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  feedbackModalTitle.textContent = `${resourceKey} Feedback`;
  feedbackModal.dataset.resourceKey = resourceKey;
  feedbackInput.value = "";
  renderFeedbackComments(resourceKey);
}

function closeFeedbackModal() {
  feedbackModal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

function renderFeedbackComments(resourceKey) {
  const comments = appData.feedback?.[resourceKey] || [];
  feedbackComments.innerHTML =
    comments
      .slice()
      .reverse()
      .map(
        (comment) => `
          <div class="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold text-slate-900 dark:text-slate-100">${comment.name || "Anonymous"}</span>
              <span class="text-xs text-slate-500 dark:text-slate-400">${new Date(comment.when).toLocaleString()}</span>
            </div>
            <p class="mt-2 text-sm text-slate-700 dark:text-slate-200">${comment.message}</p>
          </div>
        `
      )
      .join("");

  if (!comments.length) {
    feedbackComments.innerHTML = `<p class="text-sm text-slate-500 dark:text-slate-400">No feedback yet for this section.</p>`;
  }
}

function initFeedbackModal() {
  document.getElementById("feedbackModalClose").addEventListener("click", closeFeedbackModal);
  feedbackModal.addEventListener("click", (event) => {
    if (event.target === feedbackModal) closeFeedbackModal();
  });

  feedbackSubmit.addEventListener("click", () => {
    const key = feedbackModal.dataset.resourceKey;
    const message = feedbackInput.value.trim();
    if (!message) return;
    appData.feedback = appData.feedback || {};
    appData.feedback[key] = appData.feedback[key] || [];
    appData.feedback[key].push({
      name: "Student",
      message,
      when: Date.now()
    });

    saveData(appData);
    feedbackInput.value = "";
    renderFeedbackComments(key);
  });
}

function updateSearchFilter() {
  const term = globalSearch.value.trim().toLowerCase();

  if (!term) {
    filteredStudyResources = [...appData.studyResources];
    filteredPlaces = [...appData.campusPlaces];
  } else {
    filteredStudyResources = appData.studyResources.filter((item) => {
      const inTitle = item.title.toLowerCase().includes(term);
      const inDesc = item.description.toLowerCase().includes(term);
      const inTags = item.tags.some((tag) => tag.toLowerCase().includes(term));
      return inTitle || inDesc || inTags;
    });

    filteredPlaces = appData.campusPlaces.filter((place) => {
      const inName = place.name.toLowerCase().includes(term);
      const inCategory = place.category.toLowerCase().includes(term);
      const inLocation = place.location.toLowerCase().includes(term);
      const inDesc = place.description.toLowerCase().includes(term);
      return inName || inCategory || inLocation || inDesc;
    });
  }

  renderStudyResources(filteredStudyResources);
  renderPlaceCards(filteredPlaces);
}

function resetQuizState() {
  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.remainingSeconds = 30;
  clearInterval(quizState.timerId);
  quizState.timerId = null;
}

function startQuiz() {
  resetQuizState();
  renderQuizIntro();
}

function renderQuizIntro() {
  quizContainer.innerHTML = `
    <div class="flex flex-col items-center justify-center gap-6 rounded-2xl bg-slate-50 p-10 text-center">
      <div class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-sky-700">
        <i data-lucide="zap" class="h-8 w-8"></i>
      </div>
      <h3 class="text-xl font-semibold text-slate-900">Ready to test your knowledge?</h3>
      <p class="max-w-lg text-sm text-slate-600">You will have <span class="font-semibold text-sky-700">30 seconds</span> per question. Get as many correct answers as you can.</p>
      <button id="quizStart" class="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white shadow hover:bg-sky-500">
        <i data-lucide="play" class="h-4 w-4"></i>
        Start Quiz
      </button>
    </div>
  `;
  lucide && lucide.update();
  document.getElementById("quizStart").addEventListener("click", () => {
    renderQuizQuestion();
    startTimer();
  });
}

function renderQuizQuestion() {
  const questionObj = appData.quizQuestions[quizState.currentIndex];
  if (!questionObj) {
    renderQuizResults();
    return;
  }

  quizContainer.innerHTML = `
    <div class="flex flex-col gap-6">
      <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-6">
        <div>
          <p class="text-sm font-semibold text-slate-500">Question ${quizState.currentIndex + 1} of ${appData.quizQuestions.length}</p>
          <h3 class="mt-2 text-xl font-semibold text-slate-900">${questionObj.question}</h3>
        </div>
        <div class="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
          <i data-lucide="clock" class="h-4 w-4 text-sky-600"></i>
          <span class="text-sm font-semibold text-slate-700"><span id="quizTimer">${quizState.remainingSeconds}</span>s</span>
        </div>
      </div>
      <div class="grid gap-3 md:grid-cols-2">
        ${questionObj.options
          .map(
            (option, index) => `
            <button type="button" data-index="${index}" class="answerBtn flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-sky-50">
              <span>${option}</span>
              <i data-lucide="chevron-right" class="h-5 w-5 text-slate-400"></i>
            </button>
          `
          )
          .join("")}
      </div>
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-slate-600">Current score: <span class="font-semibold text-slate-900">${quizState.score}</span></p>
        <button id="quizSkip" class="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">
          <i data-lucide="chevron-right" class="h-4 w-4"></i>
          Skip
        </button>
      </div>
    </div>
  `;

  lucide && lucide.update();
  document.querySelectorAll(".answerBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = Number(btn.getAttribute("data-index"));
      const correct = questionObj.answer;
      if (selected === correct) {
        quizState.score += 1;
      }
      nextQuizQuestion();
    });
  });

  document.getElementById("quizSkip").addEventListener("click", () => {
    nextQuizQuestion();
  });
}

function startTimer() {
  clearInterval(quizState.timerId);
  quizState.remainingSeconds = 30;
  quizState.timerId = setInterval(() => {
    quizState.remainingSeconds -= 1;
    const timerEl = document.getElementById("quizTimer");
    if (timerEl) timerEl.textContent = String(quizState.remainingSeconds);
    if (quizState.remainingSeconds <= 0) {
      nextQuizQuestion();
    }
  }, 1000);
}

function nextQuizQuestion() {
  clearInterval(quizState.timerId);
  quizState.currentIndex += 1;
  if (quizState.currentIndex >= appData.quizQuestions.length) {
    renderQuizResults();
  } else {
    quizState.remainingSeconds = 30;
    renderQuizQuestion();
    startTimer();
  }
}

function renderQuizResults() {
  clearInterval(quizState.timerId);
  const total = appData.quizQuestions.length;
  quizContainer.innerHTML = `
    <div class="flex flex-col items-center gap-6 rounded-2xl bg-slate-50 p-10 text-center">
      <div class="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-sky-700">
        <i data-lucide="award" class="h-8 w-8"></i>
      </div>
      <h3 class="text-xl font-semibold text-slate-900">Quiz Complete!</h3>
      <p class="max-w-md text-sm text-slate-600">You scored <span class="font-semibold text-slate-900">${quizState.score}</span> out of <span class="font-semibold text-slate-900">${total}</span>.</p>
      <div class="flex flex-col gap-3 sm:flex-row">
        <button id="quizAgain" class="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white shadow hover:bg-sky-500">
          <i data-lucide="refresh-cw" class="h-4 w-4"></i>
          Play Again
        </button>
        <a href="#study-resources" class="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-700 shadow hover:bg-slate-100">
          <i data-lucide="layers" class="h-4 w-4"></i>
          Explore Resources
        </a>
      </div>
    </div>
  `;
  lucide && lucide.update();
  document.getElementById("quizAgain").addEventListener("click", () => {
    startQuiz();
  });
}

function initNav() {
  const toggle = document.getElementById("mobileNavToggle");
  const menu = document.getElementById("mobileNav");
  toggle.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  document.querySelectorAll("#mobileNav a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.add("hidden"));
  });
}

function init() {
  filteredStudyResources = [...appData.studyResources];
  filteredPlaces = [...appData.campusPlaces];

  renderStudyResources(filteredStudyResources);
  renderCodingGallery(appData.codingWebsites);
  renderScholarships(appData.scholarships);
  renderPlaceCards(filteredPlaces);

  globalSearch.addEventListener("input", updateSearchFilter);
  placeModalClose.addEventListener("click", closePlaceModal);
  placeModalClose2.addEventListener("click", closePlaceModal);
  placeModal.addEventListener("click", (event) => {
    if (event.target === placeModal) {
      closePlaceModal();
    }
  });

  initNav();
  initTheme();
  initSlideshow();
  initStudentVoice();
  initFeedbackModal();
  startQuiz();

  document.getElementById("currentYear").textContent = new Date().getFullYear();
}

// Initialize on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
