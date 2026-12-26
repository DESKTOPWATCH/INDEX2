// Sélection des éléments du DOM
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentIndex = 0;
const slideInterval = 5000; // Temps d'affichage d'une diapositive (5 secondes)
let autoSlide;
// Fonction pour afficher une diapositive spécifique
function showSlide(index) {
    // Gestion des limites (boucle infinie)
    if (index >= slides.length) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = slides.length - 1;
    } else {
        currentIndex = index;
    }
    // Mise à jour des classes pour les diapositives
    slides.forEach((slide, i) => {
        if (i === currentIndex) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
    // Mise à jour visuelle des points sélecteurs (dots)
    dots.forEach((dot, i) => {
        if (i === currentIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}
// Fonction pour passer à la diapositive suivante
function nextSlide() {
    showSlide(currentIndex + 1);
}
// Fonction pour revenir à la diapositive précédente
function prevSlide() {
    showSlide(currentIndex - 1);
}
// Relancer l'automatisme après une action manuelle
function resetTimer() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, slideInterval);
}
// Événements sur les flèches
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetTimer();
});
prevBtn.addEventListener('click', () => {
    prevSlide();
    resetTimer();
});
// Événements sur les points sélecteurs (dots)
dots.forEach(dot => {
dot.addEventListener('click', (e) => {
const targetIndex = parseInt(e.target.getAttribute('data-index'));
showSlide(targetIndex);
resetTimer();
});
});
// Initialisation du défilement automatique au chargement
autoSlide = setInterval(nextSlide, slideInterval);

// --- GESTION DES PROPOSITIONS (FOOTER) ---
function envoyerProposition(event) {
    event.preventDefault();
    alert("Merci pour votre proposition ! Notre équipe de presse l'a bien reçu.");
    event.target.reset();
}
// Partie de NOEL


 // 1. Génération de la guirlande lumineuse selon la largeur de l'écran
        const garland = document.getElementById('garland');
        const bulbCount = Math.floor(window.innerWidth / 45);
        for (let i = 0; i < bulbCount; i++) {
            const bulb = document.createElement('div');
            bulb.className = 'bulb';
            garland.appendChild(bulb);
        }

        // 2. Animation des étoiles et des flocons de neige sur Canvas
        const canvas = document.getElementById('christmas-canvas');
        const ctx = canvas.getContext('2d');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        // Création des étoiles fixes scintillantes
        const stars = Array.from({ length: 100 }, () => ({
            x: Math.random() * width,
            y: Math.random() * (height * 0.75), // Uniquement dans le ciel
            radius: Math.random() * 1.5 + 0.5,
            alpha: Math.random(),
            delta: (Math.random() * 0.02) + 0.005
        }));

        // Création des flocons de neige
        const snowflakes = Array.from({ length: 150 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 3.5 + 1,
            speedY: Math.random() * 1.5 + 0.5,
            speedX: Math.random() * 1 - 0.5,
            opacity: Math.random() * 0.7 + 0.3
        }));

        function animate() {
            ctx.clearRect(0, 0, width, height);

            // Dessin des étoiles
            stars.forEach(star => {
                star.alpha += star.delta;
                if (star.alpha <= 0.1 || star.alpha >= 1) star.delta = -star.delta;
                
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 220, ${star.alpha})`;
                ctx.fill();
            });

            // Dessin et mouvement des flocons
            snowflakes.forEach(flake => {
                flake.y += flake.speedY;
                flake.x += flake.speedX + Math.sin(flake.y * 0.01) * 0.3; // Léger balancement

                // Réapparition en haut quand le flocon touche le bas
                if (flake.y > height) {
                    flake.y = -5;
                    flake.x = Math.random() * width;
                }
                if (flake.x > width) flake.x = 0;
                if (flake.x < 0) flake.x = width;

                ctx.beginPath();
                ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
                ctx.fill();
            });

            requestAnimationFrame(animate);
        }

        animate();