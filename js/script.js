```javascript
// =========================================================
// AJEDeG — SCRIPT PRINCIPAL
// MENU MOBILE ET ANNÉE AUTOMATIQUE
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    // MENU MOBILE
    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = navigation.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );
        });

        // Fermer le menu après un clic sur une page
        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");
            });
        });

        // Fermer le menu en cliquant à l'extérieur
        document.addEventListener("click", function (event) {
            if (
                navigation.classList.contains("show") &&
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navigation.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");
            }
        });
    }

    // ANNÉE AUTOMATIQUE DU PIED DE PAGE
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
```
