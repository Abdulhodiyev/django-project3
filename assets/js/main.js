// JS fayli — kelajakda interaktivlik uchun ishlatiladi
document.addEventListener("DOMContentLoaded", () => {
    console.log("KUN.UZ Clone sayti yuklandi!");

    // Misol: Yangilik ustiga bosilganda alert chiqishi
    const newsItems = document.querySelectorAll(".news article h2");
    newsItems.forEach(item => {
        item.addEventListener("click", () => {
            alert("Siz yangilikni bosdingiz: " + item.textContent);
        });
    });
});
