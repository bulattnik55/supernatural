// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log('%c⚔️ HUNTER MODE ACTIVATED ⚔️', 'color: #8B0000; font-size: 20px; font-weight: bold;');
    console.log('%cFamily don\'t end with blood, boy.', 'color: #C0C0C0; font-size: 14px;');
    
    // Мобильное меню
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Аудио плеер
    const audioToggle = document.getElementById('audioToggle');
    const audioPlayer = document.getElementById('audioPlayer');
    const playBtn = audioPlayer?.querySelector('.play-btn i');
    const tracks = [
        { title: 'Carry On Wayward Son', artist: 'Kansas' },
        { title: 'Back in Black', artist: 'AC/DC' },
        { title: 'Renegade', artist: 'Styx' },
        { title: 'Highway to Hell', artist: 'AC/DC' },
        { title: 'Simple Man', artist: 'Lynyrd Skynyrd' }
    ];
    let currentTrack = 0;
    let isPlaying = false;
    
    if (audioToggle && audioPlayer) {
        audioToggle.addEventListener('click', function() {
            audioPlayer.classList.toggle('visible');
            
            if (audioPlayer.classList.contains('visible')) {
                showNotification('Soundtrack loaded: ' + tracks[currentTrack].title);
            }
        });
        
        // Кнопки управления
        audioPlayer.querySelector('.play-btn').addEventListener('click', function() {
            isPlaying = !isPlaying;
            playBtn.classList.toggle('fa-play');
            playBtn.classList.toggle('fa-pause');
            
            if (isPlaying) {
                showNotification('Playing: ' + tracks[currentTrack].title);
            } else {
                showNotification('Music paused');
            }
        });
        
        audioPlayer.querySelector('.prev-btn').addEventListener('click', function() {
            currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
            updateTrackInfo();
            showNotification('Previous track: ' + tracks[currentTrack].title);
        });
        
        audioPlayer.querySelector('.next-btn').addEventListener('click', function() {
            currentTrack = (currentTrack + 1) % tracks.length;
            updateTrackInfo();
            showNotification('Next track: ' + tracks[currentTrack].title);
        });
        
        // Громкость
        const volumeSlider = audioPlayer.querySelector('.volume-slider');
        volumeSlider.addEventListener('input', function() {
            const volume = this.value;
            showNotification('Volume: ' + volume + '%');
        });
        
        function updateTrackInfo() {
            const title = audioPlayer.querySelector('.track-title');
            const artist = audioPlayer.querySelector('.track-artist');
            if (title && artist) {
                title.textContent = tracks[currentTrack].title;
                artist.textContent = tracks[currentTrack].artist;
            }
        }
        
        // Инициализация первого трека
        updateTrackInfo();
    }
    
    // Плавный скролл
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Закрываем мобильное меню
                if (navMenu.classList.contains('active')) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });
    
    // Анимация при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Специфичные анимации для разных элементов
                if (entry.target.classList.contains('hunter-card')) {
                    animateHunterCard(entry.target);
                } else if (entry.target.classList.contains('weapon-item')) {
                    animateWeapon(entry.target);
                } else if (entry.target.classList.contains('season-card')) {
                    animateSeason(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами
    document.querySelectorAll('.hunter-card, .weapon-item, .season-card, .type-card, .cast-card').forEach(el => {
        observer.observe(el);
    });
    
    // Функции анимации
    function animateHunterCard(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    }
    
    function animateWeapon(weapon) {
        const icon = weapon.querySelector('i');
        if (icon) {
            icon.style.transform = 'scale(0)';
            setTimeout(() => {
                icon.style.transition = 'transform 0.5s ease';
                icon.style.transform = 'scale(1)';
            }, 200);
        }
    }
    
    function animateSeason(season) {
        season.style.boxShadow = '0 0 0 rgba(139, 0, 0, 0)';
        setTimeout(() => {
            season.style.transition = 'box-shadow 0.5s ease';
            season.style.boxShadow = '0 10px 30px rgba(139, 0, 0, 0.3)';
        }, 300);
    }
    
    // Эффект параллакса
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-main-photo');
        const pentagram = document.querySelector('.pentagram-bg');
        
        if (hero) {
            hero.style.transform = `perspective(1000px) rotateY(-5deg) translateY(${scrolled * 0.1}px)`;
        }
        
        if (pentagram) {
            pentagram.style.transform = `translate(-50%, -50%) rotate(${scrolled * 0.05}deg)`;
        }
        
        // Показываем/скрываем кнопку наверх
        const scrollTopBtn = document.querySelector('.scroll-top-btn');
        if (scrolled > 500) {
            if (scrollTopBtn) scrollTopBtn.style.opacity = '1';
        } else {
            if (scrollTopBtn) scrollTopBtn.style.opacity = '0';
        }
    });
    
    // Создаем кнопку "Наверх"
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 5rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        background: var(--blood);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s;
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(139, 0, 0, 0.3);
    `;
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollTopBtn);
    
    // Эффект наведения на карточки
    document.querySelectorAll('.hunter-card, .weapon-item, .season-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            const stats = this.querySelectorAll('.stat-number, .mini-number');
            stats.forEach(stat => {
                const original = stat.textContent;
                if (!isNaN(parseInt(original))) {
                    let count = 0;
                    const target = parseInt(original);
                    const interval = setInterval(() => {
                        count += Math.ceil(target / 20);
                        if (count >= target) {
                            stat.textContent = original;
                            clearInterval(interval);
                        } else {
                            stat.textContent = count;
                        }
                    }, 50);
                }
            });
        });
    });
    
    // Случайные факты о сериале
    const supernaturalFacts = [
        "The Impala has appeared in 287 out of 327 episodes",
        "Jensen Ackles performed 90% of his own stunts",
        "'Carry On Wayward Son' played in every season finale",
        "The Winchester brothers died over 100 times combined",
        "Supernatural holds the record for longest-running fantasy series in US television",
        "There are 5 things the Colt can't kill",
        "Bobby's 'idjits' was ad-libbed by Jim Beaver",
        "The first demon trap was drawn with ketchup",
        "Dean's necklace was bought from a street vendor for $5",
        "Sam is 6'4\" - Jared Padalecki's actual height"
    ];
    
    // Показываем факт при загрузке
    setTimeout(() => {
        const randomFact = supernaturalFacts[Math.floor(Math.random() * supernaturalFacts.length)];
        showNotification('SPN Fact: ' + randomFact);
    }, 2000);
    
    // Система уведомлений
    function showNotification(message) {
        // Удаляем старые уведомления
        const oldNotifications = document.querySelectorAll('.hunter-notification');
        oldNotifications.forEach(notif => notif.remove());
        
        // Создаем новое уведомление
        const notification = document.createElement('div');
        notification.className = 'hunter-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-cross"></i>
                <span>${message}</span>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 2rem;
            background: rgba(26, 26, 26, 0.95);
            border: 1px solid var(--blood);
            border-radius: 5px;
            padding: 1rem 1.5rem;
            color: var(--text);
            font-family: 'Special Elite', monospace;
            z-index: 10000;
            transform: translateX(100%);
            opacity: 0;
            transition: all 0.3s;
            backdrop-filter: blur(10px);
            max-width: 300px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
        `;
        
        document.body.appendChild(notification);
        
        // Показываем
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 100);
        
        // Скрываем через 5 секунд
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
    
    // Эффект печатающегося текста для цитат
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Применяем к некоторым цитатам
    setTimeout(() => {
        const quoteText = document.querySelector('.quote-text');
        if (quoteText) {
            const originalText = quoteText.textContent;
            typeWriter(quoteText, originalText);
        }
    }, 1000);
    
    // Эффект кровавых капель при клике
    document.addEventListener('click', function(e) {
        if (Math.random() > 0.7) { // 30% шанс
            createBloodDrop(e.clientX, e.clientY);
        }
    });
    
    function createBloodDrop(x, y) {
        const drop = document.createElement('div');
        drop.className = 'blood-drop';
        drop.style.cssText = `
            position: fixed;
            top: ${y}px;
            left: ${x}px;
            width: 4px;
            height: 4px;
            background: var(--blood);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            transform: translate(-50%, -50%);
        `;
        
        document.body.appendChild(drop);
        
        // Анимация падения
        const animation = drop.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: 'translate(-50%, calc(-50% + 20px)) scale(0.5)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.65, 0, 0.35, 1)'
        });
        
        animation.onfinish = () => drop.remove();
    }
    
    // Загрузка звуков
    function loadHunterSounds() {
        const sounds = {
            shotgun: 'https://assets.mixkit.co/sfx/preview/mixkit-shotgun-gunshot-1676.mp3',
            reload: 'https://assets.mixkit.co/sfx/preview/mixkit-reloading-shotgun-1668.mp3',
            demon: 'https://assets.mixkit.co/sfx/preview/mixkit-demon-strange-laugh-258.mp3'
        };
        
        // Предзагрузка звуков
        Object.values(sounds).forEach(src => {
            const audio = new Audio();
            audio.src = src;
            audio.preload = 'auto';
        });
        
        console.log('Hunter sounds loaded and ready');
    }
    
    // Загружаем звуки
    loadHunterSounds();
    
    // Добавляем стили для анимаций
    const style = document.createElement('style');
    style.textContent = `
        .blood-drop {
            filter: drop-shadow(0 0 5px var(--blood));
        }
        
        @keyframes bloodDrip {
            0% {
                transform: translate(-50%, -50%) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, calc(-50% + 100px)) scale(0);
                opacity: 0;
            }
        }
        
        .hunter-notification .notification-content {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .hunter-notification i {
            color: var(--blood);
        }
        
        .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(26, 26, 26, 0.98);
            backdrop-filter: blur(20px);
            padding: 2rem;
            gap: 1rem;
            border-top: 1px solid var(--blood);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        
        @keyframes slideInFromTop {
            from {
                transform: translateY(-50px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        .animated {
            animation: slideInFromTop 0.6s ease forwards;
        }
    `;
    document.head.appendChild(style);
});

// Эффект загрузки страницы
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        
        // Запускаем звук загрузки оружия
        const loadSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-reloading-shotgun-1668.mp3');
        loadSound.volume = 0.3;
        setTimeout(() => loadSound.play().catch(() => {}), 500);
    }, 100);
});

// Консольные команды для фанатов
window.hunterMode = function() {
    console.log('%c🚗 HUNTER MODE: ACTIVATED 🚗', 'color: #FFD700; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px #8B0000;');
    console.log('%c⚔️ Loading arsenal...', 'color: #C0C0C0;');
    console.log('%c🧂 Salt lines: ACTIVE', 'color: #C0C0C0;');
    console.log('%c✟ Holy water: READY', 'color: #C0C0C0;');
    console.log('%c🔫 The Colt: CHAMBERED', 'color: #C0C0C0;');
    console.log('%c🚗 Impala: ENGINE RUNNING', 'color: #C0C0C0;');
    console.log('%c🎵 Zeppelin: PLAYING', 'color: #C0C0C0;');
    console.log('%c"WE\'VE GOT WORK TO DO."', 'color: #8B0000; font-size: 18px; font-weight: bold;');
    
    // Включаем все анимации
    document.querySelectorAll('*').forEach(el => {
        el.classList.add('animated');
    });
    
    return "Hunter mode activated. Let's get to work.";
};