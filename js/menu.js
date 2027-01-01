/* Filtrat shfaqin produktet e kategorisë së zgjedhur. */
document.addEventListener("DOMContentLoaded", () => {
    // Lexojmë butonat me data-filter nga menu.html.
    const filters = document.querySelectorAll("[data-filter]");
    // Çdo kartelë ka data-category për krahasim me filtrin.
    const products = document.querySelectorAll("#menuProducts .im-product");
    filters.forEach(button => {
        button.setAttribute("aria-pressed", String(button.classList.contains("active")));
        button.addEventListener("click", () => {
            // Vetëm butoni i zgjedhur merr klasën active.
            filters.forEach(filter => {
                filter.classList.toggle("active", filter === button);
                filter.setAttribute("aria-pressed", String(filter === button));
            });
            // d-none fsheh kartelat që nuk i përkasin kategorisë.
            products.forEach(product => {
                product.classList.toggle("d-none", button.dataset.filter !== "All" && product.dataset.category !== button.dataset.filter);
            });
        });
    });
});

