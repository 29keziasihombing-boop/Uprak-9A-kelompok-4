// buka website referensi gizi
function openRef() {
    window.open("https://www.rspremierbintaro.com/artikel/jadikan-makanan-sehat-sebagai-gaya-hidup-untuk-kesehatan-jangka-panjang", "_blank");
}

function openRef() {
    window.open("https://www.halodoc.com/artikel/kenali-apa-saja-makanan-4-sehat-5-sempurna-dan-manfaatnya?srsltid=AfmBOorqBqwckRVy35vGYTQmQzYUkveGC9EdRRbTqs_S_CYmGRO5zkXN", "_blank");
}

// efek navbar pas di-scroll
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    header.classList.toggle("scroll", window.scrollY > 50);
});

// animasi muncul pas section keliatan
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const position = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            section.classList.add("show");
        }
    });
});
