document.addEventListener('DOMContentLoaded', () => {
    
    // Знаходимо всі елементи з класом .reveal
    const reveals = document.querySelectorAll('.reveal');

    // Налаштовуємо нашого "шпигуна" (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Елемент має з'явитися на екрані на 15%, щоб спрацювала анімація
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Якщо елемент у полі зору
            if (entry.isIntersecting) {
                // Додаємо клас, який запускає CSS-анімацію
                entry.target.classList.add('active');
                
                // Перестаємо стежити за цим елементом (анімація грає лише один раз)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Запускаємо стеження для кожного елемента
    reveals.forEach(reveal => {
        observer.observe(reveal);
    });

    // Окремо для елементів на першому екрані: запускаємо їхню анімацію одразу після завантаження сторінки
    setTimeout(() => {
        const heroReveals = document.querySelectorAll('.hero .reveal');
        heroReveals.forEach(el => el.classList.add('active'));
    }, 100); // Маленька затримка для краси
    // --- ЛОГІКА ІНВЕРСІЇ КОЛЬОРУ МЕНЮ ---
    const localNav = document.querySelector('.local-nav');
    const lightSection = document.querySelector('.light-section');

    if (lightSection && localNav) {
        // Слухаємо кожне прокручування коліщатка миші
        window.addEventListener('scroll', () => {
            // Отримуємо координати нашої світлої секції відносно екрана
            const sectionTop = lightSection.getBoundingClientRect().top;
            const sectionBottom = lightSection.getBoundingClientRect().bottom;
            
            // Висота нашої шапки (44px глобальне меню + 52px локальне = 96px)
            const navHeight = 96; 

            // Якщо верхній край світлої секції торкнувся меню, 
            // і нижній край ще не пройшов його:
            if (sectionTop <= navHeight && sectionBottom >= navHeight) {
                localNav.classList.add('light-theme'); // Вмикаємо біле меню
            } else {
                localNav.classList.remove('light-theme'); // Повертаємо чорне меню
            }
        });
    }
    // --- ЛОГІКА МОДАЛЬНОГО ВІКНА (КУПІВЛЯ) ---
    const btnBuy = document.getElementById('btn-buy');
    const modalOverlay = document.getElementById('buy-modal');
    const btnCloseModal = document.getElementById('close-modal');

    if (btnBuy && modalOverlay && btnCloseModal) {
        // Відкрити вікно при кліку на Buy
        btnBuy.addEventListener('click', (e) => {
            e.preventDefault(); // Зупиняємо стандартний перехід по посиланню
            modalOverlay.classList.add('active');
            // Блокуємо скрол сторінки, поки відкрите вікно
            document.body.style.overflow = 'hidden'; 
        });

        // Закрити вікно при кліку на хрестик
        btnCloseModal.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Повертаємо скрол
        });

        // Закрити вікно при кліку на темний фон навколо нього
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});