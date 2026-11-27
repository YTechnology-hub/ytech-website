
/* ==========================================================
   Y-TECH — CONFIGURATION GÉNÉRALE
   Fichier : js/config.js
========================================================== */

(function () {
    "use strict";

    window.YTECH_CONFIG = Object.freeze({

        // IDENTITÉ DU SITE
        SITE_NAME: "Y-TECH",
        SITE_TAGLINE: "L'Avenir appartient à ceux qui créent les technologies.",
        SITE_URL: "",
        SITE_LANGUAGE: "fr",

        // INFORMATIONS DE CONTACT
        CONTACT_EMAIL: "ytechck@gmail.com",
        CONTACT_PHONE: "",
        COUNTRY: "Bénin",
        SERVICE_AREA: "Afrique et international",

        // CONFIGURATION SUPABASE
        NEXT_PUBLIC_SUPABASE_URL: "https://exvecfzlfaoyjavuoqnl.supabase.co",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_GjKQjQUQaheq5bGSexRZUg_DNvjPpeq",

        // CONFIGURATION DU FORMULAIRE
        CONTACT_TABLE: "contact_messages",
        MIN_MESSAGE_LENGTH: 10,
        MAX_MESSAGE_LENGTH: 5000,

        // CONFIGURATION GÉNÉRALE
        DEBUG_MODE: true,
        ENABLE_CONTACT_FORM: true

    });

})();
