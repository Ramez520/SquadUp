// SquadUp - JavaScript

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const playerCards = document.querySelectorAll(".player-card");

    if (!searchInput) {
        console.log("Search box not found!");
        return;
    }

    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase().trim();

        playerCards.forEach(function (card) {

            const playerInfo = card.textContent.toLowerCase();

            if (playerInfo.includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});
