/* =========================================
   ELEMENTOS PRINCIPALES
========================================= */

const startScreen = document.getElementById("startScreen");
const celebrationScreen = document.getElementById("celebrationScreen");
const championsScreen = document.getElementById("championsScreen");
const certificateScreen = document.getElementById("certificateScreen");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const warningText = document.getElementById("warningText");

const championsButton = document.getElementById("championsButton");
const certificateButton = document.getElementById("certificateButton");
const restartButton = document.getElementById("restartButton");

const confettiContainer = document.getElementById("confettiContainer");
const balloonContainer = document.getElementById("balloonContainer");


/* =========================================
   CAMBIAR DE PANTALLA
========================================= */

function showScreen(screenToShow) {

    const screens = [
        startScreen,
        celebrationScreen,
        championsScreen,
        certificateScreen
    ];

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    screenToShow.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================
   BOTÓN SÍ
========================================= */

yesButton.addEventListener("click", function () {

    showScreen(celebrationScreen);

    createConfetti();
    createBalloons();

});


/* =========================================
   BOTÓN NO
========================================= */

let noAttempts = 0;

const messages = [
    "¿Segura? 🤨",
    "Piénsalo otra vez... 😭",
    "El sistema detectó una respuesta sospechosa.",
    "Wey... esa no era la respuesta correcta. 💀",
    "El Bernabéu está decepcionado.",
    "Última oportunidad de escapar. 🗿",
    "¿DE VERDAD VAS A DECIR QUE NO? 😭"
];


noButton.addEventListener("mouseenter", moveNoButton);

noButton.addEventListener("touchstart", moveNoButton);

function moveNoButton(event) {

    event.preventDefault();

    noAttempts++;

    warningText.textContent =
        messages[
            Math.min(noAttempts - 1, messages.length - 1)
        ];

    const container =
        document.querySelector(".buttons");

    const containerRect =
        container.getBoundingClientRect();

    const buttonRect =
        noButton.getBoundingClientRect();

    const maxX =
        Math.max(
            0,
            containerRect.width - buttonRect.width
        );

    const maxY =
        Math.max(
            0,
            containerRect.height - buttonRect.height
        );

    const randomX =
        Math.random() * maxX - maxX / 2;

    const randomY =
        Math.random() * maxY - maxY / 2;

    noButton.style.transform =
        `translate(${randomX}px, ${randomY}px)`;

}


/* =========================================
   CONFETI
========================================= */

function createConfetti() {

    confettiContainer.innerHTML = "";

    const pieces = 90;

    for (let i = 0; i < pieces; i++) {

        const piece =
            document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.animationDuration =
            (3 + Math.random() * 5) + "s";

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        const sizes =
            Math.random() * 8 + 6;

        piece.style.width =
            sizes + "px";

        piece.style.height =
            sizes * 1.8 + "px";

        piece.style.background =
            getRandomCelebrationColor();

        confettiContainer.appendChild(piece);
    }

}


/* =========================================
   COLORES DEL CONFETI
========================================= */

function getRandomCelebrationColor() {

    const colors = [
        "#ffffff",
        "#d9b44a",
        "#f1e7c0",
        "#8e7cc3",
        "#b8b0d9"
    ];

    return colors[
        Math.floor(
            Math.random() * colors.length
        )
    ];
}


/* =========================================
   GLOBOS
========================================= */

function createBalloons() {

    balloonContainer.innerHTML = "";

    const balloons = 18;

    for (let i = 0; i < balloons; i++) {

        const balloon =
            document.createElement("div");

        balloon.classList.add("balloon");

        balloon.style.left =
            Math.random() * 100 + "vw";

        balloon.style.animationDuration =
            (6 + Math.random() * 5) + "s";

        balloon.style.animationDelay =
            Math.random() * 3 + "s";

        balloon.style.background =
            getRandomBalloonColor();

        balloonContainer.appendChild(balloon);
    }

}


/* =========================================
   COLORES DE GLOBOS
========================================= */

function getRandomBalloonColor() {

    const colors = [
        "#ffffff",
        "#e7e2ef",
        "#d9b44a",
        "#7565a5",
        "#b8b0d9"
    ];

    return colors[
        Math.floor(
            Math.random() * colors.length
        )
    ];
}


/* =========================================
   BOTÓN CHAMPIONS
========================================= */

championsButton.addEventListener("click", function () {

    showScreen(championsScreen);

});


/* =========================================
   BOTÓN CERTIFICADO
========================================= */

certificateButton.addEventListener("click", function () {

    showScreen(certificateScreen);

});


/* =========================================
   REINICIAR EXPERIENCIA
========================================= */

restartButton.addEventListener("click", function () {

    noAttempts = 0;

    noButton.style.transform =
        "translate(0, 0)";

    warningText.textContent = "";

    confettiContainer.innerHTML = "";

    balloonContainer.innerHTML = "";

    showScreen(startScreen);

});