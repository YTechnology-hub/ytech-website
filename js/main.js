
/* ==========================================================
   Y-TECH — FONCTIONNALITÉS PRINCIPALES
   Fichier : js/main.js
========================================================== */

(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", init);

    function init() {
        initializeMobileMenu();
        initializeHeader();
        initializeCurrentYear();
        initializeActiveNavigation();
        initializeContactForm();
    }

    /* ======================================================
       1. MENU MOBILE
    ====================================================== */

    function initializeMobileMenu() {
        const menuToggle = document.getElementById("menuToggle");
        const mainNavigation = document.getElementById("mainNavigation");

        if (!menuToggle || !mainNavigation) return;

        function closeMenu() {
            mainNavigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        menuToggle.addEventListener("click", function () {
            const isOpen = mainNavigation.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        // Fermer le menu après un clic sur un lien
        mainNavigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        // Fermer le menu en cliquant à l'extérieur
        document.addEventListener("click", function (event) {
            const clickedInsideMenu =
                mainNavigation.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }
        });

        // Fermer avec la touche Échap
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Fermer si l'écran repasse en format ordinateur
        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                closeMenu();
            }
        });
    }

    /* ======================================================
       2. HEADER AU DÉFILEMENT
    ====================================================== */

    function initializeHeader() {
        const header = document.querySelector(".site-header");

        if (!header) return;

        function updateHeader() {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }

        window.addEventListener("scroll", updateHeader, {
            passive: true
        });

        updateHeader();
    }

    /* ======================================================
       3. ANNÉE AUTOMATIQUE
    ====================================================== */

    function initializeCurrentYear() {
        const yearElement = document.getElementById("currentYear");

        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    /* ======================================================
       4. NAVIGATION ACTIVE
    ====================================================== */

    function initializeActiveNavigation() {
        const navigationLinks = document.querySelectorAll(
            "#mainNavigation a[href^='#']"
        );

        if (!navigationLinks.length) return;

        function updateActiveLink() {
            const currentPosition = window.scrollY + 150;

            navigationLinks.forEach(function (link) {
                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const section = document.querySelector(targetId);

                if (!section) return;

                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;

                if (
                    currentPosition >= sectionTop &&
                    currentPosition < sectionBottom
                ) {
                    navigationLinks.forEach(function (item) {
                        item.classList.remove("active");
                    });

                    link.classList.add("active");
                }
            });
        }

        window.addEventListener("scroll", updateActiveLink, {
            passive: true
        });

        updateActiveLink();
    }

    /* ======================================================
       5. FORMULAIRE DE CONTACT
    ====================================================== */

    function initializeContactForm() {
        const form = document.getElementById("contactForm");

        if (!form) return;

        const submitButton = document.getElementById("submitButton");
        const formMessage = document.getElementById("formMessage");

        const config = window.YTECH_CONFIG || {};

        if (config.ENABLE_CONTACT_FORM === false) {
            if (submitButton) {
                submitButton.disabled = true;
            }

            displayMessage(
                "Le formulaire de contact est temporairement indisponible.",
                "error"
            );

            return;
        }

        let isSubmitting = false;

        form.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (isSubmitting) return;

            // Récupération des champs
            const name = getFieldValue("name");
            const email = getFieldValue("email");
            const phone = getFieldValue("phone");
            const service = getFieldValue("service");
            const message = getFieldValue("message");

            const consentCheckbox =
                document.getElementById("privacyConsent");

            const consent = Boolean(
                consentCheckbox && consentCheckbox.checked
            );

            // Validation
            const validationError = validateForm({
                name,
                email,
                phone,
                service,
                message,
                consent
            });

            if (validationError) {
                displayMessage(validationError, "error");
                return;
            }

            // Vérifier la connexion Supabase
            if (
                !window.YTECH_SUPABASE_READY ||
                !window.ytechSupabase
            ) {
                displayMessage(
                    "Le service d'envoi est momentanément indisponible. Réessaie plus tard ou contacte-nous par WhatsApp.",
                    "error"
                );

                return;
            }

            // Protection contre les doubles envois
            isSubmitting = true;

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.dataset.originalText =
                    submitButton.textContent;

                submitButton.textContent = "Envoi en cours...";
            }

            displayMessage("Envoi de ton message...", "success");

            try {
                const { error } = await window.ytechSupabase
                    .from(config.CONTACT_TABLE || "contact_messages")
                    .insert([
                        {
                            name: name,
                            email: email,
                            phone: phone || null,
                            service: service || null,
                            message: message,
                            consent: consent
                        }
                    ]);

                if (error) {
                    throw error;
                }

                form.reset();

                displayMessage(
                    "Merci ! Ton message a bien été envoyé. L'équipe Y-TECH te contactera prochainement.",
                    "success"
                );

            } catch (error) {
                if (config.DEBUG_MODE) {
                    console.error(
                        "[Y-TECH] Erreur formulaire :",
                        error
                    );
                }

                displayMessage(
                    "Impossible d'envoyer ton message pour le moment. Vérifie ta connexion ou contacte-nous par WhatsApp.",
                    "error"
                );

            } finally {
                isSubmitting = false;

                if (submitButton) {
                    submitButton.disabled = false;

                    submitButton.textContent =
                        submitButton.dataset.originalText ||
                        "Envoyer le message";
                }
            }
        });

        /* ----------------------------------------------
           Récupérer la valeur d'un champ
        ---------------------------------------------- */

        function getFieldValue(fieldName) {
            const field = form.elements.namedItem(fieldName);

            return field && typeof field.value === "string"
                ? field.value.trim()
                : "";
        }

        /* ----------------------------------------------
           Vérifier les données du formulaire
        ---------------------------------------------- */

        function validateForm(data) {
            const minLength = Number(
                config.MIN_MESSAGE_LENGTH || 10
            );

            const maxLength = Number(
                config.MAX_MESSAGE_LENGTH || 5000
            );

            if (data.name.length < 2 || data.name.length > 100) {
                return "Merci de renseigner un nom valide.";
            }

            if (data.email.length > 254) {
                return "L'adresse e-mail est trop longue.";
            }

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(data.email)) {
                return "Merci de renseigner une adresse e-mail valide.";
            }

            if (data.phone.length > 30) {
                return "Le numéro de téléphone est trop long.";
            }

            if (data.service.length > 100) {
                return "Le service sélectionné est invalide.";
            }

            if (
                data.message.length < minLength ||
                data.message.length > maxLength
            ) {
                return "Ton message doit contenir entre " +
                    minLength + " et " + maxLength +
                    " caractères.";
            }

            if (!data.consent) {
                return "Merci d'accepter la politique de confidentialité avant de continuer.";
            }

            return null;
        }

        /* ----------------------------------------------
           Afficher les messages de retour
        ---------------------------------------------- */

        function displayMessage(message, type) {
            if (!formMessage) return;

            formMessage.textContent = message;

            formMessage.classList.remove("success", "error");
            formMessage.classList.add(type);

            formMessage.setAttribute("role", "status");
            formMessage.setAttribute("aria-live", "polite");
        }
    }

})();
