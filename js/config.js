// The Supabase project. The key below is the publishable (public) key: it is
// made for the browser, and row level security keeps each person's row private.
export const SUPABASE = {
  url: "https://blbvbhjbwhvspetrziim.supabase.co",
  key: "sb_publishable_XSkY3BY3E6AnZU_Wdt20cA_CvqmKu9z"
};

// Sign-in code by email. The Supabase Magic Link email template prints a code
// ({{ .Token }}) next to the sign-in link, with custom SMTP live. The code
// length is set in the Supabase project (6 digits by default), so accept any
// code from 6 to 10 digits and keep the sign-in link working too.
export const EMAIL_CODE_LIVE = true;
export const EMAIL_CODE_MIN_LENGTH = 6;
export const EMAIL_CODE_MAX_LENGTH = 10;
