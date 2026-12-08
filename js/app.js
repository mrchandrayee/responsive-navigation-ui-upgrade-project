(() => {
  const toast = document.getElementById("toast");
  let toastTimer;
  const notify = message => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
  };

  const basicToggle = document.querySelector(".basic-toggle");
  const basicPreview = document.getElementById("basicPreview");
  const basicClose = document.querySelector(".preview-close");
  function setBasic(open) {
    basicPreview.classList.toggle("open", open);
    basicToggle.setAttribute("aria-expanded", String(open));
    basicToggle.setAttribute("aria-label", open ? "Close basic navigation" : "Open basic navigation");
    basicToggle.innerHTML = open ? '<span class="cross-line"></span><span class="cross-line"></span>' : "<span></span><span></span><span></span>";
    if (open) basicPreview.querySelector("a").focus();
  }
  basicToggle.addEventListener("click", () => setBasic(!basicPreview.classList.contains("open")));
  basicClose.addEventListener("click", () => { setBasic(false); basicToggle.focus(); });

  const premiumToggle = document.querySelector(".premium-toggle");
  const drawer = document.getElementById("premiumDrawer");
  const overlay = document.getElementById("premiumOverlay");
  const drawerClose = document.querySelector(".drawer-close");
  function setPremium(open) {
    drawer.classList.toggle("open", open);
    overlay.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    premiumToggle.setAttribute("aria-expanded", String(open));
    premiumToggle.setAttribute("aria-label", open ? "Close premium navigation" : "Open premium navigation");
    document.body.classList.toggle("menu-open", open);
    if (open) drawer.querySelector("a").focus();
    else premiumToggle.focus();
  }
  premiumToggle.addEventListener("click", () => setPremium(!drawer.classList.contains("open")));
  drawerClose.addEventListener("click", () => setPremium(false));
  overlay.addEventListener("click", () => setPremium(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      setBasic(false);
      if (drawer.classList.contains("open")) setPremium(false);
    }
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const group = link.closest("nav");
      group.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
      link.classList.add("active");
      if (link.closest(".drawer-links")) setPremium(false);
      if (link.closest(".preview-links")) setBasic(false);
      notify(`${link.textContent.trim()} selected`);
    });
  });
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    if (link.classList.contains("nav-link")) return;
    link.addEventListener("click", event => {
      const target = link.getAttribute("href");
      if (target && target !== "#home" && !["#facebook","#instagram","#youtube"].includes(target)) {
        event.preventDefault();
        notify(link.textContent.trim() + " selected");
      }
      if (link.classList.contains("get-started")) notify("Get Started selected");
    });
  });

  // Reset mobile-only navigation states when returning to desktop width.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) {
      setBasic(false);
      if (drawer.classList.contains("open")) setPremium(false);
    }
  });
})();