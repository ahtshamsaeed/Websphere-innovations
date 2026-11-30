(() => {
  const filters = Array.from(document.querySelectorAll('.project-filters input[type="radio"]'));
  const filterBar = document.querySelector(".project-filters");
  const projectGrid = document.querySelector(".project-grid");
  const cards = projectGrid ? Array.from(projectGrid.querySelectorAll(".project-card")) : [];
  const projectsButton = document.querySelector(".projects-button");
  const projectsButtonLabel = projectsButton
    ? projectsButton.querySelector("[data-projects-button-label]")
    : null;
  const queryKey = "e-filter-781bf91-category";
  const visibleCardLimit = 5;
  let selectedCategory = "all";
  let showAllProjects = false;
  let hasScrolledPastFilters = false;
  let lastScrollY = window.scrollY;

  if (!filters.length || !filterBar || !cards.length || !projectGrid) return;

  const getCategoryFromUrl = () => {
    const category = new URLSearchParams(window.location.search).get(queryKey);
    return filters.some((filter) => filter.dataset.projectCategory === category) ? category : "all";
  };

  const renderProjects = () => {
    const matchingCards = [];

    cards.forEach((card) => {
      const categories = card.dataset.categories.split(/\s+/);
      const matches = selectedCategory === "all" || categories.includes(selectedCategory);
      card.hidden = !matches;
      if (matches) matchingCards.push(card);
    });

    matchingCards.forEach((card, index) => {
      card.hidden = !showAllProjects && index >= visibleCardLimit;
    });

    const canShowMore = matchingCards.length > visibleCardLimit;
    if (projectsButton) {
      projectsButton.hidden = !canShowMore;
      projectsButton.setAttribute("aria-expanded", String(showAllProjects && canShowMore));
      if (projectsButtonLabel) {
        projectsButtonLabel.textContent = showAllProjects
          ? "Show Fewer Projects"
          : "View All Projects";
      }
    }
  };

  const applyFilter = (category) => {
    const selectedFilter =
      filters.find((filter) => filter.dataset.projectCategory === category) || filters[0];
    selectedFilter.checked = true;
    selectedCategory = selectedFilter.dataset.projectCategory;
    showAllProjects = false;
    renderProjects();
  };

  const updateUrl = (category, replace = false) => {
    const url = new URL(window.location.href);
    if (category === "all") {
      url.searchParams.delete(queryKey);
    } else {
      url.searchParams.set(queryKey, category);
    }
    const state = { projectCategory: category };
    const address = `${url.pathname}${url.search}${url.hash}`;
    if (replace) {
      window.history.replaceState(state, "", address);
    } else {
      window.history.pushState(state, "", address);
    }
  };

  applyFilter(getCategoryFromUrl());

  filterBar.addEventListener("change", (event) => {
    const filter = event.target;
    if (!(filter instanceof HTMLInputElement) || !filters.includes(filter)) return;

    const category = filter.dataset.projectCategory;
    applyFilter(category);
    updateUrl(category);
  });

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;
      const filterBounds = filterBar.getBoundingClientRect();

      if (filterBounds.bottom < 0) {
        hasScrolledPastFilters = true;
      }

      if (
        currentScrollY < lastScrollY &&
        hasScrolledPastFilters &&
        filterBounds.top >= 0 &&
        filterBounds.top < window.innerHeight
      ) {
        hasScrolledPastFilters = false;
        if (selectedCategory !== "all") {
          applyFilter("all");
          updateUrl("all", true);
        }
      }

      lastScrollY = currentScrollY;
    },
    { passive: true },
  );

  if (projectsButton) {
    projectsButton.addEventListener("click", () => {
      if (projectsButton.hidden) return;
      showAllProjects = !showAllProjects;
      renderProjects();

      if (!showAllProjects) {
        document
          .querySelector(".projects-heading")
          .scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  window.addEventListener("popstate", () => applyFilter(getCategoryFromUrl()));
})();
