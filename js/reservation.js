/* Rezervimet ruhen lokalisht dhe kontrollohen para ruajtjes. */
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#reservationForm");
    if (!form) return;
    const date = document.querySelector("#visitDate");
    // Data minimale nuk lejon zgjedhjen e një dite të kaluar.
    const today = new Date();
    date.min = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    form.addEventListener("submit", event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        // FormData lexon fushat sipas atributit name në HTML.
        const data = new FormData(form);
        const reservations = Brewly.read("reservations");
        reservations.push({
            name: data.get("guestName").trim(),
            email: data.get("guestEmail").trim(),
            date: data.get("visitDate"),
            time: data.get("visitTime"),
            guests: Number(data.get("guestCount"))
        });
        // Ruajmë rezervimin në shfletues për ta shfaqur në dashboard.
        Brewly.save("reservations", reservations);
        document.querySelector("#reservationMessage").textContent = "Reservation saved in this browser.";
        form.reset();
    });
});

