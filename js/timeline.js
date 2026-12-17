/* ==========================================================================
   Interactive Biography Vertical Timeline
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

(() => {
  const timeline = document.getElementById("biography-timeline");
  if (!timeline) return;

  const nodes = Array.from(timeline.querySelectorAll(".timeline-node"));
  const filterButtons = Array.from(document.querySelectorAll("[data-timeline-filter]"));
  const toggleAllBtn = document.getElementById("timeline-toggle-all");

  const setNodeExpanded = (node, expanded) => {
    node.classList.toggle("is-expanded", expanded);
    const trigger = node.querySelector(".timeline-trigger");
    if (trigger) {
      trigger.setAttribute("aria-expanded", String(expanded));
    }
  };

  nodes.forEach((node) => {
    const trigger = node.querySelector(".timeline-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const currentlyExpanded = node.classList.contains("is-expanded");
      setNodeExpanded(node, !currentlyExpanded);
      syncToggleAllLabel();
    });
  });

  const syncToggleAllLabel = () => {
    if (!toggleAllBtn) return;
    const visibleNodes = nodes.filter((node) => !node.hidden);
    const allExpanded = visibleNodes.length > 0 && visibleNodes.every((node) => node.classList.contains("is-expanded"));
    toggleAllBtn.textContent = allExpanded ? "Collapse All" : "Expand All";
  };

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const visibleNodes = nodes.filter((node) => !node.hidden);
      const shouldExpand = !visibleNodes.every((node) => node.classList.contains("is-expanded"));
      visibleNodes.forEach((node) => setNodeExpanded(node, shouldExpand));
      syncToggleAllLabel();
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const era = button.getAttribute("data-timeline-filter") || "all";

      filterButtons.forEach((btn) => btn.classList.toggle("is-active", btn === button));

      nodes.forEach((node) => {
        const nodeEra = node.getAttribute("data-era");
        const visible = era === "all" || nodeEra === era;
        node.hidden = !visible;
      });

      syncToggleAllLabel();
    });
  });

  syncToggleAllLabel();
})();
