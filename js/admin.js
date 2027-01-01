/* Paneli dhe pikët lexojnë porositë e rezervimet e këtij shfletuesi. */
document.addEventListener("DOMContentLoaded", () => {
    const orders = Brewly.read("orders");
    const reservations = Brewly.read("reservations");
    // reduce mbledh vlerat e të gjitha porosive demo.
    const total = orders.reduce((sum, order) => sum + order.total, 0);
    const points = document.querySelector("#rewardPoints");
    // Rewards jep 10 pikë për çdo euro; numri rrumbullakohet poshtë.
    if (points) points.textContent = Math.floor(total * 10);
    // Në faqet pa dashboard ndalemi këtu.
    const count = document.querySelector("#adminOrders");
    if (!count) return;
    count.textContent = orders.length;
    document.querySelector("#adminValue").textContent = Brewly.money(total);
    document.querySelector("#adminReservations").textContent = reservations.length;

    // Qelizat krijohen si tekst që emrat të shfaqen siç janë shkruar.
    // Krijon rreshtat e tabelave Orders dhe Reservations.
    function fillRows(selector, rows, columns) {
        const body = document.querySelector(selector);
        if (!rows.length) return;
        body.replaceChildren();
        rows.forEach((row, index) => {
            const tr = document.createElement("tr");
            columns.forEach(column => {
                const td = document.createElement("td");
                td.textContent = column(row, index);
                tr.append(td);
            });
            body.append(tr);
        });
    }
    fillRows("#adminOrderRows", orders, [(_, index) => "#" + (index + 1), row => row.date, row => Brewly.money(row.total)]);
    fillRows("#adminReservationRows", reservations, [row => row.name, row => row.date, row => row.time, row => row.guests]);
});

