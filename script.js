const btn = document.getElementById("iletisimBtn");
const mesaj = document.getElementById("mesaj");

btn.addEventListener("click", function () {
    mesaj.textContent = "başkanım yapayirüüüğğmmm 😎🚀";
    mesaj.classList.add("show");

    // Kart zıplasın
    btn.style.transform = "scale(0.9)";
    setTimeout(() => {
        btn.style.transform = "scale(1)";
    }, 150);
});
