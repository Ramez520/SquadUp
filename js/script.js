// SquadUp - JavaScript
 
console.log("Welcome to SquadUp!");
 
document.addEventListener("DOMContentLoaded", function () {
    console.log("SquadUp is ready!");
});
// Search for players
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchInput");
    const playerCards = document.querySelectorAll(".player-card");
 
    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.toLowerCase();
 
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
