document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Live word count & reading time on article add/update forms
  const contentInput = document.getElementById("id_content");
  const contentStats = document.getElementById("contentStats");

  if (contentInput && contentStats) {
    const updateStats = () => {
      const text = contentInput.value.trim();
      const words = text ? text.split(/\s+/).length : 0;
      const readMinutes = Math.max(1, Math.ceil(words / 200));
      const wordLabel = words === 1 ? "word" : "words";
      contentStats.textContent = `${words} ${wordLabel} \u2022 ${readMinutes} min read`;
    };

    updateStats();
    contentInput.addEventListener("input", updateStats);
  }

  // Instant search filtering & sort auto-submit on Articles page
  const searchInput = document.getElementById("articleSearchInput");
  const sortSelect = document.getElementById("articleSortSelect");
  const filterForm = document.getElementById("articleFilterForm");
  const articlesContainer = document.getElementById("articlesContainer");
  const resultsSummary = document.getElementById("resultsSummary");
  const clientEmptyState = document.getElementById("clientEmptyState");
  const clearFilterBtn = document.getElementById("clearFilterBtn");

  if (sortSelect && filterForm) {
    sortSelect.addEventListener("change", () => {
      filterForm.submit();
    });
  }

  if (searchInput && articlesContainer) {
    const cards = Array.from(articlesContainer.querySelectorAll(".article-card"));
    const totalVisibleOnPage = cards.length;

    const applyClientFilter = () => {
      const query = searchInput.value.trim().toLowerCase();
      let matched = 0;

      cards.forEach((card) => {
        const haystack = card.getAttribute("data-search-text") || "";
        const isMatch = !query || haystack.includes(query);
        card.classList.toggle("is-hidden", !isMatch);
        if (isMatch) {
          matched += 1;
        }
      });

      if (clientEmptyState) {
        clientEmptyState.classList.toggle("is-hidden", matched > 0);
      }

      if (resultsSummary) {
        if (query) {
          resultsSummary.textContent = `Showing ${matched} matching article${matched === 1 ? "" : "s"} for "${searchInput.value.trim()}".`;
        } else {
          resultsSummary.textContent = `Showing ${totalVisibleOnPage} article${totalVisibleOnPage === 1 ? "" : "s"}.`;
        }
      }
    };

    searchInput.addEventListener("input", applyClientFilter);

    if (clearFilterBtn) {
      clearFilterBtn.addEventListener("click", () => {
        searchInput.value = "";
        applyClientFilter();
        searchInput.focus();
      });
    }
  }
});
