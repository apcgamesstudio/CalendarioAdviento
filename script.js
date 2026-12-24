// Puedes editar los títulos, mensajes e iconos de cada sorpresa en esta lista.
// El contenido no aparece en las cajitas: solo se revela al hacer clic.

const surprises = [
  { day: 1,  title: "Vale por un helado", icon: "🍦", message: "Porque contigo hasta un helado sabe mucho más dulce. ♡" },
  { day: 2,  title: "Vale por 20 besos y abrazos", icon: "💋", message: "Hoy tienes una colección de besitos y abrazos reservados solo para ti. ¡Puedes cobrarlos cuando quieras! ♡" },
  { day: 3,  title: "Vale por un Starbucks", icon: "☕", message: "Una bebida rica y un ratito contigo: mi combinación favorita." },
  { day: 4,  title: "Noche de juegos", icon: "🎮", message: "Prepárate para reír, jugar y descubrir quién de los dos es más competitivo. ♡" },
  { day: 5,  title: "Vale por un postre", icon: "🧁", message: "Un antojito dulce para una chica todavía más dulce." },
  { day: 6,  title: "Vale por desayuno en la cama", icon: "🥐", message: "Hoy quiero que despiertes sin preocupaciones. Yo me encargo de consentirte." },
  { day: 7,  title: "Noche de películas", icon: "🎬", message: "Una película, algo rico para comer y mi lugar favorito: a tu lado." },
  { day: 8,  title: "Vale por una salida al cine", icon: "🍿", message: "Hoy tenemos una cita de cine. Lo mejor de la película será compartirla contigo." },
  { day: 9,  title: "Vale por una noche de hamburguesas", icon: "🍔", message: "Una noche para disfrutar de unas hamburguesas y de nuestra compañía." },
  { day: 10, title: "Vale por un masaje hecho por mi", icon: "💆", message: "Por todo lo que haces, hoy quiero que te relajes y dejarte consentir por mí." },
  { day: 11, title: "Vale por un postre", icon: "🍰", message: "Otra pequeña dulzura para alegrarte el día. ¡Tú eliges cuál!" },
  { day: 12, title: "10 cosas que me gustan de ti", icon: "💗", 

    message: ` Aunque sobran cosas que me gustan de ti, te regalo una pequeña muestra:
1. Me gusta tu forma de ser, aunque aveces te pongas toxica xd
2. Tus ojos
3. Tus labios
4. Tu cabello
5. Tu voz sensual
6. Tu cuerpo (ya sabes xd)
7. Tus besos
8. Tus abrazos
9. Tu humor
10. Tu amor
11. Mi amor me gusta todo de ti`
},
{
    day: 13,
    title: "Una carta para mi amor ❤️",
    icon: "💌",
    message: `Mi amor:

Hoy quiero decirte lo mucho que te querio, me alegra mucho haberte conocido, sin darme cuenta te has convertido en mi personaespcial y muy importante para mi.
Deseo que este detalle te guste mucho ya que lo he hecho con mucho amor y cariño.
Me encanta como eres, tus gustos y manias, y aunque se que aveces tenemos invonvenientes me alegra que despues de todo lo podamos arreglar 
y seguir juntos.
Sé que el amor se elige y quiero que sepas que te elijo cada día. 
Te elijo con mis ganas infinitas de crecer contigo. 
Y espero que tu me puedes elegir cada dia de tu vida. Eres mi paz y mi alegria

TE QUIERO MUCHO ❤️

Con todo mi amor,
Tu persona favorita.`
},
  { day: 14, title: "Playlist de canciones dedicadas a ti", icon: "🎧", message: "Cada canción tiene un pedacito de lo que siento por ti. Escúchala pensando en nosotros. ♡" },
  { day: 15, title: "Vale por un masaje hecho por mí", icon: "🌷", message: "Este masaje viene con mucho cariño, paciencia y todos los mimos que quieras." },
  { day: 16, title: "Vale por un desayuno en la cama", icon: "🥞", message: "Una mañana más para consentirte y empezar el día con una sonrisa." },
  { day: 17, title: "Noche de cena preparada por mí", icon: "🕯️", message: "Una cena especial hecha por mí para compartir una noche bonita contigo." },
  { day: 18, title: "Vale por dormir abrazados", icon: "🧸", message: "Mi lugar favorito siempre será cerquita de ti. ♡" },
  { day: 19, title: "Vale por un postre hecho por mí", icon: "🍮", message: "Hoy prepararé algo dulce con mis propias manos, especialmente para ti." },
  {
    day: 20,
    title: "Nuestros recuerdos ❤️",
    icon: "📸",
    message: "Cada momento contigo se convierte en un recuerdo que quiero conservar.",
    photos: [
        {
            src: "img/recuerdos/foto1.jpeg",
            caption: "Tu primero cumpleaños juntos ❤️"
        },
        {
            src: "img/recuerdos/foto2.jpeg",
            caption: "Un día muy especial"
        },
        {
            src: "img/recuerdos/foto3.jpeg",
            caption: "Nuestras salidas"
        },
        {
            src: "img/recuerdos/foto4.jpeg",
            caption: "Nuestro amor crece cada día más"
        },
        {
            src: "img/recuerdos/foto5.jpeg",
            caption: "Una sorpresa para ti"
        },
        {
            src: "img/recuerdos/foto6.jpeg",
            caption: "Y muchos recuerdos por vivir 💕"
        }
    ]
},
  { day: 21, title: "Vale por fotos instantáneas juntos", icon: "📷", message: "Vamos a crear nuevos recuerdos y guardar algunos en fotografías para siempre." },
  { day: 22, title: "Vale por un jugo de fresa", icon: "🍓", message: "Un juguito de fresa para endulzar tu día. ¡Hecho con mucho amor!" },
  { day: 23, title: "Vale por fotos juntos navideñas", icon: "🎄", message: "Quiero tener fotografías navideñas contigo para recordar esta Navidad tan especial." },
  { day: 24, title: "Un video hecho por mí", icon: "🎥", message: "Llegaste al último día, mi amor. Preparé este video con mucho cariño, porque quería regalarte algo que saliera directamente de mi corazón. Gracias por cada momento, cada sonrisa y por ser parte de mi vida. Te Quiero. ♡", video: "video.mp4" }
];

const calendarGrid = document.getElementById("calendarGrid");
const backdrop = document.getElementById("modalBackdrop");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalGift = document.getElementById("modalGift");
const modalMessage = document.getElementById("modalMessage");
const modalExtra = document.getElementById("modalExtra");
const closeModal = document.getElementById("closeModal");
const closeButton = document.getElementById("closeButton");

let previousFocus = null;

function showChristmasWaitingMessage() {
    // Evitar que aparezcan varios mensajes a la vez
    const existing = document.getElementById("christmasWaiting");
    if (existing) existing.remove();

    const notice = document.createElement("div");
    notice.id = "christmasWaiting";
    notice.className = "christmas-waiting";

    notice.innerHTML = `
        <button class="waiting-close" aria-label="Cerrar">×</button>
        <div class="waiting-icon">🎄✨</div>
        <h3>¡Un poquito más, mi amor! ❤️</h3>
        <p>
            Has llegado al último regalito de nuestro calendario.
            Sé que tienes mucha curiosidad por descubrirlo,
            pero quiero que sea una sorpresa muy especial.
        </p>
        <p class="waiting-highlight">
            🎁 El día 25 se desbloqueará a las 00:00 de la medianoche,
            cuando comience la Navidad.
        </p>
        <p>Gracias por esperar, preciosa. Te quiero muchísimo. ♡</p>
        <div class="waiting-hearts">♡ ♥ ♡</div>
    `;

    document.body.appendChild(notice);

    notice.querySelector(".waiting-close").addEventListener("click", () => {
        notice.remove();
    });
}

function renderCalendar() {
  surprises.forEach((surprise) => {
    const button = document.createElement("button");
    button.className = "day";
    button.type = "button";
    button.textContent = surprise.day;
    button.setAttribute("aria-label", `Abrir sorpresa del día ${surprise.day}`);
    //button.addEventListener("click", () => openSurprise(surprise, button));
   
button.addEventListener("click", () => {

    if (surprise.day === 24) {
        const unlockDate = new Date(2026, 11, 25, 0, 0, 0);
        const now = new Date();

        if (now < unlockDate) {
            showChristmasWaitingMessage();
            return;
        }
    }

    // Todos los días anteriores quedan desbloqueados
    openSurprise(surprise, button);
});

    calendarGrid.appendChild(button);
  });
}

let resumeMusicAfterVideo = false;
function openSurprise(surprise, trigger) {
    previousFocus = trigger;

    modalIcon.textContent = surprise.icon;
    modalTitle.textContent = surprise.day === 24
        ? "¡Mi regalo final!"
        : "¡Sorpresa!";

    modalGift.textContent = surprise.title;
    modalMessage.textContent = surprise.message;
    modalExtra.innerHTML = "";

    // Activar el diseño grande solamente para el día 20
    backdrop.querySelector(".surprise-modal").classList.toggle(
        "gallery-modal",
        surprise.day === 20
    );

    // GALERÍA DE FOTOS DEL DÍA 20
    if (surprise.photos && surprise.photos.length > 0) {
        const gallery = document.createElement("div");
        gallery.className = "memory-gallery";

        surprise.photos.forEach((photo, index) => {
            const card = document.createElement("div");
            card.className = "memory-card";

            const image = document.createElement("img");
            image.src = photo.src;
            image.alt = photo.caption || `Recuerdo ${index + 1}`;
            image.loading = "lazy";

            const caption = document.createElement("p");
            caption.textContent = photo.caption;

            card.appendChild(image);
            card.appendChild(caption);
            gallery.appendChild(card);
        });

        modalExtra.appendChild(gallery);
    }

    // ENLACE DE SPOTIFY DEL DÍA 14
    if (surprise.day === 14) {
        const link = document.createElement("a");
        link.href = "https://open.spotify.com/";
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "Abre aquí tu playlist ♡";
        link.className = "playlist-link";
        modalExtra.appendChild(link);

        const hint = document.createElement("p");
        //hint.textContent =
          //  "Puedes reemplazar el enlace de Spotify por el enlace de tu playlist en script.js.";
        modalExtra.appendChild(hint);
    }

    // VIDEO DEL DÍA 24
    // VIDEO DEL DÍA 24
    if (surprise.day === 24) {

        // Recordar si la música estaba sonando
        resumeMusicAfterVideo = !backgroundMusic.paused;

        // Pausar música de fondo
        if (resumeMusicAfterVideo) {
            backgroundMusic.pause();
        }

        const video = document.createElement("video");
        video.src = surprise.video;
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.setAttribute("aria-label", "Video de amor");
        modalExtra.appendChild(video);

        const hint = document.createElement("p");
        hint.textContent = "Es un video especial, espero te guste. ❤️";
        modalExtra.appendChild(hint);
    }

    backdrop.classList.add("show");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModal.focus();
}


function closeSurprise() {
    backdrop.classList.remove("show");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    const video = modalExtra.querySelector("video");

    if (video) {
        video.pause();
    }

    modalExtra.innerHTML = "";

    // La música vuelve únicamente si se pausó para reproducir el video
    if (video && resumeMusicAfterVideo) {
        backgroundMusic.play().catch(() => {});
    }

    resumeMusicAfterVideo = false;

    if (previousFocus) previousFocus.focus();
}

closeModal.addEventListener("click", closeSurprise);
closeButton.addEventListener("click", closeSurprise);
backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeSurprise();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && backdrop.classList.contains("show")) closeSurprise();
});

renderCalendar();

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

backgroundMusic.volume = 0.35;

let musicStarted = false;

async function startMusic() {
    if (musicStarted) return;

    try {
        await backgroundMusic.play();

        musicStarted = true;
        musicButton.classList.add("playing");
        musicButton.textContent = "♫";

    } catch (error) {
        console.log("El navegador bloqueó el autoplay. Esperando interacción.");
    }
}

// Intentar reproducir al cargar la página
window.addEventListener("load", () => {
    startMusic();
});

// Si Chrome bloquea el autoplay, iniciar con la primera interacción
document.addEventListener("pointerdown", startMusic, { once: true });
document.addEventListener("keydown", startMusic, { once: true });

// Botón para pausar y reproducir
musicButton.addEventListener("click", async (event) => {
    event.stopPropagation();

    if (backgroundMusic.paused) {
        await startMusic();

        if (!musicStarted) return;
    } else {
        backgroundMusic.pause();
    }

    musicButton.classList.toggle("playing", !backgroundMusic.paused);
});
function showUnderConstruction(day) {
    modalIcon.textContent = "🎁";
    modalTitle.textContent = "¡Sorpresa en preparación!";
    modalGift.textContent = "Esta sorpresa aún está en construcción ❤️";

    modalMessage.textContent =
        "Mi amor, estoy preparando algo especial para ti. " +
        "Ten un poquito de paciencia, pronto podrás descubrir esta sorpresa. " +
        "Cada detalle está hecho con mucho amor. ♡";

    modalExtra.innerHTML = "";

    backdrop.querySelector(".surprise-modal")
        .classList.remove("gallery-modal");

    backdrop.classList.add("show");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    closeModal.focus();
}