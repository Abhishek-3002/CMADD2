document.addEventListener("DOMContentLoaded", function () {
  console.log("CMADD2 website ready.");

  // Reliable mobile navigation: use a class rather than inline style toggles.
  const header = document.querySelector(".header, header");
  const menuBtn = document.querySelector(".menu-btn");
  const nav = header && header.querySelector("nav");
  if (menuBtn && nav) {
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-controls", "cmadd-mobile-nav");
    nav.id = nav.id || "cmadd-mobile-nav";
    const closeMenu = () => {
      nav.classList.remove("cmadd-nav-open");
      menuBtn.setAttribute("aria-expanded", "false");
    };
    menuBtn.addEventListener("click", function (event) {
      event.preventDefault();
      const opening = !nav.classList.contains("cmadd-nav-open");
      nav.classList.toggle("cmadd-nav-open", opening);
      menuBtn.setAttribute("aria-expanded", String(opening));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("click", event => {
      if (!nav.classList.contains("cmadd-nav-open")) return;
      if (!nav.contains(event.target) && !menuBtn.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 801px)").matches) closeMenu();
    });
  }

  // Call selector. Home has its own modal; all other pages get this shared one.
  const existingModal = document.getElementById("callModal");
  const existingOverlay = document.getElementById("cmaddGlobalCallOverlay");
  if (!existingModal && !existingOverlay) {
    const overlay = document.createElement("div");
    overlay.id = "cmaddGlobalCallOverlay";
    overlay.className = "cmadd-call-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "cmaddGlobalCallTitle");
    overlay.innerHTML = '<div class="cmadd-call-panel"><button type="button" class="cmadd-call-close" aria-label="Close call options">×</button><span style="font-size:12px;letter-spacing:2px;font-weight:800;color:#0866ff">TALK TO OUR TEAM</span><h2 id="cmaddGlobalCallTitle">Who would you like to call?</h2><p>Choose a contact and your phone will open the call screen.</p><a class="cmadd-call-choice" href="tel:8000540156"><span class="cmadd-call-avatar">A</span><span><b>Abhishek</b><small>8000540156</small></span><span class="cmadd-call-arrow">↗</span></a><a class="cmadd-call-choice" href="tel:9352642174"><span class="cmadd-call-avatar">V</span><span><b>Vishal</b><small>93526 42174</small></span><span class="cmadd-call-arrow">↗</span></a></div>';
    document.body.appendChild(overlay);
    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "cmadd-call-fab";
    fab.textContent = "☎ Call Us";
    fab.setAttribute("aria-label", "Choose a contact to call");
    document.body.appendChild(fab);
    const close = overlay.querySelector(".cmadd-call-close");
    const open = () => { overlay.classList.add("cmadd-open"); document.body.style.overflow = "hidden"; close.focus(); };
    const shut = () => { overlay.classList.remove("cmadd-open"); document.body.style.overflow = ""; fab.focus(); };
    fab.addEventListener("click", open);
    close.addEventListener("click", shut);
    overlay.addEventListener("click", event => { if (event.target === overlay) shut(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && overlay.classList.contains("cmadd-open")) shut(); });
  }


  // Live shop status uses India local time (10:00 AM–8:00 PM).
  const updateShopHours = () => {
    const status = document.getElementById("shopHoursStatus");
    const indicator = document.getElementById("shopHoursIndicator");
    const bar = document.getElementById("cmaddShopHoursBar");
    if (!status || !indicator || !bar) return;
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    const hour = Number(parts.find(p => p.type === "hour").value);
    const minute = Number(parts.find(p => p.type === "minute").value);
    const open = hour * 60 + minute >= 600 && hour * 60 + minute < 1200;
    status.textContent = open ? "OPEN NOW" : "CLOSED NOW";
    status.style.color = open ? "#15803d" : "#dc2626";
    bar.style.background = open ? "#f0fdf4" : "#fef2f2";
    bar.style.borderColor = open ? "#86efac" : "#fca5a5";
    indicator.style.background = open ? "#16a34a" : "#dc2626";
    indicator.style.boxShadow = open ? "0 0 0 5px #16a34a22" : "0 0 0 5px #dc262622";
  };
  updateShopHours();
  window.setInterval(updateShopHours, 60000);

  // Normalize telephone and WhatsApp actions for mobile Safari.
  document.querySelectorAll('a[href^="tel:"], a[href*="wa.me"]').forEach(link => {
    link.setAttribute("rel", "noopener noreferrer");
  });
});