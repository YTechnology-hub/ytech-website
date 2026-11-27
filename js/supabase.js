
/* ==========================================================
   Y-TECH — CONNEXION SUPABASE
   Fichier : js/supabase.js
========================================================== */

(function () {
    "use strict";

    const config = window.YTECH_CONFIG || {};

    // Récupération des paramètres Supabase
    const supabaseUrl = config.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = config.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    // Vérification de la bibliothèque Supabase
    if (!window.supabase || !window.supabase.createClient) {
        console.error("[Y-TECH] Bibliothèque Supabase introuvable.");
        window.YTECH_SUPABASE_READY = false;
        return;
    }

    // Vérification des paramètres
    if (!supabaseUrl || !supabaseKey) {
        console.error("[Y-TECH] URL ou clé Supabase manquante.");
        window.YTECH_SUPABASE_READY = false;
        return;
    }

    try {
        const parsedUrl = new URL(supabaseUrl);

        if (
            parsedUrl.protocol !== "https:" ||
            !parsedUrl.hostname.endsWith(".supabase.co")
        ) {
            throw new Error("URL Supabase invalide.");
        }

        // Initialisation du client
        window.ytechSupabase = window.supabase.createClient(
            supabaseUrl,
            supabaseKey
        );

        window.YTECH_SUPABASE_READY = true;

        console.log(
            "[Y-TECH] Connexion Supabase initialisée avec succès."
        );

    } catch (error) {
        window.YTECH_SUPABASE_READY = false;

        console.error(
            "[Y-TECH] Erreur de configuration Supabase :",
            error
        );
    }

})();
