
/* ==========================================================
   Y-TECH — STRUCTURE DE LA BASE DE DONNÉES
   Fichier : supabase/schema.sql

   Objectif :
   Enregistrer les messages envoyés depuis le formulaire
   de contact du site officiel Y-TECH.
========================================================== */


/* ==========================================================
   1. CRÉATION DE LA TABLE contact_messages
========================================================== */

CREATE TABLE IF NOT EXISTS public.contact_messages (

    -- Identifiant unique du message
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Nom du visiteur
    name VARCHAR(100) NOT NULL,

    -- Adresse e-mail
    email VARCHAR(254) NOT NULL,

    -- Numéro de téléphone (facultatif)
    phone VARCHAR(30),

    -- Service concerné (facultatif)
    service VARCHAR(100),

    -- Contenu du message
    message TEXT NOT NULL,

    -- Consentement à la politique de confidentialité
    consent BOOLEAN NOT NULL DEFAULT FALSE,

    -- Date et heure de réception
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    /* ------------------------------------------
       CONTRAINTES DE VALIDATION
    ------------------------------------------ */

    CONSTRAINT contact_name_length
        CHECK (char_length(trim(name)) BETWEEN 2 AND 100),

    CONSTRAINT contact_email_length
        CHECK (char_length(trim(email)) BETWEEN 5 AND 254),

    CONSTRAINT contact_email_format
        CHECK (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),

    CONSTRAINT contact_phone_length
        CHECK (phone IS NULL OR char_length(phone) <= 30),

    CONSTRAINT contact_service_length
        CHECK (service IS NULL OR char_length(service) <= 100),

    CONSTRAINT contact_message_length
        CHECK (char_length(trim(message)) BETWEEN 10 AND 5000),

    CONSTRAINT contact_consent_required
        CHECK (consent = TRUE)

);


/* ==========================================================
   2. INDEX POUR LES RECHERCHES ET LE TRI
========================================================== */

CREATE INDEX IF NOT EXISTS
    idx_contact_messages_created_at
ON public.contact_messages (created_at DESC);


CREATE INDEX IF NOT EXISTS
    idx_contact_messages_email
ON public.contact_messages (email);


/* ==========================================================
   3. COMMENTAIRES DOCUMENTAIRES
========================================================== */

COMMENT ON TABLE public.contact_messages IS
'Messages envoyés depuis le formulaire de contact du site Y-TECH.';

COMMENT ON COLUMN public.contact_messages.consent IS
'Confirmation du consentement à la politique de confidentialité.';

COMMENT ON COLUMN public.contact_messages.created_at IS
'Date et heure de réception du message.';


/* ==========================================================
   FIN DU SCRIPT
   Les règles de sécurité seront configurées dans
   supabase/security.sql.
========================================================== */
