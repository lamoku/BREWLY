/* Faqja e produktit dhe shporta përdorin të njëjtën listë lokale. */
document.addEventListener("DOMContentLoaded", () => {
    // Kjo pjesë punon në product.html kur gjendet butoni Add to cart.
    const addButton = document.querySelector("#addToCart");
    if (addButton) {
        // Lexojmë id nga adresa, p.sh. product.html?id=latte.
        const id = new URLSearchParams(location.search).get("id") || "espresso";
        const product = Brewly.products[id] || Brewly.products.espresso;
        const productId = Brewly.products[id] ? id : "espresso";
        document.querySelector("#productName").textContent = product.name;
        document.querySelector("#productDescription").textContent = product.description;
        document.querySelector("#productPrice").textContent = Brewly.money(product.price);
        const image = document.querySelector("#productImage");
        image.src = "images/" + product.image;
        image.alt = product.name;
        // Sasia merret nga fusha productQuantity në HTML.
        addButton.addEventListener("click", () => {
            const input = document.querySelector("#productQuantity");
            if (!input.reportValidity()) return;
            const quantity = Number(input.value);
            const cart = Brewly.read("cart");
            // Nëse produkti ekziston, shtojmë sasinë te rreshti ekzistues.
            const existing = cart.find(item => item.id === productId);
            if (existing) existing.quantity += quantity;
            else cart.push({ id: productId, quantity });
            Brewly.save("cart", cart);
            Brewly.updateCart();
            document.querySelector("#productMessage").textContent = "Added to your cart.";
        });
    }

    // Pjesa më poshtë punon në order.html.
    const list = document.querySelector("#cartItems");
    if (!list) return;
    const totalElement = document.querySelector("#cartTotal");
    const message = document.querySelector("#orderMessage");
    const confirm = document.querySelector("#confirmOrder");

    // Çdo ndryshim i shportës rifreskon listën dhe totalin.
    function renderCart() {
        const cart = Brewly.read("cart");
        list.replaceChildren();
        let total = 0;
        if (!cart.length) {
            const empty = document.createElement("p");
            empty.textContent = "Your cart is empty. ";
            const link = document.createElement("a");
            link.href = "menu.html";
            link.textContent = "Explore the menu";
            empty.append(link);
            list.append(empty);
        }
        cart.forEach(item => {
            const product = Brewly.products[item.id];
            if (!product) return;
            // Çmimi shumëzohet me sasinë e produktit.
            total += product.price * item.quantity;
            const row = document.createElement("div");
            row.className = "im-cart-row";
            const label = document.createElement("span");
            label.textContent = product.name + " × " + item.quantity + " · " + Brewly.money(product.price * item.quantity);
            // Krijojmë butonin Remove për secilin produkt.
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "btn im-outline im-action im-cart-remove-button";
            remove.textContent = "Remove";
            remove.addEventListener("click", () => {
                // filter mban produktet e tjera dhe ruan shportën e re.
                Brewly.save("cart", Brewly.read("cart").filter(entry => entry.id !== item.id));
                Brewly.updateCart();
                renderCart();
            });
            row.append(label, remove);
            list.append(row);
        });
        totalElement.textContent = Brewly.money(total);
        confirm.disabled = !cart.length;
        return total;
    }
    renderCart();
    // Konfirmimi ruan porosinë demo dhe zbraz shportën.
    confirm.addEventListener("click", () => {
        const cart = Brewly.read("cart");
        if (!cart.length) return;
        const total = renderCart();
        const orders = Brewly.read("orders");
        orders.push({ date: new Date().toLocaleString(), total, items: cart });
        Brewly.save("orders", orders);
        Brewly.save("cart", []);
        Brewly.updateCart();
        renderCart();
        message.textContent = "Demo order saved. Thank you!";
    });
});


