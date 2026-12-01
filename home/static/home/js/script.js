
function searchDesigns() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    let cards = document.querySelectorAll(".design-card");
    let count = 0;

    cards.forEach(function(card) {

        let title = card.querySelector("h3")
            .textContent.toLowerCase();

        let designer = card.querySelector(".card-info p")
            .textContent.toLowerCase();

        if (title.includes(input) || designer.includes(input)) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noResults").style.display =
        count === 0 ? "block" : "none";
}

document.getElementById("searchInput").addEventListener(
    "keypress",
    function(event) {
        if (event.key === "Enter") {
            searchDesigns();
        }
    }
);
