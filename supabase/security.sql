
/* ==========================================================
   Y-TECH — SÉCURITÉ RENFORCÉE
   Fichier : supabase/security.sql
========================================================== */

BEGIN;

/* 1. ACTIVER RLS */

ALTER TABLE public.contact_messages
ENABLE ROW LEVEL SECURITY;


/* 2. RETIRER L'ANCIENNE POLITIQUE */

DROP POLICY IF EXISTS
    "Public can submit contact messages"
ON public.contact_messages;


/* 3. RÉINITIALISER LES AUTORISATIONS */

REVOKE ALL
ON TABLE public.contact_messages
FROM PUBLIC;

REVOKE ALL
ON TABLE public.contact_messages
FROM anon, authenticated;


/* 4. AUTORISER L'ACCÈS AU SCHÉMA */

GRANT USAGE
ON SCHEMA public
TO anon, authenticated;


/* 5. AUTORISER UNIQUEMENT L'INSERTION */

GRANT INSERT
ON TABLE public.contact_messages
TO anon, authenticated;


/* 6. CRÉER LA POLITIQUE DE VALIDATION */

CREATE POLICY "Public can submit contact messages"

ON public.contact_messages

FOR INSERT

TO anon, authenticated

WITH CHECK (

    -- Consentement obligatoire
    consent = TRUE

    -- Nom obligatoire : 2 à 100 caractères
    AND char_length(trim(name)) BETWEEN 2 AND 100

    -- Email : longueur et format
    AND char_length(trim(email)) BETWEEN 5 AND 254
    AND trim(email) ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'

    -- Message : 10 à 5000 caractères
    AND char_length(trim(message)) BETWEEN 10 AND 5000

    -- Téléphone facultatif
    AND (
        phone IS NULL
        OR (
            char_length(trim(phone)) BETWEEN 6 AND 30
            AND trim(phone) ~ '^[0-9+(). -]+$'
        )
    )

    -- Service facultatif
    AND (
        service IS NULL
        OR char_length(trim(service)) BETWEEN 2 AND 100
    )
);


/* 7. VALIDATION DE LA TRANSACTION */

COMMIT;

/* ==========================================================
   FIN DU SCRIPT Y-TECH
========================================================== */
