// Essential (strictly necessary): fake session cookie. No data leaves the page.
document.cookie = "lk_session=" + Math.random().toString(36).slice(2) + "; path=/; SameSite=Lax";
