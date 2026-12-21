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

// FORMULAIRE DE CONTACT (RETOUR VISUEL)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nomInput = document.getElementById("nom");
        const nom = nomInput ? nomInput.value.trim() : "";

        let feedback = contactForm.querySelector(".form-feedback");
        if (!feedback) {
            feedback = document.createElement("p");
            feedback.className = "form-feedback";
            feedback.style.marginTop = "12px";
            feedback.style.fontWeight = "600";
            feedback.style.color = "#155e3b";
            contactForm.appendChild(feedback);
        }

        feedback.textContent = nom
            ? `Merci ${nom}, votre message a bien été pris en compte localement. Pensez à renseigner l'adresse e-mail officielle de l'AJEDeG pour recevoir les messages en direct.`
            : "Merci, votre message a bien été pris en compte localement. Pensez à renseigner l'adresse e-mail officielle de l'AJEDeG pour recevoir les messages en direct.";

        contactForm.reset();
    });
}