const projects = [
  {
    title: "Order Book Simulator",
    category: "quant",
    live: "https://vijay-0107.github.io/order-book-simulator/",
    code: "https://github.com/vijay-0107/order-book-simulator",
    stack: ["C++17", "Matching engine", "CTest"],
    summary: "Price-time priority matching engine with limit/market orders, execution reports, lock-free SPSC queues, and benchmark-ready low-latency design.",
  },
  {
    title: "Monte Carlo Pricer",
    category: "quant",
    live: "https://vijay-0107.github.io/monte-carlo-pricer/",
    code: "https://github.com/vijay-0107/monte-carlo-pricer",
    stack: ["C++17", "Black-Scholes", "Simulation"],
    summary: "European and Asian option pricing with analytical baselines, parallel Monte Carlo paths, antithetic variates, and confidence intervals.",
  },
  {
    title: "Event Stream Processor",
    category: "quant",
    live: "https://vijay-0107.github.io/event-stream-processor/",
    code: "https://github.com/vijay-0107/event-stream-processor",
    stack: ["Java 17", "Retries", "DLQ"],
    summary: "In-memory Kafka-style processing with partitioned brokers, deduplication, retry handling, circuit breaker protection, and DLQ inspection.",
  },
  {
    title: "Concurrent Task Executor",
    category: "quant",
    live: "https://vijay-0107.github.io/concurrent-task-executor/",
    code: "https://github.com/vijay-0107/concurrent-task-executor",
    stack: ["Java 17", "Work stealing", "JMH"],
    summary: "Priority-aware executor with local worker deques, futures, CAS-based synchronization, lock-free queues, and benchmark-focused tests.",
  },
  {
    title: "Distributed Event Processing",
    category: "backend",
    live: "https://vijay-0107.github.io/distributed-event-processing/",
    code: "https://github.com/vijay-0107/distributed-event-processing",
    stack: ["Kafka", "Redis", "Kubernetes"],
    summary: "Distributed event-processing service with Redis deduplication, resilience management, metrics, Docker Compose, and Kubernetes manifests.",
  },
  {
    title: "RESTful API Platform",
    category: "backend",
    live: "https://vijay-0107.github.io/restful-api-platform/",
    code: "https://github.com/vijay-0107/restful-api-platform",
    stack: ["Spring Boot", "JWT", "Rate limiting"],
    summary: "Secure API platform with JWT auth, role policies, token-bucket rate limiting, product APIs, Swagger-ready docs, and service/security tests.",
  },
  {
    title: "Task Scheduler",
    category: "backend",
    live: "https://vijay-0107.github.io/task-scheduler/",
    code: "https://github.com/vijay-0107/task-scheduler",
    stack: ["Java 17", "Concurrency", "Patterns"],
    summary: "Priority scheduler with configurable worker pools, retry strategies, lifecycle observers, metrics, and queue/executor unit tests.",
  },
  {
    title: "URL Shortener Service",
    category: "backend",
    live: "https://vijay-0107.github.io/url-shortener-service/",
    code: "https://github.com/vijay-0107/url-shortener-service",
    stack: ["Flask", "Redis", "Docker"],
    summary: "Base62 short-code service with Redis caching, click analytics, PostgreSQL persistence, rate limiting, Nginx, and Dockerized architecture.",
  },
  {
    title: "Study Progress Tracker",
    category: "product",
    live: "https://vijay-0107.github.io/progress-tracker/",
    code: "https://github.com/vijay-0107/progress-tracker",
    stack: ["JavaScript", "Firebase", "Firestore"],
    summary: "Cloud-synced study cockpit with per-user Auth, Firestore progress, notes, review queues, analytics, calendar views, and GitHub Pages hosting.",
  },
];

const projectGrid = document.querySelector("#projectGrid");
const filterButtons = Array.from(document.querySelectorAll(".filter"));
const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector("#mobileNav");

function renderProjects(filter = "all") {
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);

  projectGrid.innerHTML = visibleProjects.map((project) => `
    <article class="project-card" data-category="${project.category}">
      <div class="project-preview" aria-hidden="true">
        <iframe src="${project.live}" title="${project.title} live preview" loading="lazy" tabindex="-1"></iframe>
      </div>
      <div class="project-body">
        <div>
          <p class="eyebrow">${project.category}</p>
          <h3>${project.title}</h3>
        </div>
        <div class="project-meta">
          ${project.stack.map((item) => `<span class="pill">${item}</span>`).join("")}
        </div>
        <p>${project.summary}</p>
        <div class="project-links">
          <a href="${project.live}" target="_blank" rel="noreferrer">Live</a>
          <a href="${project.code}" target="_blank" rel="noreferrer">Code</a>
        </div>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

renderProjects();