// TP4: selection, order summary, pricing, form submission.
const orderForm = document.getElementById("order-form");
const deliverySpecific = document.getElementById("delivery-specific");
const deliveryTime = document.getElementById("delivery-time");
const chosen = {soup:null, main_course:null, beverage:null};
const labels = {soup:"Суп", main_course:"Главное блюдо", beverage:"Напиток"};
const hiddenNames = {soup:"soup", main_course:"main_course", beverage:"beverage"};
const summary = document.getElementById("order-summary");
const emptyMessage = document.getElementById("order-empty");
const selectedList = document.getElementById("order-selected");
const totalBlock = document.getElementById("order-total");
const totalPrice = document.getElementById("total-price");

function displaySelection() {
  const anySelected = Object.values(chosen).some(Boolean);
  emptyMessage.hidden = anySelected;
  selectedList.hidden = !anySelected;
  totalBlock.hidden = !anySelected;
  selectedList.replaceChildren();
  let sum = 0;
  for (const category of Object.keys(chosen)) {
    const dish = chosen[category];
    const wrapper = document.createElement("div");
    wrapper.className = "selected-category";
    const heading = document.createElement("h4");
    heading.textContent = labels[category];
    const detail = document.createElement("p");
    detail.textContent = dish ? `${dish.name} — ${dish.price} руб.` : (category === "beverage" ? "Напиток не выбран" : "Блюдо не выбрано");
    wrapper.append(heading,detail);
    selectedList.append(wrapper);
    const hidden = document.getElementById(`chosen-${category}`);
    hidden.value = dish ? dish.keyword : "";
    if (dish) sum += dish.price;
  }
  totalPrice.textContent = `${sum} руб.`;
  document.querySelectorAll(".dish").forEach(card => {
    const dish = dishes.find(item => item.keyword === card.dataset.dish);
    const active = Boolean(dish && chosen[dish.category]?.keyword === dish.keyword);
    card.classList.toggle("selected", active);
    card.querySelector("button").setAttribute("aria-pressed", String(active));
  });
}

document.querySelectorAll(".dishes").forEach(container => {
  container.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !container.contains(button)) return;
    const card = button.closest(".dish[data-dish]");
    if (!card) return;
    const dish = dishes.find(item => item.keyword === card.dataset.dish);
    if (!dish) return;
    chosen[dish.category] = dish;
    displaySelection();
  });
});

function updateDeliveryTimeRequirement() {
  deliveryTime.required = deliverySpecific.checked;
  deliveryTime.disabled = !deliverySpecific.checked;
  if (!deliverySpecific.checked) deliveryTime.value = "";
}
orderForm.addEventListener("change", updateDeliveryTimeRequirement);
orderForm.addEventListener("reset", (event) => {
  // Keep TP3's deliberate clear-all behavior (including checked newsletter).
  event.preventDefault();
  for (const element of orderForm.elements) {
    if (element instanceof HTMLInputElement) {
      if (["checkbox", "radio"].includes(element.type)) element.checked = false;
      else if (!["submit", "reset", "hidden"].includes(element.type)) element.value = "";
    } else if (element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement) {
      element.value = "";
    }
  }
  for (const category of Object.keys(chosen)) chosen[category] = null;
  updateDeliveryTimeRequirement();
  displaySelection();
});
updateDeliveryTimeRequirement();
displaySelection();
