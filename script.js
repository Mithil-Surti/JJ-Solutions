const body = document.body;
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const form = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

const productCategories = [
  {
    badge: "Servo ready",
    image: "assets/disc-flexible-coupling.svg",
    title: "Disc Type Flexible Coupling",
    description: "Precision disc-spring coupling for servo motor applications, made for high torsional stiffness with controlled flexibility.",
    specs: ["Disc-spring flexible element", "Angular, axial, and step-difference flexibility", "Compact lightweight hub options"],
    pricing: ["Custom quote by size", "Disc coupling project pricing", "Small-batch manufacturing available"],
    cta: "Request Disc Coupling",
    ctaService: "Flexible Coupling Manufacturing"
  },
  {
    badge: "Custom bore",
    image: "assets/jaw-spider-coupling.svg",
    title: "Jaw Type Spider Coupling",
    description: "Jaw coupling with polyurethane spider element for torque transmission, vibration absorption, and misalignment handling.",
    specs: ["Polyurethane elastomer spider", "Key or clamp shaft fitment", "Hardness selection by application"],
    pricing: ["Quote by bore and spider type", "Sample-based manufacturing available", "Urgent machine fitment support"],
    cta: "Request Spider Coupling",
    ctaService: "Flexible Coupling Manufacturing"
  },
  {
    badge: "Precision",
    image: "assets/encoder-servo-coupling.svg",
    title: "Encoder & Servo Couplings",
    description: "Compact couplings for encoder and servo applications where smooth rotation and signal accuracy matter.",
    specs: ["Low-backlash fitment", "Clamp hub concept", "Built for automation systems"],
    pricing: ["Quote by encoder shaft size", "Custom machining available", "Application guidance included"],
    cta: "Request Encoder Coupling",
    ctaService: "Flexible Coupling Manufacturing"
  },
  {
    badge: "Repair lab",
    image: "assets/ac-drive-repair-lab.svg",
    title: "AC Drive Repair & Testing",
    description: "Component-level AC drive repair, load testing, and practical replacement advice when repair is not the right answer.",
    specs: ["Siemens, Delta, Schneider, ABB, Danfoss", "Common failure parts replaced and tested", "3 month in-service repair warranty"],
    pricing: ["Repair cost shared after diagnosis", "1 to 5 day target for many repairs", "Parts availability affects timeline"],
    cta: "Schedule Drive Repair",
    ctaService: "AC Drive Repair"
  },
  {
    badge: "Door motion",
    image: "assets/door-drive-repair.svg",
    title: "Fermator & Wittur Door Drive Repair",
    description: "Door drive troubleshooting and repair support for lift applications where open-close motion must be reliable.",
    specs: ["Door controller fault checks", "Open-close motion test concept", "Repair or replacement path"],
    pricing: ["Quote after model review", "Urgent repair discussion available", "Controller photos help speed triage"],
    cta: "Ask Door Drive Repair",
    ctaService: "Emergency Visit"
  },
  {
    badge: "Site ready",
    image: "assets/automation-system.svg",
    title: "Automation Systems & Panels",
    description: "Drive installation, control wiring, panel support, and practical retrofit guidance for existing equipment.",
    specs: ["Drive commissioning", "Panel and control troubleshooting", "Machine upgrade support"],
    pricing: ["Project quote after requirement review", "Site or drawing review recommended", "Brand compatibility guidance"],
    cta: "Discuss Automation",
    ctaService: "Automation Panel / Integration"
  }
];

const serviceCards = [
  {
    image: "assets/ac-drive-repair-lab.svg",
    title: "AC Drive Repair & Troubleshooting",
    description: "Diagnosis and repair for tripped, dead, overcurrent, or intermittently faulting drives across major automation brands.",
    cta: "Book Repair"
  },
  {
    image: "assets/disc-flexible-coupling.svg",
    title: "Disc Coupling Manufacturing",
    description: "Disc type flexible couplings for servo and precision applications where torsional stiffness and alignment tolerance matter.",
    cta: "Get a Quote"
  },
  {
    image: "assets/jaw-spider-coupling.svg",
    title: "Spider Coupling Manufacturing",
    description: "Jaw type spider couplings with elastomer elements, custom bore fitment, and application-specific hardness selection.",
    cta: "Request Fitment"
  },
  {
    image: "assets/encoder-servo-coupling.svg",
    title: "Encoder & Servo Couplings",
    description: "Compact coupling solutions for encoders, servo motors, and automation feedback systems.",
    cta: "Check Size"
  },
  {
    image: "assets/door-drive-repair.svg",
    title: "Door Drive Repair",
    description: "Fermator and Wittur style door drive repair support for lift door motion faults and controller issues.",
    cta: "Ask Repair"
  },
  {
    image: "assets/automation-system.svg",
    title: "System Integration & Installation",
    description: "Drive commissioning, control panel wiring, and retrofit support for new and existing industrial equipment.",
    cta: "Discuss Project"
  }
];

const processSteps = [
  ["01", "Share the requirement", "Send the drive model, fault code, coupling sample, machine type, or urgency."],
  ["02", "Inspection", "JJ checks the likely failure area, dimensions, or automation requirement."],
  ["03", "Repair or manufacture", "The unit is repaired, the coupling is made, or the automation part is sourced."],
  ["04", "Test and handover", "You receive the repaired unit or finished product with practical notes."]
];

const reviews = [
  {
    quote: "They explained the drive fault clearly and did not push replacement immediately. That helped us take a quick decision.",
    name: "Maintenance Supervisor",
    company: "Packaging unit, Ahmedabad"
  },
  {
    quote: "The coupling fitment was accurate. We gave the old sample and the new piece went directly on the machine.",
    name: "Workshop Owner",
    company: "Odhav industrial area"
  },
  {
    quote: "Good response during a breakdown. The first call itself was technical, not just a quotation talk.",
    name: "Plant Engineer",
    company: "Process manufacturing"
  },
  {
    quote: "We use them for drive repair and automation spares because they understand what downtime means.",
    name: "Purchase Manager",
    company: "Engineering manufacturer"
  }
];

window.addEventListener("load", () => {
  body.classList.add("loaded");
});

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

const renderProductCategories = () => {
  document.querySelector("[data-product-categories]").innerHTML = productCategories.map((cat) => `
    <article class="product-cat-card reveal">
      <figure class="product-cat-visual">
        <img src="${cat.image}" alt="${cat.title} creative product visual" loading="lazy">
      </figure>
      <div class="product-cat-top">
        <span class="badge">${cat.badge}</span>
      </div>
      <h3>${cat.title}</h3>
      <p>${cat.description}</p>
      <div class="product-cat-body">
        <div class="product-cat-col">
          <span class="product-col-label">Specifications</span>
          <ul>${cat.specs.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div class="product-cat-col">
          <span class="product-col-label">Notes</span>
          <ul>${cat.pricing.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>
      </div>
      <a class="button button-primary product-cat-cta" href="#contact" data-service-link="${cat.ctaService}">${cat.cta} <span aria-hidden="true">-></span></a>
    </article>
  `).join("");
};

const renderServiceCards = () => {
  document.querySelector("[data-service-cards]").innerHTML = serviceCards.map((svc) => `
    <article class="svc-card reveal">
      <figure class="svc-visual">
        <img src="${svc.image}" alt="${svc.title} service visual" loading="lazy">
      </figure>
      <h3>${svc.title}</h3>
      <p>${svc.description}</p>
      <a href="#contact" class="svc-cta" data-service-link="${svc.title}">${svc.cta} <span aria-hidden="true">-></span></a>
    </article>
  `).join("");
};

const renderProcess = () => {
  document.querySelector("[data-process-board]").innerHTML = processSteps
    .map(([number, title, text]) => `
      <article class="process-step">
        <span>${number}</span>
        <h3>${title}</h3>
        <p>${text}</p>
      </article>
    `)
    .join("");
};

let reviewIndex = 0;
const renderReview = () => {
  const review = reviews[reviewIndex];
  document.querySelector("[data-review-card]").innerHTML = `
    <div class="stars" aria-label="5 out of 5 rating">*****</div>
    <p>"${review.quote}"</p>
    <strong>${review.name}</strong>
    <span>${review.company}</span>
  `;
};

const updateQuote = () => {
  const service = document.querySelector("[data-quote-service]").value;
  const urgency = document.querySelector("[data-quote-urgency]").value;
  const brand = document.querySelector("[data-quote-brand]").value.trim() || "brand/model/size to be shared";
  const message = `Hello JJ Solutions, I need help with ${service}. Urgency: ${urgency}. Detail: ${brand}. Please call me back.`;
  document.querySelector("[data-quote-output]").textContent = message;
  document.querySelector("[data-whatsapp-link]").href = `https://wa.me/919662456264?text=${encodeURIComponent(message)}`;
};

const setupQuote = () => {
  document.querySelectorAll("[data-quote-service], [data-quote-urgency], [data-quote-brand]").forEach((field) => {
    field.addEventListener("input", updateQuote);
  });
  document.querySelector("[data-fill-form]").addEventListener("click", () => {
    const message = document.querySelector("[data-quote-output]").textContent;
    form.elements.service.value = document.querySelector("[data-quote-service]").value;
    form.elements.message.value = message;
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  });
  updateQuote();
};

const setupReviewControls = () => {
  document.querySelector("[data-review-prev]").addEventListener("click", () => {
    reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
    renderReview();
  });
  document.querySelector("[data-review-next]").addEventListener("click", () => {
    reviewIndex = (reviewIndex + 1) % reviews.length;
    renderReview();
  });
  window.setInterval(() => {
    reviewIndex = (reviewIndex + 1) % reviews.length;
    renderReview();
  }, 6500);
  renderReview();
};

const setupActiveNavigation = () => {
  const links = [...navMenu.querySelectorAll("a")];
  const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-42% 0px -48% 0px" }
  );
  sections.forEach((section) => observer.observe(section));
};

const setupReveal = () => {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 70}ms`;
    revealObserver.observe(element);
  });
};

const setupCounters = () => {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const value = Number.parseFloat(entry.target.dataset.count);
        const suffix = entry.target.textContent.includes("+") ? "+" : "";
        const isDecimal = String(value).includes(".");
        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          entry.target.textContent = `${isDecimal ? current.toFixed(1) : Math.round(current)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  document.querySelectorAll("[data-count]").forEach((counter) => counterObserver.observe(counter));
};

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-service-link]");
  if (!link) return;
  const title = link.dataset.serviceLink;
  if (title.includes("Coupling")) form.elements.service.value = "Flexible Coupling Manufacturing";
  else if (title.includes("Automation") || title.includes("Integration")) form.elements.service.value = "Automation Panel / Integration";
  else if (title.includes("Door") || title.includes("Emergency")) form.elements.service.value = "Emergency Visit";
  else form.elements.service.value = "AC Drive Repair";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const required = ["name", "email", "phone", "service", "message"];
  const missing = required.some((field) => !String(data.get(field) || "").trim());
  const email = String(data.get("email") || "");

  if (missing) {
    formStatus.textContent = "Please complete the required fields.";
    formStatus.style.color = "#ff8c00";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    formStatus.style.color = "#ff8c00";
    return;
  }

  formStatus.textContent = `Inquiry prepared. Call JJ Solutions at 096624 56264, or send this requirement on WhatsApp: ${data.get("message")}`;
  formStatus.style.color = "#00ff88";
});

const cycleTelemetry = () => {
  const states = [
    ["Load", "42A", "Bus", "612V", "Status", "OK"],
    ["Fault", "OC-2", "Action", "Check", "Priority", "High"],
    ["RPM", "1440", "Temp", "36C", "Ready", "Yes"]
  ];
  let index = 0;
  window.setInterval(() => {
    index = (index + 1) % states.length;
    const [a, b, c, d, e, f] = states[index];
    document.querySelector("[data-live-title]").textContent = index === 1 ? "FAULT TRIAGE MODE" : "DRIVE HEALTH CHECK";
    document.querySelector("[data-telemetry]").innerHTML = `
      <div><span>${a}</span><strong>${b}</strong></div>
      <div><span>${c}</span><strong>${d}</strong></div>
      <div><span>${e}</span><strong>${f}</strong></div>
    `;
  }, 2800);
};

renderProductCategories();
renderServiceCards();
renderProcess();
setupQuote();
setupReviewControls();
setupActiveNavigation();
setupReveal();
setupCounters();
cycleTelemetry();

document.querySelector("[data-year]").textContent = new Date().getFullYear();
