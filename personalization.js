// Personalization: fake "recently viewed pages" list in localStorage.
try {
  var page = document.title.split(" | ")[0];
  var list = JSON.parse(localStorage.getItem("lk_recently_viewed") || "[]");
  if (list[0] !== page) list.unshift(page);
  localStorage.setItem("lk_recently_viewed", JSON.stringify(list.slice(0, 5)));
  console.log("[Fake Personalization] recently viewed:", list);
} catch (e) {}
