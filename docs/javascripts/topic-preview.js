(() => {
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const hidePopover = (popover) => {
    if (!popover) return;
    popover.classList.remove("is-open");
    popover.hidden = true;
  };

  const placePopover = (popover, link) => {
    const hero = link.closest(".home-hero");
    if (!hero) return;
    const heroBox = hero.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    const width = popover.offsetWidth || 416;
    const height = popover.offsetHeight || 280;
    let left = linkBox.left - heroBox.left;
    let top = linkBox.top - heroBox.top - height - 10;
    if (left + width > heroBox.width - 8) left = heroBox.width - width - 8;
    if (left < 8) left = 8;
    if (top < 8) top = linkBox.bottom - heroBox.top + 10;
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  };

  const initTopicPreview = () => {
    const launcher = document.querySelector(".topic-launcher");
    if (!launcher) return;

    let popover = document.querySelector(".topic-preview-popover");
    if (!popover) {
      popover = document.createElement("div");
      popover.className = "topic-preview-popover";
      popover.hidden = true;
      popover.setAttribute("aria-hidden", "true");
      popover.innerHTML = "<img alt=\"\" /><span></span>";
      document.querySelector(".home-hero")?.appendChild(popover);
    }

    const image = popover.querySelector("img");
    const caption = popover.querySelector("span");
    const links = [...launcher.querySelectorAll("a[data-preview]")];

    links.forEach((link) => {
      const src = link.getAttribute("data-preview");
      if (src) {
        const preload = new Image();
        preload.src = src;
      }
    });

    const show = (link) => {
      if (!canHover()) return;
      const src = link.getAttribute("data-preview");
      if (!src) return;
      image.src = src;
      image.alt = "";
      caption.textContent = link.getAttribute("data-preview-label") || link.textContent.trim();
      popover.hidden = false;
      popover.classList.add("is-open");
      placePopover(popover, link);
    };

    links.forEach((link) => {
      link.addEventListener("mouseenter", () => show(link));
      link.addEventListener("focus", () => show(link));
      link.addEventListener("mouseleave", () => hidePopover(popover));
      link.addEventListener("blur", () => hidePopover(popover));
    });
  };

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(initTopicPreview);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTopicPreview, { once: true });
  } else {
    initTopicPreview();
  }
})();
