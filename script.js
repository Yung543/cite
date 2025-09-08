document.addEventListener("DOMContentLoaded", function () {
    const burger = document.createElement("div");
    burger.className = "burger";
    burger.innerHTML = "☰";
    document.body.appendChild(burger);
    const menu = document.querySelector(".meny");
    const menuLinks = document.querySelectorAll(".meny a");

    burger.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
        });
    });

    let currentIndex = 0;
    const slides = document.querySelector(".slides");
    const totalSlides = document.querySelectorAll(".slide").length;
    const dots = document.querySelectorAll(".dot");

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });
    }

    function showSlide(index) {
        if (index >= totalSlides) currentIndex = 0;
        else if (index < 0) currentIndex = totalSlides - 1;
        else currentIndex = index;

        slides.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateDots();
    }

    function moveSlide(step) {
        showSlide(currentIndex + step);
    }

    function currentSlide(index) {
        showSlide(index);
    }

    showSlide(currentIndex);
    setInterval(() => moveSlide(1), 3000);


    function countWordsInPage() {
        const allText = document.body.innerText;
        if (!allText.trim()) {
            console.log("Помилка: текст на сторінці порожній!");
            return 0;
        }

        const words = allText.split(/\s+/).filter(word => word.match(/[a-zA-Zа-яА-Я0-9]+/));
        const wordCount = words.length;

        if (wordCount === 0) {
            console.log("Помилка: у тексті немає слів!");
            return 0;
        }

        console.log("Кількість слів на сторінці: " + wordCount);
        return wordCount;
    }

    countWordsInPage();


    const form = document.querySelector("form");
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Помилка: Усі поля мають бути заповнені!");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Помилка: Введіть коректну адресу електронної пошти!");
            return;
        }

        console.log("Форма надіслана:", { name, email, message });
        alert("Форма успішно надіслана!");
        form.reset();
    });
});