console.log("VBK Visuals Javascript loaded");


const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        portfolioCards.forEach(card => {

            if (category === "all" || card.dataset.category === category) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }

        });

    });

});
