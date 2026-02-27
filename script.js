const search = document.querySelector("#search");
const recipes = document.querySelectorAll(".recipes");

search.addEventListener("keyup", (event) => {
    const word = event.target.value.toLowerCase();
    recipes.forEach(item => {
        const text = item.querySelector("p").textContent.toLowerCase();
        item.style.display = text.includes(word) ? "block" : "none";
    });
});
