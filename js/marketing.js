// Marketing: fake ad pixel cookie. No data leaves the page.
document.cookie = "lk_ad_pixel=PX-" + Math.floor(Math.random() * 1e6) + "; path=/; max-age=7776000; SameSite=Lax";
console.log("[Fake Ad Pixel] pixel fired on:", location.pathname);
