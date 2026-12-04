(() => {
  const search = document.getElementById("model-search");
  const category = document.getElementById("model-category");
  const cards = [...document.querySelectorAll("[data-model-categories]")];
  function filter() {
    let visible = 0;
    for (const card of cards) {
      card.hidden =
        !card.textContent
          .toLowerCase()
          .includes(search.value.trim().toLowerCase()) ||
        (category.value &&
          !card.dataset.modelCategories.split(",").includes(category.value));
      if (!card.hidden) visible++;
    }
    document.getElementById("model-count").textContent = visible
      ? visible + (visible === 1 ? " profile" : " profiles")
      : "No matching models. Try another name or category.";
  }
  search.addEventListener("input", filter);
  category.addEventListener("change", filter);
})();
