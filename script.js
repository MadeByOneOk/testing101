
const search = document.getElementById("search");
const games = document.querySelectorAll(".game");

search.addEventListener("input", () => {
    const query = search.value.toLowerCase();

    games.forEach(game => {
        const name = game.dataset.name.toLowerCase();

        game.style.display = name.includes(query)
            ? ""
            : "none";
    });
});
