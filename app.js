/* ==========================================================================
   AQUAVELT - Main Application Controller (2026 Edition)
   ========================================================================== */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Global State
const AppState = {
  theme: 'dark',
  layoutDir: 'ltr',
  currentView: 'home',
  compareList: [], // Store product objects to compare (max 3)
  scrollerActive: false,
};

// Router Page Meta Info for SEO
const SEO_CONFIG = {
  home: {
    title: "AQUAVELT | Ultra-Premium Rainwater Harvesting & Solutions",
    description: "Experience the pinnacle of sustainable water engineering. Premium architectural rainwater harvesting systems and heavy-duty water tanks built for 2026."
  },
  commercial: {
    title: "AQUAVELT | Commercial Water Storage & Systems",
    description: "High-performance commercial rainwater harvesting, industrial engineering solutions, and ROI sustainability models for premium developers."
  },
  about: {
    title: "AQUAVELT | Manufacturing & Sustainability Excellence",
    description: "Learn about our vision, certifications, state-of-the-art eco manufacturing, and our world-class leadership team."
  },
  products: {
    title: "AQUAVELT | Premium Product Catalog & Capacity Calculator",
    description: "Explore residential, commercial, underground, overhead, and modular water storage tanks with our integrated capacity calculator and compare tool."
  },
  guide: {
    title: "AQUAVELT | Smart Rainwater Harvesting Guide & ROI Calculator",
    description: "A comprehensive educational manual on RWH collection, filtration, and storage. Learn how to calculate water savings and cash returns."
  },
  gallery: {
    title: "AQUAVELT | Project Gallery, Distributors & FAQ",
    description: "Review our architectural installation gallery, trace local registered distributors, and search our comprehensive compliance FAQ database."
  },
  contact: {
    title: "AQUAVELT | Contact Engineering & Consultation",
    description: "Request a custom site survey, contact our premium sales office, or connect immediately via WhatsApp."
  }
};

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initLayoutDir();
  setupNavigation();
  setupEventListeners();

  // Initialize static shell icons immediately
  if (window.lucide) window.lucide.createIcons();
  
  // Start Routing
  window.addEventListener("hashchange", handleRouting);
  window.addEventListener("load", handleRouting);

  // Remove Preloader
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.style.opacity = 0;
      setTimeout(() => loader.style.display = "none", 500);
    }
  }, 800);
});

// --- Layout Direction Management ---
function initLayoutDir() {
  const savedDir = localStorage.getItem("aquavelt-layout-dir") || "ltr";
  setLayoutDir(savedDir);
}

function setLayoutDir(dir) {
  AppState.layoutDir = dir;
  document.documentElement.setAttribute("dir", dir);
  localStorage.setItem("aquavelt-layout-dir", dir);
}

// --- Theme Management ---
function initTheme() {
  const savedTheme = localStorage.getItem("aquavelt-theme") || "dark";
  setTheme(savedTheme);
}

function setTheme(theme) {
  AppState.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("aquavelt-theme", theme);
  
  // Toggle Icons (supports multiple headers/drawers)
  const sunIcons = document.querySelectorAll(".sun-icon");
  const moonIcons = document.querySelectorAll(".moon-icon");
  
  sunIcons.forEach(icon => {
    icon.style.display = theme === 'dark' ? "none" : "block";
  });
  moonIcons.forEach(icon => {
    icon.style.display = theme === 'dark' ? "block" : "none";
  });
}

// --- Navigation & Header ---
function setupNavigation() {
  const header = document.getElementById("app-header");
  const scrollToTopBtn = document.getElementById("scroll-to-top");
  
  window.addEventListener("scroll", () => {
    // Scroll header styling
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    
    // Back to top visibility
    if (window.scrollY > 500) {
      scrollToTopBtn.classList.add("visible");
    } else {
      scrollToTopBtn.classList.remove("visible");
    }
  });

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile Drawer toggles
  const menuToggle = document.getElementById("menu-toggle-btn");
  const navDrawer = document.getElementById("nav-drawer");
  const drawerOverlay = document.getElementById("drawer-overlay");

  function toggleDrawer() {
    navDrawer.classList.toggle("open");
    drawerOverlay.classList.toggle("open");
  }

  menuToggle.addEventListener("click", toggleDrawer);
  drawerOverlay.addEventListener("click", toggleDrawer);
  
  // Close drawer on link click
  document.querySelectorAll(".nav-drawer a").forEach(link => {
    link.addEventListener("click", () => {
      navDrawer.classList.remove("open");
      drawerOverlay.classList.remove("open");
    });
  });
}

// --- Inquiry Panel System ---
function setupEventListeners() {
  const inquiryPanel = document.getElementById("inquiry-panel");
  const inquiryOverlay = document.getElementById("inquiry-overlay");
  const inqCloseBtn = document.getElementById("inquiry-close-btn");
  
  // Inquiry triggers (header, drawer and list cards)
  document.addEventListener("click", (e) => {
    if (e.target && (e.target.id === "header-inquiry-btn" || e.target.id === "drawer-inquiry-btn" || e.target.closest(".open-inquiry"))) {
      inquiryPanel.classList.add("open");
      if (inquiryOverlay) inquiryOverlay.classList.add("open");
      
      // Close the navigation drawer if open
      const navDrawer = document.getElementById("nav-drawer");
      const drawerOverlay = document.getElementById("drawer-overlay");
      if (navDrawer && navDrawer.classList.contains("open")) {
        navDrawer.classList.remove("open");
        drawerOverlay.classList.remove("open");
      }
    }
  });

  inqCloseBtn.addEventListener("click", () => {
    inquiryPanel.classList.remove("open");
    if (inquiryOverlay) inquiryOverlay.classList.remove("open");
  });

  if (inquiryOverlay) {
    inquiryOverlay.addEventListener("click", () => {
      inquiryPanel.classList.remove("open");
      inquiryOverlay.classList.remove("open");
    });
  }

  // Theme Toggle Button click (header and drawer)
  const bindThemeToggle = (btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => {
        const nextTheme = AppState.theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
      });
    }
  };
  bindThemeToggle("theme-toggle-btn");
  bindThemeToggle("drawer-theme-toggle");

  // RTL Toggle Button click (header and drawer)
  const bindRtlToggle = (btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => {
        const nextDir = AppState.layoutDir === 'rtl' ? 'ltr' : 'rtl';
        setLayoutDir(nextDir);
      });
    }
  };
  bindRtlToggle("rtl-toggle-btn");
  bindRtlToggle("drawer-rtl-toggle");

  // Close modals on overlay clicks
  const compModal = document.getElementById("comparison-modal");
  const compOverlay = document.getElementById("comparison-modal-overlay");
  const compClose = document.getElementById("comparison-close-btn");
  
  if (compOverlay && compClose) {
    compOverlay.addEventListener("click", () => compModal.classList.remove("open"));
    compClose.addEventListener("click", () => compModal.classList.remove("open"));
  }

  // Lightbox Close
  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightbox-close-btn");
  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.classList.remove("open");
    });
  }
}

// --- Client-side SPA Router ---
function handleRouting() {
  let hash = window.location.hash || "#/home";
  
  // Clean hash route
  let view = hash.replace("#/", "").split("?")[0];
  
  // If view is empty or route unknown, fallback to home
  if (!view || !Views[view]) {
    view = "home";
  }

  AppState.currentView = view;
  
  // Get query params if any
  const queryParams = parseQueryParams(hash);

  // Trigger GSAP Page Transition Animation
  const overlay = document.getElementById("transition-overlay");
  const mainContent = document.getElementById("app-content");

  // Animate Transition Overlay Up
  gsap.timeline()
    .to(overlay, {
      y: "0%",
      duration: 0.4,
      ease: "power2.inOut",
      onComplete: () => {
        // Destroy existing 3D scenes to release memory
        ThreeScenes.destroyAll();
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());

        // Update view content
        mainContent.innerHTML = Views[view](queryParams);
        
        // Execute scripts linked to this view safely
        try {
          executeViewScripts(view, queryParams);
        } catch (err) {
          console.error("Error executing view-specific scripts:", err);
        }
        
        // Refresh icons and update Active nav states
        updateActiveNavLinks(view);
        updateSEOMeta(view);
        if (window.lucide) window.lucide.createIcons();

        // Scroll back to top
        window.scrollTo(0, 0);
      }
    })
    // Animate Transition Overlay Down
    .to(overlay, {
      y: "-100%",
      duration: 0.5,
      ease: "power2.inOut",
      delay: 0.1,
      onComplete: () => {
        // Reset overlay position for next transition
        gsap.set(overlay, { y: "100%" });
        
        // Trigger entrance animations for the new page elements
        animateViewEntrance();
      }
    });
}

function parseQueryParams(hash) {
  const params = {};
  const splitHash = hash.split("?");
  if (splitHash.length > 1) {
    const rawParams = splitHash[1].split("&");
    rawParams.forEach(p => {
      const parts = p.split("=");
      if (parts.length === 2) {
        params[parts[0]] = decodeURIComponent(parts[1]);
      }
    });
  }
  return params;
}

function updateActiveNavLinks(activeView) {
  document.querySelectorAll("header .nav-links a, .nav-drawer a").forEach(link => {
    const dataLink = link.getAttribute("data-link");
    if (dataLink === activeView) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

function updateSEOMeta(view) {
  const seo = SEO_CONFIG[view] || SEO_CONFIG.home;
  document.title = seo.title;
  
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute("content", seo.description);
  }
}

// --- Page-specific Scripts Setup ---
function executeViewScripts(view, params) {
  switch(view) {
    case "home":
      ThreeScenes.initHeroScene("hero-3d-canvas");
      initStatsCounters();
      break;
    case "commercial":
      ThreeScenes.initCommercialHeroScene("commercial-3d-canvas");
      initSavingsSimulator();
      break;
    case "about":
      ThreeScenes.initAboutScene("about-3d-canvas");
      initStatsCounters();
      initTimelineScroll();
      break;
    case "products":
      initProductsPage(params);
      break;
    case "guide":
      initGuidePage(params);
      break;
    case "gallery":
      initGalleryPage(params);
      break;
    case "contact":
      ThreeScenes.initContactScene("contact-3d-canvas");
      initContactForms();
      break;
  }
}

// --- Entrance Animations (GSAP) ---
function animateViewEntrance() {
  gsap.from(".reveal-up", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out"
  });

  gsap.from(".reveal-fade", {
    opacity: 0,
    duration: 1.2,
    ease: "power2.out"
  });

  // Bind magnetic animations for buttons if desired
  document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    });
  });
}

// --- Interactive View Helpers ---

// Counters
function initStatsCounters() {
  const counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    const target = parseFloat(counter.getAttribute("data-target"));
    const suffix = counter.getAttribute("data-suffix") || "";
    const prefix = counter.getAttribute("data-prefix") || "";
    
    const obj = { value: 0 };
    gsap.to(obj, {
      value: target,
      duration: 2,
      scrollTrigger: {
        trigger: counter,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      onUpdate: () => {
        if (target % 1 === 0) {
          counter.innerHTML = prefix + Math.floor(obj.value).toLocaleString() + suffix;
        } else {
          counter.innerHTML = prefix + obj.value.toFixed(1) + suffix;
        }
      }
    });
  });
}

// About Timeline scroll trigger
function initTimelineScroll() {
  if (!document.querySelector(".timeline-item")) return;
  
  gsap.utils.toArray(".timeline-item").forEach(item => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      x: item.classList.contains("right") ? 50 : -50,
      duration: 0.8,
      ease: "power2.out"
    });
  });
}

// Home 2 savings calculator
function initSavingsSimulator() {
  const roof = document.getElementById("sim-roof");
  const rainfall = document.getElementById("sim-rainfall");
  const valRoof = document.getElementById("sim-roof-val");
  const valRain = document.getElementById("sim-rainfall-val");
  const calcSavings = document.getElementById("sim-result-savings");
  const calcCash = document.getElementById("sim-result-cash");

  if (!roof) return;

  function update() {
    const area = parseFloat(roof.value);
    const rain = parseFloat(rainfall.value);
    valRoof.textContent = area.toLocaleString() + " m²";
    valRain.textContent = rain + " mm";
    
    // RWH Runoff estimation: Area * Rainfall * Runoff Coeff (0.85 for concrete roof) * Filter Efficiency (0.9)
    const annualHarvest = Math.round(area * rain * 0.85 * 0.9);
    calcSavings.textContent = annualHarvest.toLocaleString() + " Liters / yr";
    
    // Average price of water per 1000L in premium commercial sector (simulated as $4.50)
    const cashValue = Math.round((annualHarvest / 1000) * 4.5);
    calcCash.textContent = "$" + cashValue.toLocaleString();
  }

  roof.addEventListener("input", update);
  rainfall.addEventListener("input", update);
  update();
}

// Products Filter, search, and calculators
function initProductsPage(params) {
  // Category Filter Trigger
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const searchInput = document.getElementById("product-search");
  
  // Apply initial url category query if present
  if (params && params.cat) {
    applyFilter(params.cat);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-category");
      applyFilter(category);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const term = searchInput.value.toLowerCase();
      productCards.forEach(card => {
        const title = card.querySelector(".card-title").textContent.toLowerCase();
        const desc = card.querySelector(".card-desc").textContent.toLowerCase();
        const category = card.getAttribute("data-category");
        const activeBtn = document.querySelector(".filter-btn.active");
        const activeCat = activeBtn ? activeBtn.getAttribute("data-category") : "all";

        const matchesSearch = title.includes(term) || desc.includes(term);
        const matchesCategory = activeCat === "all" || category === activeCat;

        if (matchesSearch && matchesCategory) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  function applyFilter(category) {
    filterBtns.forEach(btn => {
      if (btn.getAttribute("data-category") === category) {
        btn.classList.add("active");
        btn.classList.add("btn-primary");
        btn.classList.remove("btn-secondary");
      } else {
        btn.classList.remove("active");
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-secondary");
      }
    });

    const term = searchInput ? searchInput.value.toLowerCase() : "";

    productCards.forEach(card => {
      const cardCat = card.getAttribute("data-category");
      const title = card.querySelector(".card-title").textContent.toLowerCase();
      const desc = card.querySelector(".card-desc").textContent.toLowerCase();
      
      const matchesSearch = term === "" || title.includes(term) || desc.includes(term);
      const matchesCategory = category === "all" || cardCat === category;

      if (matchesCategory && matchesSearch) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }

  // Comparison buttons trigger
  document.querySelectorAll(".compare-checkbox").forEach(chk => {
    const prodId = chk.getAttribute("data-id");
    
    // check state
    const exists = AppState.compareList.find(p => p.id === prodId);
    chk.checked = !!exists;

    chk.addEventListener("change", (e) => {
      if (chk.checked) {
        if (AppState.compareList.length >= 3) {
          alert("You can compare a maximum of 3 products at a time.");
          chk.checked = false;
          return;
        }
        
        // Find product details
        const card = chk.closest(".product-card");
        const product = {
          id: prodId,
          name: card.querySelector(".card-title").textContent,
          category: card.getAttribute("data-category"),
          capacity: card.querySelector("[data-spec='capacity']").textContent,
          material: card.querySelector("[data-spec='material']").textContent,
          warranty: card.querySelector("[data-spec='warranty']").textContent,
          durability: card.querySelector("[data-spec='durability']").textContent,
        };
        
        AppState.compareList.push(product);
      } else {
        AppState.compareList = AppState.compareList.filter(p => p.id !== prodId);
      }
      
      updateCompareWidget();
    });
  });

  updateCompareWidget();

  // Capacity Calculator & 3D Visualizer Linkage
  const capDiameter = document.getElementById("calc-diameter");
  const capHeight = document.getElementById("calc-height");
  const capDiameterVal = document.getElementById("calc-diameter-val");
  const capHeightVal = document.getElementById("calc-height-val");
  
  const outCapacity = document.getElementById("calc-out-capacity");
  const outHeight = document.getElementById("calc-out-height");
  const outWeight = document.getElementById("calc-out-weight");
  
  if (capDiameter && capHeight) {
    // Start ThreeJS scene for capacity visualizer
    ThreeScenes.initCapacityScene("capacity-3d-canvas");

    function updateCapacity() {
      const d = parseFloat(capDiameter.value);
      const h = parseFloat(capHeight.value);
      
      capDiameterVal.textContent = d.toFixed(1) + " m";
      capHeightVal.textContent = h.toFixed(1) + " m";
      
      // Volume in m3 = PI * (d/2)^2 * h
      const r = d / 2;
      const volumeM3 = Math.PI * Math.pow(r, 2) * h;
      const capacityLiters = Math.round(volumeM3 * 1000);
      
      outCapacity.textContent = capacityLiters.toLocaleString() + " L";
      outHeight.textContent = h.toFixed(1) + " meters";
      // Weight of empty premium steel shell estimated based on surface area
      const surfaceArea = Math.PI * d * h + Math.PI * Math.pow(r, 2);
      const weightKg = Math.round(surfaceArea * 38);
      outWeight.textContent = weightKg.toLocaleString() + " kg";
      
      // Update ThreeJS model dimensions & fill line
      ThreeScenes.updateCapacityModel(r, h);
    }

    capDiameter.addEventListener("input", updateCapacity);
    capHeight.addEventListener("input", updateCapacity);
    updateCapacity();
  }
}

// Compare Floating Bar Widget & Modal Generator
function updateCompareWidget() {
  let widget = document.getElementById("compare-float-widget");
  
  if (AppState.compareList.length === 0) {
    if (widget) widget.remove();
    return;
  }
  
  if (!widget) {
    widget = document.createElement("div");
    widget.id = "compare-float-widget";
    widget.className = "glass";
    widget.style.cssText = "position:fixed; bottom:100px; left:50%; transform:translateX(-50%); z-index:90; padding:12px 24px; border-radius:30px; display:flex; align-items:center; gap:16px; box-shadow:var(--shadow-lg); font-size:0.9rem;";
    document.body.appendChild(widget);
  }
  
  widget.innerHTML = `
    <span>Comparing <strong>${AppState.compareList.length}</strong> product${AppState.compareList.length > 1 ? 's' : ''}</span>
    <button class="btn btn-primary" id="open-compare-modal-btn" style="padding: 6px 16px; font-size:0.85rem; border-radius:15px;">Compare Specs</button>
    <button id="clear-compare-btn" style="background:none; border:none; color:var(--text-tertiary); cursor:pointer; font-size:0.8rem;">Clear</button>
  `;
  
  document.getElementById("open-compare-modal-btn").addEventListener("click", () => {
    buildComparisonModal();
    document.getElementById("comparison-modal").classList.add("open");
  });
  
  document.getElementById("clear-compare-btn").addEventListener("click", () => {
    AppState.compareList = [];
    document.querySelectorAll(".compare-checkbox").forEach(chk => chk.checked = false);
    updateCompareWidget();
  });
}

function buildComparisonModal() {
  const table = document.getElementById("comparison-table");
  if (!table) return;
  
  const list = AppState.compareList;
  if (list.length === 0) return;
  
  let headerHtml = `<tr><th>Specification</th>`;
  let catHtml = `<tr><td>Category</td>`;
  let capHtml = `<tr><td>Capacity</td>`;
  let matHtml = `<tr><td>Material</td>`;
  let warHtml = `<tr><td>Warranty</td>`;
  let durHtml = `<tr><td>Durability / Load</td>`;
  let actHtml = `<tr><td>Action</td>`;
  
  list.forEach(p => {
    headerHtml += `<th>${p.name}</th>`;
    catHtml += `<td>${p.category.toUpperCase()}</td>`;
    capHtml += `<td>${p.capacity}</td>`;
    matHtml += `<td>${p.material}</td>`;
    warHtml += `<td>${p.warranty}</td>`;
    durHtml += `<td>${p.durability}</td>`;
    actHtml += `<td><button class="btn btn-primary open-inquiry" style="padding:6px 12px; font-size:0.8rem; border-radius:15px;">Inquire Details</button></td>`;
  });
  
  headerHtml += `</tr>`;
  catHtml += `</tr>`;
  capHtml += `</tr>`;
  matHtml += `</tr>`;
  warHtml += `</tr>`;
  durHtml += `</tr>`;
  actHtml += `</tr>`;
  
  table.innerHTML = headerHtml + catHtml + capHtml + matHtml + warHtml + durHtml + actHtml;
}

// Guide Page scripts
function initGuidePage(params) {
  // Guide ROI calculation logic
  const roof = document.getElementById("roi-roof");
  const rain = document.getElementById("roi-rain");
  const roofVal = document.getElementById("roi-roof-val");
  const rainVal = document.getElementById("roi-rain-val");
  
  const outVol = document.getElementById("roi-out-volume");
  const outSavings = document.getElementById("roi-out-savings");
  const outTimeline = document.getElementById("roi-out-payback");
  const outCo2 = document.getElementById("roi-out-co2");

  if (roof && rain) {
    function updateROI() {
      const area = parseFloat(roof.value);
      const precip = parseFloat(rain.value);
      
      roofVal.textContent = area.toLocaleString() + " m²";
      rainVal.textContent = precip + " mm";
      
      // Annual Harvesting Volume: Area * precipitation * runoff coefficient (0.9) * filter efficiency (0.9)
      const harvestLiters = Math.round(area * precip * 0.9 * 0.9);
      outVol.textContent = harvestLiters.toLocaleString() + " Liters / yr";
      
      // Local water rate: simulated as $4.85 per 1,000 liters
      const annualSavings = Math.round((harvestLiters / 1000) * 4.85);
      outSavings.textContent = "$" + annualSavings.toLocaleString() + " / yr";
      
      // Payback Period: cost of premium installation ($8,500 base system) / annual savings
      const baseSystemCost = 8500 + (area * 3.5); // base price scaled with roof area
      const paybackYears = baseSystemCost / annualSavings;
      
      if (annualSavings === 0) {
        outTimeline.textContent = "N/A";
      } else {
        outTimeline.textContent = paybackYears.toFixed(1) + " Years";
      }
      
      // CO2 reduction (simulated value of offset municipal pumping energy: 0.35kg CO2 per 1000L)
      const co2Offset = (harvestLiters / 1000) * 0.35;
      outCo2.textContent = co2Offset.toFixed(1) + " kg / yr";
    }

    roof.addEventListener("input", updateROI);
    rain.addEventListener("input", updateROI);
    updateROI();
  }

  // Scroll to section hash parameter helper
  if (params && params.section) {
    const el = document.getElementById(params.section);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }
}

// Gallery Accordions & Filters
function initGalleryPage(params) {
  // Gallery filters
  const galBtns = document.querySelectorAll(".gal-filter-btn");
  const galItems = document.querySelectorAll(".gallery-item");

  galBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter");
      
      galBtns.forEach(b => b.classList.remove("active", "btn-primary"));
      galBtns.forEach(b => b.classList.add("btn-secondary"));
      
      btn.classList.add("active", "btn-primary");
      btn.classList.remove("btn-secondary");

      galItems.forEach(item => {
        if (cat === "all" || item.getAttribute("data-category") === cat) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
      
      // refresh layouts if required
    });
  });

  // Lightbox binders
  document.querySelectorAll(".lightbox-trigger").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      const src = img ? img.getAttribute("src") : "";
      const lightbox = document.getElementById("lightbox");
      const lightboxImg = document.getElementById("lightbox-img");
      
      if(src) {
        lightboxImg.setAttribute("src", src);
        lightbox.classList.add("open");
      }
    });
  });

  // Accorion FAQ
  document.querySelectorAll(".faq-header").forEach(header => {
    header.addEventListener("click", () => {
      const item = header.closest(".faq-item");
      const body = item.querySelector(".faq-body");
      const isActive = item.classList.contains("active");
      
      // Collapse other items
      document.querySelectorAll(".faq-item").forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          otherItem.querySelector(".faq-body").style.maxHeight = 0;
        }
      });

      if (isActive) {
        item.classList.remove("active");
        body.style.maxHeight = 0;
      } else {
        item.classList.add("active");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  // URL routing triggers
  if (params && params.section) {
    const el = document.getElementById(params.section);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }
}

// Contact form triggers
function initContactForms() {
  const genForm = document.getElementById("contact-form");
  const consultForm = document.getElementById("consult-form");
  
  if (genForm) {
    genForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Consultation request successfully submitted! Our engineering lead will call you within 2 hours.");
      genForm.reset();
    });
  }
  
  if (consultForm) {
    consultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Detailed consultation successfully submitted! An analyst will contact you shortly.");
      consultForm.reset();
    });
  }
}
