```javascript
// =========================================================
// AJEDeG — SCRIPT PRINCIPAL
// =========================================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

// MENU MOBILE
if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Fermer le menu après un clic sur un lien
    document.querySelectorAll(".navigation a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Fermer le menu si l'utilisateur clique en dehors de l'en-tête
    document.addEventListener("click", (event) => {
        if (
            navigation.classList.contains("show") &&
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navigation.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

// ANNÉE AUTOMATIQUE DU FOOTER
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Le formulaire de contact est maintenant laissé à FormSubmit.
// Aucun événement ne bloque son envoi.
```