window.Brewly = {
    // Këtu ndryshohen emrat, çmimet dhe fotot në faqen e detajeve.
    // Për çmimet e kartelave ndrysho edhe tekstin në index.html, menu.html ose gallery.html.
    products: {
        espresso: { name: "Espresso", price: 1.8, image: "espresso.jpg", description: "A concentrated, full-bodied double shot." },
        cappuccino: { name: "Cappuccino", price: 2.8, image: "cappuccino.jpg", description: "Espresso with silky milk and a soft foam crown." },
        latte: { name: "House Latte", price: 3.2, image: "latte.jpg", description: "A smooth espresso and steamed milk pairing." },
        "cold-brew": { name: "Cold Brew", price: 3.5, image: "cold-brew.jpg", description: "Slow-steeped coffee served over ice." },
        "macchiato": { name: "Macchiato", price: 2.2, image: "macchiato.jpg", description: "Espresso marked with a little steamed milk." },
        "mocha": { name: "Caffè Mocha", price: 3.6, image: "mocha.jpg", description: "Espresso, chocolate and steamed milk." },
        "iced-latte": { name: "Iced Latte", price: 3.5, image: "iced-latte.jpg", description: "Espresso and chilled milk served over ice." },
        "lemonade": { name: "Lemonade", price: 2.8, image: "lemonade.jpg", description: "Fresh lemon juice with chilled water." },
        "iced-tea": { name: "Iced Tea", price: 2.9, image: "iced-tea.jpg", description: "Brewed tea served over ice with lemon." },
        "mango-smoothie": { name: "Mango Smoothie", price: 3.8, image: "mango-smoothie.jpg", description: "Blended mango and milk served chilled." },
        "cheesecake": { name: "Cheesecake", price: 4.2, image: "cheesecake.jpg", description: "Creamy cheesecake on a biscuit base." },
        "tiramisu": { name: "Tiramisu", price: 4.5, image: "tiramisu.jpg", description: "Layers of coffee, mascarpone and cocoa." },
        "brownie": { name: "Chocolate Brownie", price: 2.9, image: "brownie.jpg", description: "A rich chocolate brownie." },
        "chocolate-cake": { name: "Chocolate Cake", price: 4.2, image: "chocolate-cake.jpg", description: "Chocolate sponge with a smooth topping." },
        pastry: { name: "Caramel Sundae", price: 2.4, image: "pastry.jpg", description: "Vanilla ice cream finished with caramel." }
    },
    // Lexojmë listat e ruajtura në këtë shfletues.
    // JSON.parse e kthen tekstin e ruajtur në listë JavaScript.
    read(key) {
        try { return JSON.parse(localStorage.getItem("brewly_" + key)) || []; }
        catch { return []; }
    },
    // JSON.stringify e kthen listën në tekst për localStorage.
    save(key, value) { localStorage.setItem("brewly_" + key, JSON.stringify(value)); },
    // toFixed(2) shfaq dy shifra pas presjes, p.sh. €1.80.
    money(value) { return "€" + value.toFixed(2); },
    // Numëron njësitë në shportë dhe përditëson numrin pranë Cart.
    updateCart() {
        const count = this.read("cart").reduce((sum, item) => sum + item.quantity, 0);
        document.querySelectorAll("#cartCount").forEach(element => element.textContent = count);
    }
};

// Presim që HTML të jetë lexuar para se të kërkojmë elementet.
document.addEventListener("DOMContentLoaded", () => {
    Brewly.updateCart();
    // Formulari i kontaktit ruan mesazhin vetëm për demonstrim.
    const form = document.querySelector("#contactForm");
    if (form) form.addEventListener("submit", event => {
        // Ndal rifreskimin e formularit që mesazhi të ruhet lokalisht.
        event.preventDefault();
        const messages = Brewly.read("messages");
        messages.push({
            name: document.querySelector("#contactName").value.trim(),
            email: document.querySelector("#contactEmail").value.trim(),
            message: document.querySelector("#contactText").value.trim()
        });
        Brewly.save("messages", messages);
        document.querySelector("#contactMessage").textContent = "Message saved in this browser.";
        form.reset();
    });
});

