// Analytics: fake analytics cookie. No data leaves the page.
document.cookie = "lk_analytics_id=AN-" + Date.now() + "; path=/; max-age=31536000; SameSite=Lax";
console.log("[Fake Analytics] page view tracked:", location.pathname);
