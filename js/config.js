// The Supabase project. The key below is the publishable (public) key: it is
// made for the browser, and row level security keeps each person's row private.
export const SUPABASE = {
  url: "https://blbvbhjbwhvspetrziim.supabase.co",
  key: "sb_publishable_XSkY3BY3E6AnZU_Wdt20cA_CvqmKu9z"
};

// Sign-in code by email. Supabase's Magic Link email only prints a 6-digit
// code ({{ .Token }}) when the project has custom SMTP and a template that
// includes it. Until that is live, the email holds a sign-in link only, so the
// screens must not say that a 6-digit code was sent. Set this to true after
// the Supabase email template is live.
export const EMAIL_CODE_LIVE = false;
