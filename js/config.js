// The Supabase project. The key below is the publishable (public) key: it is
// made for the browser, and row level security keeps each person's row private.
export const SUPABASE = {
  url: "https://blbvbhjbwhvspetrziim.supabase.co",
  key: "sb_publishable_XSkY3BY3E6AnZU_Wdt20cA_CvqmKu9z"
};

// Sign-in code by email. The Supabase Magic Link email template now prints a
// 6-digit code ({{ .Token }}) next to the sign-in link, with custom SMTP live.
// The screens can say that a 6-digit code was sent, and the sign-in link still
// works too.
export const EMAIL_CODE_LIVE = true;
