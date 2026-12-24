// ====== CONFIGURACIÓN (editá acá) ======
const CONFIG = {
  timezone: "America/Argentina/Cordoba",
  availableFromStart: 8,      // regalos 1..8 abiertos desde la entrega
  welcomeTitle: "Bienvenido a nuestro pueblito navideño",
  welcomeText: "Un pequeño pueblo con veinticuatro sorpresas, hecho para vos.",
  villageTitle: "Elegí una casita",
  musicUrl: ""                // ej: "assets/musica.mp3" (opcional, no suena solo)
};

const LINKS = {
  mini: "https://lucalevesque.github.io/miniregalo/",
  flower: "https://flowerisblooming.com/",
  garden: "https://littlewild.garden/",
  video: "https://mimi.anotherv.art/"
};

const day = n => `2026-12-${String(n).padStart(2, "0")}T00:00`;
const T = "";

// type: song|photo|cross|voucher|link|notes|movies|recipe|scene|sudoku|poem|ticket|fortune|letter|envelope
const GIFTS = [
  {n:1, title:"Un mini regalo para vos", type:"link", url:LINKS.mini, embed:true, text: "Para empezar, espero que te guste"},
  {n:2, title:"Un Snoopy navideño", type:"photo", style:"polaroid", img:"assets/images/snoopy-navidad.jpg", text:"Otro peque que me hace acordar a vos y algunos peluchitos más."},
{n:3, title:"Momento de jugar", type:"cross", text:"Completá el crucigrama.",
   words:[
     {clue:"Palabra que me moría por decirte aunque lo supe desde el día uno (sin espacio)", answer:"TEAMO", r:0, c:0, dir:"D"},
     {clue:"Como te referías a mí cuando nos conocimos", answer:"AMIGO", r:2, c:0, dir:"A"},
     {clue:"El nombre de tu gatito (según vos)", answer:"LOLO", r:1, c:4, dir:"D"}
   ],
   win:"¡Bien mi pequee, te ganaste muchos besos!"},
  {n:4, title:"Un regalito para Caramelo", type:"photo", style:"postal", img:"assets/images/caramelo-navidad.jpg", text:"Te regalo la sonrisa que te va a sacar verlo así"},
  {n:5, title:"Un poquito de dulzura", type:"voucher", img:"assets/images/mantecol.jpg", head:"VALE POR UN MANTECOL", text:"hay límite, no te quiero empachado"},
  {n:6, title:"Nuestro pequeño recuerdo navideño", type:"photo", style:"postal", img:"assets/images/foto-navidad-nosotros.jpg", text:T},
  {n:7, title:"Un regalito para que sigas ganandoles a todos", type:"photo", style:"polaroid", img:"assets/images/palo-pool.jpg", text:"Es un palo de pool para plato, cuando llegues a este regalo avisame asi te lo mando, no te lo quería spoilear antes jajaj"},
  {n:8, title:"Una canción que me hace pensar en vos y en Navidad", type:"song", song:"Mistletoe", artist:"Justin Bieber", url:"https://open.spotify.com/intl-es/track/7xapw9Oy21WpfEcib2ErSA?si=89fc1a1aeb7742d23c237968bd7c44e3", text:T},
  {
    n: 9,
    title: "Diez cosas más mágicas que la Navidad",
    type: "notes",
    items: [
      "Tu risa",
      "Tus chistes",
      "Tu paciencia (conmigo en particular)",
      "Tus canciones favoritas",
      "Tu manera de demostrarme tu cariño",
      "Lo expresivo que sos con lo que sentís (quizá yo te conozco demasiado también)",
      "La forma tan bonita en la que me pedís mimos",
      "Tu personalidad",
      "Lo buen amigo, increíble novio y ser humano que sos",
      "Tu inteligencia emocional"
      
    ]
  },
  {
    n: 10,
    title: "Nuestra cita navideña",
    type: "movies",
    text: "Te invito a una noche de pelis conmigo, acá van algunas ideas",
    movies: [
      { title: "El Expreso Polar", img: "assets/images/peli-1.jpg", desc: "", url: "" },
      { title: "Mi pobre angelito", img: "assets/images/peli-2.jpg", desc: "", url: "" },
      { title: "Serendipia", img: "assets/images/peli-3.jpg", desc: "", url: "" },
      { title: "Realmente Amor", img: "assets/images/peli-4.jpg", desc: "", url: "" }
    ]
  },
  {
    n: 11,
    title: "Cita navideña horneando",
    type: "recipe",
    name: "Galletitas navideñas",
    img: "assets/images/galletitas.jpg",
    text: "Para que hagamos juntos al mismo tiempo uno de estos días",
    ingredients: [
      "Para las galletitas:",
      "250 g de harina",
      "125 g de manteca a temperatura ambiente",
      "125 g de azúcar",
      "1 huevo",
      "Ralladura de un limón o naranja",
      "Para el glaseado:",
      "200 g de azúcar glas",
      "1 clara de huevo",
      "1/2 limón"
    ],
    steps: [
      "Batí la manteca junto con el azúcar hasta obtener una pasta cremosa.",
      "Integrá el huevo (y la ralladura) y mezclá bien.",
      "Agregá la harina y mezclá con las manos hasta obtener una masa lisa y suave.",
      "Envolvé la masa en film y reservala en la heladera durante 30 minutos.",
      "Pasado el tiempo, poné la masa sobre una mesada con papel manteca o film y estirala con palo de amasar hasta que quede pareja, de aproximadamente 1 cm de grosor.",
      "Para que adquiera firmeza, podés llevarla al freezer unos 10 minutos; así será más fácil cortarla con los moldes (arbolitos, renos, botas o muñecos de jengibre).",
      "Ubicá todas las galletas sobre una placa antiadherente, separadas entre sí.",
      "Llevá al horno precalentado a 180° durante 10 a 15 minutos. Retirá y dejá enfriar por completo.",
      "Glaseado: tamizá el azúcar glas a cucharadas sobre la clara de huevo y remové con varillas hasta lograr la consistencia deseada.",
      "Agregá unas gotitas de jugo de limón y mezclá.",
      "Pasá la mezcla a una manga pastelera con boquilla fina, decorá cada galleta a gusto y dejá secar."
    ]
  },
  {n:12, title:"Nuestro uniforme oficial de Navidad", type:"photo", style:"frame", img:"assets/images/pijamas-navidad.jpg", text:T},
  {n:13, title:"Una escena que me representa", type:"scene", vid:"assets/images/45days.mp4", name:"How I met Your Mother", url:"", text: "Es tan hermoso estar enamorado de vos, que no puedo evitar pensar en esta escena. Me hubiera encantado poder hacer eso años antes, para disfrutar más tiempo con vos."},
  {n:14, title:"Un jardín para vos", type:"link", url:"https://littlewild.garden/b/2a5a92382ef64e74bec6307fba62430c", embed:false, img:"assets/images/bouquet.jpg", text:T},
  {
    n: 15,
    title: "Un desafío para dos",
    type: "sudoku",
    symbols: ["🎄", "🎅🏻", "🔔", "🥂"],
    solution: [[0,1,2,3], [2,3,0,1], [1,0,3,2], [3,2,1,0]],
    given: [[1,0,0,0], [0,0,1,0], [0,1,0,0], [0,0,0,1]],
    text: "Cada símbolo una vez por fila, columna y cuadrante",
    win: "Bien mi amor! No hacía falta que subas un sudoku para chamuyarme pero me gusta recordarlo"
  },

  {
    n: 16,
    title: "Para hacer más navideños nuestros jueguitos",
    type: "photo",
    style: "album",
    imgs: [
      { img: "assets/images/corbata.jpg", cap: "" },
      { img: "assets/images/corbata-2.jpg", cap: "" }
    ],
    text: "Aunque con los ojos tapados el que lo vea no vas a ser vos, regalito para mi :p"
  },
  {n:17, title:"Nuestro hogar en Navidad", type:"photo", style:"album", imgs:[{img:"assets/images/hogar-1.jpg", cap:""}, {img:"assets/images/hogar-2.jpg", cap:""}, {img:"assets/images/hogar-3.jpg", cap:""}, {img:"assets/images/hogar-4.jpg", cap:""}], text:"Un vistazo a nuestra casita en Navidad."},
  {
    n: 18,
    title: "Un poema para vos",
    type: "poem",
    text: `Dos palabras
— Alfonsina Storni

Esta noche al oído me has dicho dos palabras
comunes. Dos palabras cansadas
de ser dichas. Palabras
que de viejas son nuevas.

Dos palabras tan dulces que la luna que andaba
filtrando entre las ramas
se detuvo en mi boca. Tan dulces dos palabras
que una hormiga pasea por mi cuello y no intento
moverme para echarla.

Tan dulces dos palabras
que digo sin quererlo -¡oh, qué bella, la vida!-
Tan dulces y tan mansas
que aceites olorosos sobre el cuerpo derraman.

Tan dulces y tan bellas
que nerviosos, mis dedos,
se mueven hacia el cielo imitando tijeras.
Oh, mis dedos quisieran
cortar estrellas.`
  },
  {
    n: 19,
    title: "Abajo del muérdago",
    type: "voucher",
    img: "assets/images/muerdago.jpg",
    head: "¡Muérdago!",
    text: "Te regalo una noche de besos.",
    deco: "🌿"
  },
  {n:20, title:"Un pequeño video para vos", type:"link", url:"https://mimi.anotherv.art/m/FdbTu2jw4W", embed:false, text:""},
  {
    n: 21,
    title: "Cena para dos",
    type: "voucher",
    img: "assets/images/cena.jpg",
    head: "Vale por una cena cocinada por mí",
    text: "Elegí qué día y a qué hora tenés libre así lo agendamos.",
    booking: true
  },
  {
    n: 22,
    title: "Nuestra primera noche hablando",
    type: "photo",
    style: "album",
    imgs: [
      { img: "assets/images/chat-1.jpg", cap: "" },
      { img: "assets/images/chat-2.jpg", cap: "" }
    ],
    text: `esa noche no podía dejar de sonreír

fun fact: yo había escrito "hacía mucho no me reía tanto" dos veces y lo borré porque me dio vergüenza, pero me volvió loco que lo dijeras vos con otras palabras. hoy me doy cuenta que ya teníamos conexión desde el primer día.`
  },
{
    n: 23,
    title: "Una predicción para nosotros",
    type: "fortune",
    text: "Puedo predecir que vamos a tener un bebé hermoso al que vamos a llenar de mucho cariño y amor, porque amar es lo que mejor nos sale si estamos juntos.",
    imgs: [
      "assets/images/bebe-foto-1.jpg",
      "assets/images/bebe-foto-2.jpg"
    ],
    vid: "assets/images/bebe-video.mp4",
    vidCaption: "quiero que sea un mini vos, así de adorable"
  },
  {
    n: 24,
    title: "Para abrir en Navidad",
    type: "envelope",
    img: "assets/images/anillo.jpg",
    text: `Solo me queda agradecerte por llegar hasta acá, por elegirme estos últimos 24 días y desde que nos conocimos. Gracias por alegrarme la vida de la mejor forma posible, despertando en mí el amor y la felicidad. Quizá nunca sea posible explicarte cómo me cambiaste la vida, pero me conformo con poder darte la misma sensación.

No te asustes con este regalito: no es la propuesta, pero existe algo que se llama anillo de promesa; quería regalártelo porque es como comprometerse a comprometerse, y vos merecés todos los anillos posibles. Esta noche buena brindo por nosotros y por la sonrisa que me pusiste en la cara desde que apareciste. Te amo con mi vida entera, loca e inmensamente. Feliz Navidad, amor de mi vidaa. Que tengas felices fiestas y una feliz vida.`,
    unlock: "2026-12-25T00:00"
  }
].map(g => ({unlock: day(g.n), ...g}));
