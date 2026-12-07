// TP4: dynamically create every card from the dishes array.
function renderDishes() {
  const categories = ["soup", "main_course", "beverage"];
  for (const category of categories) {
    const container = document.querySelector(`.dishes[data-category="${category}"]`);
    if (!container) continue;
    container.replaceChildren();
    const sorted = dishes.filter(dish => dish.category === category)
      .sort((a, b) => a.name.localeCompare(b.name, "ru"));
    for (const dish of sorted) {
      const card = document.createElement("div");
      card.className = "dish";
      card.dataset.dish = dish.keyword;
      const img = document.createElement("img");
      img.src = dish.image;
      img.alt = dish.name;
      const price = document.createElement("p");
      price.className = "price";
      price.textContent = `${dish.price} руб.`;
      const name = document.createElement("p");
      name.className = "dish-name";
      name.textContent = dish.name;
      const weight = document.createElement("p");
      weight.className = "weight";
      weight.textContent = dish.count;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Добавить";
      button.setAttribute("aria-pressed", "false");
      card.append(img, price, name, weight, button);
      container.append(card);
    }
  }
}
renderDishes();
