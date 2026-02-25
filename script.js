const recipes = [
  {
    name: "Greek Yogurt & Berries",
    time: "10–15 mins",
    ingredients: ["yogurt", "berries"]
  },
  {
    name: "Avocado Toast",
    time: "10 mins",
    ingredients: ["avocado", "bread"]
  },
  {
    name: "Hummus & Veggies",
    time: "15 mins",
    ingredients: ["hummus", "carrots"]
  },
  {
    name: "Peanut Butter Banana",
    time: "10 mins",
    ingredients: ["banana", "peanut butter"]
  }
];

const grid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");

function renderRecipes(list) {
  grid.innerHTML = "";

  list.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-image"></div>
      <strong>${recipe.name}</strong>
      <div class="time">${recipe.time}</div>
    `;

    grid.appendChild(card);
  });
}

document.getElementById("searchBtn").addEventListener("click", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = recipes.filter(r =>
    r.ingredients.some(i => i.includes(query))
  );
  renderRecipes(filtered.length ? filtered : recipes);
});

renderRecipes(recipes);