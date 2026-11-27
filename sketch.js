//variables
let computador;
let windows;
let lienzo;

// transición entre estados 
let tiempoTransicion = 0;

// Estados del computador
let estado = "apagado";
let tiempoEncendido = 0;

//glitch 
let glitchEnPantallaCompleta = false;

// Posición de la pantalla
let pantallaX = 54;
let pantallaY = 63;
let pantallaW = 292;
let pantallaH = 223;

// animación tipográfica final
let inicioTipografia = 0;
let faseFinal = "tipografia";

// Escritorio Windows
let escritorio;
let carpeta;
let ventana;
let nombre;

//escenas
let escena = 0;

//ventanas
let ventanahap;
let ventanaaaaa;
let ventanar4ro;
let ventanasamps;

//ventana de informacion
let mostrarInfo = false;

// registro de mundos completos
let mundosCompletados = [];

//colapso (final)
let inicioColapso = 0;

// fragmentos colpaso 
let fragmentosColapso = [];
let fragmentosIniciados = false;

//universo aaaa 
// Cuadrícula
let aaaaTamano = 10;
let aaaaCuadrados = [];

// Paleta de colores
const aaaaColores = [
  "#dedede",
  "#ffffff",
  "#777777",
  "#426f8c",
  "#3b9b8d",
  "#523a83",
  "#8d287b",
  "#874338",
  "#587536",
  "#b58c36"
];

// audio aaaa
let aaaaSonido;
let aaaaFFT; //frecuencia
let aaaaAmplitud; //amplitud 

let aaaaAudioCargado = false;
let aaaaReproduciendo = false;

// Cámara y HandPose
let aaaaVideo;
let aaaaHandPose;
let aaaaManos = [];

// Control de la reproducción y la intensidad visual
let aaaaTiempoGuardado = 0;
let aaaaNivel = 0;
let aaaaNivelSuave = 0;

// intensidad de las frecuencias
let aaaaGraves = 0;
let aaaaMedios = 0;
let aaaaAgudos = 0;

// Valores suavizados de las frecuencias
let aaaaGravesSuaves = 0;
let aaaaMediosSuaves = 0;
let aaaaAgudosSuaves = 0;

// Estado del universo
let aaaaFinalizado = false;

// Estado de inicialización de la cámara
let aaaaCamaraInicializando = false;
let aaaaCamaraLista = false;

//universo hap
// audio
let hapSonido;
let hapFFT;
let hapAmplitud;
let hapAudioCargado = false;

// Reproducción
let hapReproduciendo = false;
let hapTiempoGuardado = 0;
let hapTiempoInicio = 0;

// Frecuencias
let hapGraves = 0;
let hapAgudos = 0;
let hapNivel = 0;

//intensidad 
let hapGravesSuaves = 0;
let hapAgudosSuaves = 0;
let hapNivelSuave = 0;

// Estado del universo
let hapFinalizado = false;

//samps
// audio y frecuencia
let sampsFFT;
let sampsGraves = 0;
let sampsAgudos = 0;
let sampsNivel = 0;
let sampsAmplitud;

let sampsSonido;
let sampsAudioCargado = false;
let sampsReproduciendo = false;
let sampsFinalizado = false;

// frames animacion
let sampsFrames = [];
let sampsIndiceFrame = 0;
let sampsTiempoAcumulado = 0;
let sampsVelocidadAnimacion = 15;

// movimeinto visual
let sampsDesplazamientoX = 0;
let sampsIntensidadAgudos = 0;

// camara y reconocimiento facial
let sampsFaceMesh;
let sampsVideo;
let sampsFaces = [];

//posiicion cara 
let sampsCentroXInicial = null;
let sampsCentroYInicial = null;

// movimeinto cara 
let sampsMovimientoCamaraX = 0;
let sampsMovimientoCamaraY = 0;

let sampsObjetivoCamaraX = 0;
let sampsObjetivoCamaraY = 0;

// estado del universo 
let sampsInicializando = false;
let sampsListo = false;

let sampsCamaraInicializando = false;
let sampsCamaraLista = false;

//universo raro 
//audio y control de reproducción
let r4roSonido;
let r4roAudioCargado = false;
let r4roReproduciendo = false;
let r4roTiempoGuardado = 0;
let r4roFinalizado = false;

// análisis de frecuencias y amplitud
let r4roFFT; 
let r4roAmplitud;
let r4roTiempoInicio = 0;

// granulado
let r4roTamano = 8;
let r4roPuntos = [];
let r4roIntensidadColores = [1, 0.35, 1];

let r4roCapaGranulado;

// control de colores
let r4roPanelColores;
let cursorPersonalizadoSliders; //cursor sliders 

// Control de amplitud y frecuencias graves
let r4roNivel = 0;
let r4roNivelSuave = 0;
let r4roGraves = 0;
let r4roGravesSuaves = 0;

let tituloTematto;//titulo 

//documentos notepad
let notepadScroll = 0;
let notepadMaxScroll = 0;

//sonido de toda la experiencia 
let sonidoInicio;
let sonidoGlitch;
let sonidoCierre;
let cierreYaInicio = false;
let glitchFinalYaInicio = false;

//inicio mundo samps 
async function sampsIniciar() {

  if (sampsInicializando || sampsListo) return; //evita loop

  sampsInicializando = true;

  //cargar fotogramas
   //referencia https://co.pinterest.com/pin/710091066297600223/

sampsFrames = await Promise.all(
  Array.from({ length: 45 }, (_, i) => {
    let numero = String(i + 1).padStart(3, "0");
    return loadImage("assets/frame_" + numero + ".png");
  })
);

console.log("Los 45 fotogramas están cargados"); //verificar que todos los fotogramas carguen

  //audio
  sampsSonido = await loadSound("assets/SAMPS.mp3");

  //analizador de frecuencias 
  sampsFFT = new p5.FFT(64);
  sampsSonido.connect(sampsFFT);

  //amplitud
  sampsAmplitud = new p5.Amplitude();
  sampsSonido.connect(sampsAmplitud);

  //estado de carga
  sampsAudioCargado = true;
  sampsListo = true;
  sampsInicializando = false;

  console.log("SAMPS cargado correctamente");
}


async function setup() {
  console.log("TEMATTO comenzó");

  lienzo = createCanvas(400, 384); // Crear el lienzo principal
  
  
  // universo raro , capa de granualdo
  r4roCapaGranulado = createGraphics(380, 338);
  r4roCapaGranulado.pixelDensity(1);
  r4roCapaGranulado.noStroke();

  r4roCrearCuadricula();
  r4roCrearControlesColor();
 
//cargar imagenes 
  computador = await loadImage("assets/compu.jpeg");
  console.log("1. Computador cargado");

  windows = await loadImage("assets/windows98.jpg");
  console.log("2. Windows cargado");

  escritorio = await loadImage("assets/escritorio.jpeg");
  console.log("3. Escritorio cargado");

  carpeta = await loadImage("assets/icono ventana.png");
  tituloTematto = await loadImage("assets/titulo.png");
  console.log("4. Carpeta cargada");

  ventana = await loadImage("assets/emergente1.png");
  console.log("5. Ventana cargada");

  //sonidos de la expoeriencia inicio cierre y glitch 
  sonidoInicio = await loadSound("assets/INICIO.wav");
sonidoGlitch = await loadSound("assets/GLITCH.wav");
sonidoCierre = await loadSound("assets/CIERRE.wav");

//audio universo aaaa
  aaaaSonido = await loadSound("assets/AAA.mp3");
  console.log("6. Audio AAAA cargado");

  //frecuencia 
  aaaaFFT = new p5.FFT(1024);
  aaaaSonido.connect(aaaaFFT);
//amplitud 
  aaaaAmplitud = new p5.Amplitude();
  aaaaSonido.connect(aaaaAmplitud);

  aaaaAudioCargado = true;
  
//universo hap 
  hapSonido = await loadSound("assets/HAP.mp3");
  console.log("7. Audio HAP cargado");
//frecuencia
  hapFFT = new p5.FFT(64);
  hapSonido.connect(hapFFT);
//amplitud
  hapAmplitud = new p5.Amplitude();
  hapSonido.connect(hapAmplitud);

  hapAudioCargado = true;

  console.log("HAP terminado");

  //universo raro 
  r4roSonido = await loadSound("assets/RARO.mp3");
  console.log("8. Audio RARO cargado");
//frecuencia
  r4roFFT = new p5.FFT(1024);
  r4roSonido.connect(r4roFFT);
//amplitud
  r4roAmplitud = new p5.Amplitude();
  r4roSonido.connect(r4roAmplitud);

  r4roAudioCargado = true;
//cuándo termina la canción
  r4roSonido.onended(() => {

  // solo cuando la cancion termina normal por si sola 
  if (r4roReproduciendo && escena === 4) {

    r4roReproduciendo = false;
    r4roFinalizado = true;
    r4roTiempoGuardado = 0;

    console.log("UNIVERSO RARO COMPLETADO");

    completarMundo(4);//finalizar universo 
  }

});

  console.log("RARO terminado de cargar");

  //samps
  console.log("Iniciando SAMPS");

  await sampsIniciar();

  console.log("SAMPS terminó de cargar");

  //canvas 
  ajustarPantalla(); // Ajustar el contenido a las dimensiones de la pantalla

  frameRate(30);// Establecer la velocidad de actualización del proyecto

  console.log("TEMATTO: setup terminado");
}


// Iniciar cámara y reconocimiento facial de SAMPS
async function sampsIniciarCamara() {

  if (sampsCamaraInicializando || sampsCamaraLista) {
    return;
  }

  sampsCamaraInicializando = true;

  try {

    // Configuración de FaceMesh
    let opciones = {
      maxFaces: 1,
      refineLandmarks: false,
      flipHorizontal: false
    };

    // Cargar modelo
    sampsFaceMesh = await ml5.faceMesh(opciones);

    // Activar cámara
    sampsVideo = createCapture(VIDEO);

    sampsVideo.size(640, 480);
    sampsVideo.hide();

    // Esperar hasta que el video tenga dimensiones reales
    await new Promise((resolve, reject) => {

      const video = sampsVideo.elt;

      if (video.readyState >= 2 &&
          video.videoWidth > 0 &&
          video.videoHeight > 0) {
        resolve();
        return;
      }

      video.addEventListener("loadeddata", resolve, { once: true });

      video.addEventListener("error", () => {
        reject(new Error("No se pudo cargar el video de SAMPS"));
      }, { once: true });

    });

    // Comprobar que la cámara tenga dimensiones válidas
    if (
      sampsVideo.elt.videoWidth === 0 ||
      sampsVideo.elt.videoHeight === 0
    ) {
      throw new Error("La cámara todavía no tiene dimensiones válidas");
    }

    console.log("VIDEO WIDTH:", sampsVideo.elt.videoWidth);
console.log("VIDEO HEIGHT:", sampsVideo.elt.videoHeight);
console.log("VIDEO READY:", sampsVideo.elt.readyState);

    // Iniciar reconocimiento facial
    sampsFaceMesh.detectStart(
      sampsVideo,
      sampsGotFaces
    );

    sampsCamaraLista = true;

    console.log("Cámara SAMPS activada correctamente");

  } catch (error) {

    console.error("Error al iniciar SAMPS:", error);

    sampsCamaraLista = false;

    if (sampsVideo) {
      sampsVideo.remove();
      sampsVideo = null;
    }

  } finally {

    sampsCamaraInicializando = false;

  }
}


// Recibir resultados del reconocimiento facial
function sampsGotFaces(results) {

  sampsFaces = results;

}

//dibujar universo sampa 
function dibujarSAMPS() {

  // los frames estan cargando 
  if (!sampsListo || sampsFrames.length === 0) {
    noStroke();
    fill(0);
    rect(0, 0, 380, 338);
    return;
  }

  // Si la música está pausada, mantener el primer fotograma
  if (!sampsReproduciendo) {
    dibujarSampsFrame(sampsFrames[0]);
    return;
  }

  // amplitud
  sampsNivel = sampsAmplitud.getLevel();

  // frecuencias
  let espectro = sampsFFT.analyze();

  // promedio de frecuecnias graves 
  let sumaGraves = 0;

  for (let i = 0; i < 6; i++) {
    sumaGraves += espectro[i];
  }

  sampsGraves = sumaGraves / 6;

  // promedio de frecuencias agudas 
  let sumaAgudos = 0;

  for (let i = 15; i < 30; i++) {
    sumaAgudos += espectro[i];
  }

  sampsAgudos = sumaAgudos / 15;

  // agudos controlan destellos blancos 
  sampsIntensidadAgudos = map(
    constrain(sampsAgudos, 0, 0.002),
    0,
    0.002,
    0,
    100
  );

  // movimiento de la camara segun cara 
  if (sampsFaces.length > 0) {

    let caraX = sampsFaces[0].faceOval.x;
    let caraY = sampsFaces[0].faceOval.y;

    //Registrar la posición inicial del rostro
    if (sampsCentroXInicial === null) {
      sampsCentroXInicial = caraX;
      sampsCentroYInicial = caraY;
    }

    // calcular desplazamiento respecto a la posición inicial
    sampsObjetivoCamaraX =
      (caraX - sampsCentroXInicial) * 0.25;

    sampsObjetivoCamaraY =
      (caraY - sampsCentroYInicial) * 0.25;

    //suavizar movimiemto de la camara 
    sampsMovimientoCamaraX = lerp(
      sampsMovimientoCamaraX,
      sampsObjetivoCamaraX,
      0.08
    );

    sampsMovimientoCamaraY = lerp(
      sampsMovimientoCamaraY,
      sampsObjetivoCamaraY,
      0.08
    );
  }

//garves controlan movimiento 
  let intensidadGraves = map(
    constrain(sampsGraves, 0, 0.02),
    0,
    0.02,
    0,
    7
  );

  let movimiento = sin(frameCount * 0.4) * intensidadGraves;
 // Suavizar el desplazamiento horizontal
  sampsDesplazamientoX = lerp(
    sampsDesplazamientoX,
    movimiento,
    0.08
  );

  // la amplitud controla la velocidad 
  sampsVelocidadAnimacion = map(
    constrain(sampsNivel, 0, 0.2),
    0,
    0.2,
    15,
    45
  );

  // dibujar fotograma con desplazamiento 
  dibujarSampsFrame(
    sampsFrames[sampsIndiceFrame],
    sampsDesplazamientoX + sampsMovimientoCamaraX,
    sampsMovimientoCamaraY
  );
//actualizar la secuencia de fotogramas
  // avanzar segun el tiempo y la velocidad 
  sampsTiempoAcumulado += deltaTime;

  if (
    sampsTiempoAcumulado >=
    1000 / sampsVelocidadAnimacion
  ) {
// Avanzar al siguiente fotograma de la secuencia
    sampsIndiceFrame =
      (sampsIndiceFrame + 1) % sampsFrames.length;

    sampsTiempoAcumulado -=
      1000 / sampsVelocidadAnimacion;

    // destellos blancos controlados por agudos 
    if (sampsIntensidadAgudos > 25) {

      let transparencia = map(
        sampsIntensidadAgudos,
        25,
        100,
        0,
        120
      );

      noStroke();
      fill(255, 255, 255, transparencia);

      rect(0, 0, 380, 338);
    }
  }
}

//frames samps 
function dibujarSampsFrame(
  frame,
  moverX = 0,
  moverY = 0
) {

  if (!frame) return; // Comprobar que exista un fotograma para dibujar

  let zoomCamara = 1.15;

  // área de visualización de SAMPS
  let ancho = 380;
  let alto = 338;

  // cubrir toda la ventana 
  let escala = max(
    ancho / frame.width,
    alto / frame.height
  ) * zoomCamara;
  
 // Calcular las dimensiones del fotograma escalado
  let anchoImagen = frame.width * escala;
  let altoImagen = frame.height * escala;
  
// Centrar el fotograma y aplicar los desplazamientos
  image(
    frame,
    (ancho - anchoImagen) / 2 + moverX,
    (alto - altoImagen) / 2 + moverY,
    anchoImagen,
    altoImagen
  );
}

//controlar reproduciona udio 
async function sampsControlarAudio() {
  if (!sampsAudioCargado || !sampsSonido) return;
// Comprobar que el audio esté cargado
  await userStartAudio();

  //pausar reproduccion
  if (sampsSonido.isPlaying()) {
    // Guardar el tiempo actual antes de pausar
    sampsTiempoGuardado = sampsSonido.currentTime;
    sampsSonido.pause();
    sampsReproduciendo = false;

    console.log("SAMPS PAUSADO");

  } else {

    //reiniciar animacion si el universo ya se acabo 
    if (sampsFinalizado) {
      sampsTiempoGuardado = 0;
      sampsIndiceFrame = 0;
      sampsTiempoAcumulado = 0;
      sampsFinalizado = false;
    }
// Reanudar el audio desde el último tiempo guardado
    sampsSonido.play(0, 1, 1, sampsTiempoGuardado);
    sampsReproduciendo = true;

    console.log("SAMPS REPRODUCIENDO");
  }
}

//detener audio samps 
function sampsDetenerAudio() {
   // Guardar el tiempo actual y detener la reproducción
  if (sampsSonido && sampsSonido.isPlaying()) {
    sampsTiempoGuardado = sampsSonido.currentTime;
    sampsSonido.stop();
  }

  sampsReproduciendo = false;// Actualizar el estado de reproducción
}
//cerrar camara de samps 
function sampsCerrarCamara() {
   // Detener todas las pistas de la cámara y eliminar la captura
  if (sampsVideo && sampsVideo.elt && sampsVideo.elt.srcObject) {
    sampsVideo.elt.srcObject.getTracks().forEach(track => track.stop());
    sampsVideo.remove();
  }
   // Restablecer las variables de la cámara y el reconocimiento facial
  sampsVideo = null;
  sampsFaces = [];
  sampsCamaraLista = false;
  sampsCentroXInicial = null;
  sampsCentroYInicial = null;
}
//dibuajr boton samps 
function sampsDibujarBoton() {
  //fondo 
  push();
  noStroke();
  fill("#123e52");
  rect(10, 10, 65, 22, 3);
   // Mostrar el estado de reproducción
  fill("#ffffff");
  textFont("monospace");
  textSize(7);
  textAlign(CENTER, CENTER);
  text(sampsReproduciendo ? "Ⅱ PAUSE" : "▶ PLAY", 42.5, 21);
  pop();
}

//dibujar boton raro
function r4roDibujarBoton() {

  push();

  // fondo y borde
  fill("#100307");
  stroke("#98508E");
  strokeWeight(1.2);
  rect(10, 10, 65, 22, 3);

  //texto
  noStroke();
  fill("#98508E");
  textFont("monospace");
  textSize(8);
  textAlign(CENTER, CENTER);

   // Mostrar el estado de reproducción
  if (r4roReproduciendo) {
    text("Ⅱ PAUSE", 42.5, 21);
  } else {
    text("▶ PLAY", 42.5, 21);
  }

  pop();
}

//control de audio raro 
async function r4roControlarAudio() {
// Comprobar que el audio esté cargado
  if (!r4roAudioCargado || !r4roSonido) return;

  await userStartAudio();

  // reproduccion
  if (!r4roSonido.isPlaying()) {
 // Reiniciar desde el comienzo si el universo ya terminó
    if (r4roFinalizado) {
      r4roTiempoGuardado = 0;
      r4roFinalizado = false;
    }
// Reproducir el audio desde el último tiempo guardado
    r4roSonido.play(
      0,
      1,
      1,
      r4roTiempoGuardado
    );
// Registrar el inicio de la reproducción
    r4roTiempoInicio = millis();
    r4roReproduciendo = true;

    console.log("RARO REPRODUCIENDO");

  }

  //pausar
  else {
  // Guardar el tiempo actual antes de pausar
    r4roTiempoGuardado = r4roObtenerTiempo();

    r4roSonido.pause();

    r4roReproduciendo = false;

    console.log("RARO PAUSADO");
  }
}

//calcualr tiempo de reproduccion 
function r4roObtenerTiempo() {
// Si el audio está reproduciéndose, calcular el tiempo transcurrido desde que comenzó la reproducción y sumarlo al tiempo guardado
  return r4roReproduciendo
    ? r4roTiempoGuardado +
      (millis() - r4roTiempoInicio) / 1000
    : r4roTiempoGuardado;
}


//deterna audio raro 
function r4roDetenerAudio() {

  if (!r4roSonido) return;

  // Cambiar estado antes de detener el audio
  r4roReproduciendo = false;

  if (r4roSonido.isPlaying()) {
    r4roSonido.stop();
  }

  r4roTiempoGuardado = 0;
  r4roTiempoInicio = 0;
}

// crear partuculas del mundo 
function r4roCrearCuadricula() {

  // reiniciar la lista de partículas
  r4roPuntos = [];

  // calcular la cantidad de filas y columnas según el tamaño de cada partícula
  const columnas = ceil(380 / r4roTamano);
  const filas = ceil(338 / r4roTamano);

  // recorrer las filas y columnas para distribuir las partículas
  for (let fila = 0; fila < filas; fila++) {
    for (let columna = 0; columna < columnas; columna++) {

      // calcular la posición de cada partícula
      let x = columna * r4roTamano;
      let y = fila * r4roTamano;

      // generar variaciones de intensidad mediante ruido
      let ruido = noise(x * 0.008, y * 0.008);
      let intensidad = map(ruido, 0, 1, 60, 255);

      // dejar espacios aleatorios en la distribución de partículas
      if (random() > 0.12) {
        r4roPuntos.push({
          x: x,
          y: y,
          intensidad: intensidad,
          ancho: random(1, 2.5),
          alto: random(1, 2.5),
          variacion: random(-35, 35),
          brillo: random(0.65, 1.25),
          raya: random(),
          largo: random(2, 8)
        });
      }
    }
  }
}

// seleccionar color de particula 
function r4roObtenerColorGlitch(x, y) {

  // generar un valor de ruido según la posición de la partícula
  let ruido = noise(x * 0.018, y * 0.035);

  // obtener las intensidades configuradas para cada color
  let cian = r4roIntensidadColores[0];
  let verde = r4roIntensidadColores[1];
  let rojo = r4roIntensidadColores[2];

  // calcular la suma de las intensidades disponibles
  let total = cian + verde + rojo;

  // devolver negro si todos los colores están desactivados
  if (total === 0) {
    return color(0, 0, 0);
  }

  // seleccionar un color según el ruido y su intensidad configurada
  let seleccion = ruido * total;

  if (seleccion < cian) {
    return color("#00eaff");
  }

  if (seleccion < cian + verde) {
    return color("#B6FF00");
  }

  return color("#ff304f");
}

// mundo raro 
function r4roDibujarEscena() {

  // dibujar el fondo negro del universo
  push();
  noStroke();
  fill(0);
  rect(0, 0, 380, 338);
  pop();

  // esperar a que la capa gráfica y el audio estén disponibles
  if (!r4roCapaGranulado || !r4roAudioCargado) return;

  // analizar audio 
  if (r4roSonido.isPlaying()) {

    // obtener el nivel general de amplitud
    r4roNivel = r4roAmplitud.getLevel();

    // obtener el espectro de frecuencias del sonido
    let espectro = r4roFFT.analyze();

    let picoGraves = 0;

    // detectar la frecuencia más intensa entre los primeros seis índices
    for (let i = 0; i <= 6; i++) {
      picoGraves = max(picoGraves, espectro[i]);
    }

    r4roGraves = picoGraves;

  } else {

    // establecer los valores de audio en cero cuando está detenido
    r4roNivel = 0;
    r4roGraves = 0;
  }

  // suavizar valores del audio 
  r4roGravesSuaves = lerp(
    r4roGravesSuaves,
    r4roGraves,
    0.08
  );

  r4roNivelSuave = lerp(
    r4roNivelSuave,
    r4roNivel,
    0.06
  );

  // amplitud controla el brillo de particulas 
  let brilloMusical = map(
    constrain(r4roNivelSuave, 0, 0.35),
    0,
    0.35,
    0.08,
    1.5
  );

  // graves movimeinto horizontal 
  let movimientoMusical = map(
    constrain(r4roGravesSuaves, 0, 100),
    0,
    100,
    0,
    25
  );

  // limpiar la capa gráfica antes de dibujar un nuevo fotograma
  r4roCapaGranulado.clear();

  // detener el dibujo si todos los controles de color están desactivados
  if (r4roIntensidadColores.every(valor => valor === 0)) {
    image(r4roCapaGranulado, 0, 0);
    return;
  }

  // particulas
  for (const punto of r4roPuntos) {

    // obtener el color correspondiente a la posición de cada partícula
    let colorBase = r4roObtenerColorGlitch(
      punto.x,
      punto.y
    );

    // combinar el brillo musical con la variación individual de cada partícula
    let brilloColor = brilloMusical * punto.brillo;
    brilloColor = constrain(brilloColor, 0, 1.5);

    // calcular los componentes RGB según el brillo obtenido
    let r = red(colorBase) * brilloColor;
    let g = green(colorBase) * brilloColor;
    let b = blue(colorBase) * brilloColor;

    // aplicar variaciones aleatorias a los componentes del color
    r += punto.variacion * 0.5;
    g += punto.variacion * 0.8;
    b += punto.variacion * 0.6;

    // limitar los valores de color al rango permitido
    r = constrain(r, 0, 255);
    g = constrain(g, 0, 255);
    b = constrain(b, 0, 255);

    // movimeinto franajs horizontal 
    let franja = noise(
      punto.y * 0.025,
      floor(frameCount / 3) * 0.1
    );

    let movimientoX = 0;

    // desplazar las partículas según el ruido y la intensidad de los graves
    if (franja > 0.48) {
      movimientoX = map(
        franja,
        0.48,
        1,
        0,
        movimientoMusical
      );
    }

    // variar el ancho de algunas partículas para crear líneas más largas
    let anchoActual = punto.raya > 0.94
      ? punto.largo
      : punto.ancho;

    // aplicar el color y dibujar cada partícula en la capa gráfica
    r4roCapaGranulado.fill(r, g, b, 230);

    r4roCapaGranulado.rect(
      punto.x + movimientoX,
      punto.y,
      anchoActual,
      punto.alto
    );
  }

  // mostrar la capa de partículas sobre el lienzo principal
  image(r4roCapaGranulado, 0, 0);
}

// controles de color 
function r4roCrearControlesColor() {

  // crear el contenedor del panel
  r4roPanelColores = createDiv();

  // configurar la apariencia y posición visual del panel
 r4roPanelColores.style("background", "rgba(3, 5, 10, 1)");
r4roPanelColores.style("width", "250px");
r4roPanelColores.style("box-sizing", "border-box");
r4roPanelColores.style("padding", "14px");
r4roPanelColores.style("border", "2px solid #8d287b");
r4roPanelColores.style("box-shadow", "none");
r4roPanelColores.style("font-family", "monospace");
r4roPanelColores.style("color", "#dedede");
r4roPanelColores.style("z-index", "10000");

  // agregar el título del panel
  let titulo = createDiv("CONTROLES GLITCH");
  titulo.parent(r4roPanelColores);
  titulo.style("font-size", "12px");
  titulo.style("margin-bottom", "10px");

  // definir los nombres de los controles de color
  let nombres = ["CIAN", "VERDE ACIDO", "ROJO"];

  // crear un slider para cada color
  for (let i = 0; i < 3; i++) {

    // crear una fila para organizar el nombre y el slider
    let fila = createDiv();
    fila.parent(r4roPanelColores);
    fila.style("display", "flex");
    fila.style("align-items", "center");
    fila.style("gap", "6px");
    fila.style("margin-bottom", "9px");

    // mostrar el nombre del color
    let nombre = createDiv(nombres[i]);
    nombre.parent(fila);
    nombre.style("width", "85px");
    nombre.style("font-size", "10px");
    nombre.style("flex-shrink", "0");

    // crear el slider con la intensidad inicial de cada color
    let slider = createSlider(
      0,
      1,
      r4roIntensidadColores[i],
      0.01
    );

    slider.parent(fila);
    slider.style("width", "100px");
    slider.style("margin", "0");

    // actualizar la intensidad del color al mover el slider
    slider.input(() => {
      r4roIntensidadColores[i] = Number(slider.value());
    });
  }

  // ocultar el panel al terminar de crearlo
  r4roPanelColores.hide();
}

//posicionar controles de color 
function r4roActualizarControles() {
  if (!r4roPanelColores || !lienzo) return;

  if (escena === 4 && faseFinal === "escritorio") {
    const rectCanvas = lienzo.elt.getBoundingClientRect();

    const anchoPanel = r4roPanelColores.elt.offsetWidth;
    const altoPanel = r4roPanelColores.elt.offsetHeight;
    const margen = 60;

    r4roPanelColores.position(
      rectCanvas.right - anchoPanel - margen,
      rectCanvas.bottom - altoPanel - margen
    );

    r4roPanelColores.style("position", "fixed");
    r4roPanelColores.style("z-index", "10000");
    r4roPanelColores.style("pointer-events", "auto");
    r4roPanelColores.show();
  } else {
    r4roCrearCursorSliders();
    r4roPanelColores.hide();
  }
}

// Ajustar el tamaño visual del canvas
function ajustarPantalla() {
if (!lienzo) return;
  let proporcion = 400 / 384;

  let anchoDisponible = windowWidth;
  let altoDisponible = windowHeight;

  let escala = min(
    anchoDisponible / 400,
    altoDisponible / 384
  );

  lienzo.style("width", (400 * escala) + "px");
  lienzo.style("height", (384 * escala) + "px");

  lienzo.position(
    (anchoDisponible - 400 * escala) / 2,
    (altoDisponible - 384 * escala) / 2
  );
}

// Actualizar cuando cambie el tamaño de la ventana
function windowResized() {
  if (glitchEnPantallaCompleta) {
    resizeCanvas(windowWidth, windowHeight);

    lienzo.position(0, 0);
    lienzo.style("width", "100vw");
    lienzo.style("height", "100vh");

  } else {
    ajustarPantalla();
  }
}


function draw() {
  if (estado === "apagado") {
  if (glitchEnPantallaCompleta) {
    resizeCanvas(400, 384);
    glitchEnPantallaCompleta = false;
    ajustarPantalla();
  }

  image(computador, 0, 0, 400, 384);

  // Instrucción dentro de la pantalla del computador apagado
  // Instrucción centrada en la pantalla apagada
push();
textFont("monospace");
textSize(12);
textAlign(CENTER, CENTER);
noStroke();

// Gris claro tenue
fill(170);

text("[ CLICK PARA ENCENDER ]", 200, 174);
pop();

  dibujarCursorWindows();
  return;
}

  // Tiempo transcurrido desde que se prendió el computador
  let tiempo = millis() - tiempoEncendido;

  // transicion computador a pantalla compelta 
  if (tiempo >= 25500 && !glitchEnPantallaCompleta) {
if (sonidoGlitch) sonidoGlitch.play();
    resizeCanvas(windowWidth, windowHeight);

    lienzo.position(0, 0);
    lienzo.style("width", "100vw");
    lienzo.style("height", "100vh");

    glitchEnPantallaCompleta = true;
  }

  // computador prendido 
  if (tiempo < 25500) {

    image(computador, 0, 0, 400, 384);

    let ctx = drawingContext;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(pantallaX, pantallaY, pantallaW, pantallaH, 16);
    ctx.clip();

    // termianl verde 
    if (tiempo < 9500) {
      dibujarTerminal(tiempo);
      dibujarCRT(7);
    }

    // windows 98
    else if (tiempo < 12500) {
      dibujarWindows();
      dibujarCRT(3);
    }

    // diagnostico
    else if (tiempo < 19500) {
      dibujarDiagnostico(tiempo - 12500);
      dibujarCRT(5);
    }

    // barra azul 
    else {
      dibujarCargaAzul(tiempo - 19500);
      dibujarCRT(3);
    }

    ctx.restore();
  }

  //glitch pantalla completa
  else if (tiempo < 27900) {

    noCursor();
    dibujarGlitchExplosivo(tiempo - 25500);
  }

  // codigo bianrio y escritorio 
  else {

    if (faseFinal === "tipografia") {
      dibujarPantallaTematto();
    }

    else if (faseFinal === "transicion") {
      dibujarTransicionEscritorio();
    }

    else if (faseFinal === "escritorio") {
      dibujarEscritorio();

      // Detectar el final natural del audio SAMPS
      if (
        escena === 5 &&
        sampsReproduciendo &&
        sampsSonido &&
        !sampsSonido.isPlaying() &&
        !sampsFinalizado
      ) {
        sampsReproduciendo = false;
        sampsFinalizado = true;
        sampsTiempoGuardado = 0;
        completarMundo(5);
      }
    }

    else if (faseFinal === "colapso") {
      dibujarColapso(millis() - inicioColapso);
    }

pop();
    dibujarCursorWindows();
  }
  r4roActualizarControles();
}//ultimo del draw

//hora real reloj 
function obtenerHoraSistema() {
  let ahora = new Date();

  let horas = ahora.getHours();
  let minutos = String(ahora.getMinutes()).padStart(2, "0");

  let periodo = horas >= 12 ? "PM" : "AM";

  horas = horas % 12 || 12;

  return `${horas}:${minutos} ${periodo}`;
}

//fuera del draw

//terminal codigo verde
function dibujarTerminal(tiempo) {
  noStroke(); // elimina los bordes
  fill(2, 9, 4); // Color de fondo

  // se muestra el fondo de la terminal dentro del área de la pantalla del computador
  rect(pantallaX, pantallaY, pantallaW, pantallaH);

  textFont("monospace"); //font
  textSize(8.5); //tamaño
  textAlign(LEFT, BASELINE); //alineacion texto

  let textos = [
    "SYSTEM BIOS v4.08",
    "MEMORY TEST .......... OK",
    "CHECKING SYSTEM...",
    "",
    "C:\\> DIR /SYSTEM",
    "  AUDIO       SYS",
    "  TEMATTO     EXE",
    "",
    "LOADING AUDIO...",
    "READING MEMORY...",
    "CHECKING FILES... OK",
    "",
    "SCANNING FILES...",
    "UNKNOWN FILE DETECTED",
    "PRESS R TO RESTART",
    "",
    "C:\\>TEMATTO.EXE",
    "HOLA MUNDO_",
  ]; //tetxo que va aparecer en la terminal

  // muestra cada palabra de texto una por una, se ve pausado
  for (let i = 0; i < textos.length; i++) {
    // calcula el momento en el que debe comenzar a aparecer cada línea, comienza 360 milisegundos después de la anterior
    let inicio = i * 360;

    //  calcula cuantos caracteres deben ser visibles en el tiempo, cada carácter aparece cada 25 milisegundos
    let caracteres = floor((tiempo - inicio) / 25);

    // limita la cantidad de caracteres visibles para que no sea menor que 0 ni supere la longitud del texto
    caracteres = constrain(caracteres, 0, textos[i].length);

    // parte del texto que ya debe ser visible, desde el primer carácter hasta la cantidad indicada
    let visible = textos[i].substring(0, caracteres);
    let y = pantallaY + 16 + i * 11; // Calcula la posición vertical de cada línea
    // Cada nueva línea se desplaza 11 píxeles hacia abajo

    // Comprueba que haya caracteres visibles antes de dibujar el texto
    if (visible.length > 0) {
      // primera capa verde transparente para crear un efecto de brillo
      fill(40, 255, 100, 45);
      text(visible, pantallaX + 12, y + 1);
      //texto principal en un verde más claro y brillante
      fill(115, 235, 135);
      text(visible, pantallaX + 12, y);
    }
  }

  // parpadeo al finalizar la terminal verde
  //el cursor parpadee cada 400 milisegundos para simular una terminal de computador
  if (floor(tiempo / 400) % 2 === 0) {
    fill(115, 235, 135); // color verde brillante del cursor
    // muestra pequeño rectángulo al final de la última línea de texto
    rect(pantallaX + 12, pantallaY + 16 + (textos.length - 1) * 11 + 3, 5, 2);
  }
}

//windows 98
// funcion para mostrar la iamgen de windows dentro de la pantalla
function dibujarWindows() {
  let proporcion = pantallaW / pantallaH; // Calcula la proporción entre el ancho y el alto de la pantalla para mantener la misma porpocion de la pantalla
  let anchoRecorte = windows.height * proporcion; //ancho del recorte necesario para mantener la proporción de la imagen
  let inicioX = (windows.width - anchoRecorte) / 2; //desde qué posición horizontal debe comenzar el recorte para centrar la imagen

  image(
    windows, //imagen
    pantallaX, //posición horizontal donde aparece en la imagen
    pantallaY, //posición vertical donde aparece la imagen
    pantallaW, //ancho que tendrá la imagen
    pantallaH, //alto que tendrá la imagen
    inicioX, //punto horizontal desde donde comienza el recorte
    0, //punto vertical desde donde comienza el recorte
    anchoRecorte, //ancho de la sección que se va a recortar
    windows.height //alto de la sección que se va a recortar
  );
}

//diagnostico blanco
//funcion para hacerlo
function dibujarDiagnostico(tiempo) {
  noStroke(); //sin bordes
  fill(0); // color fondo

  //rectángulo negro que ocupa toda el área de la pantalla del computador donde se va a mostrar el diagnostico
  rect(pantallaX, pantallaY, pantallaW, pantallaH);

  textFont("monospace"); //font
  textSize(8.5); //tamaño
  textAlign(LEFT, BASELINE); //alineacion

  let textos = [
  "Unknown universe detected",
  "Entering TEMATTO...",
  "",
  "TEMATTO.EXE DETECTED",
  "Checking reality... FAILED",
  "Searching for logic... NOT FOUND",
  "",
  "WARNING: TOO MUCH WEIRDNESS",
  "",
  "SYSTEM READY (?)",
  "ARE YOU READY?"
]; //textos que va a mostrar el diagnostico

  //muestra todos los mensajes progresivamente
  for (let i = 0; i < textos.length; i++) {
    let inicio = i * 450; // calcula momento donde debe aprecer cada linea, cada 450 milisegundos aparece una linea despues de la anterior

    //cuántos caracteres deben aparecer según el tiempo transcurrido, aparecen cada 20 milisegundos
    let caracteres = floor((tiempo - inicio) / 20);
    //limita la cantidad de caracteres para que no sea menor que 0 ni supere la longitud del texto
    caracteres = constrain(caracteres, 0, textos[i].length);

    let visible = textos[i].substring(0, caracteres); //parte del texto que debe aparecer
    let y = pantallaY + 17 + i * 16; //posición vertical de cada línea, cada nueva línea se desplaza 16 píxeles hacia abajo

    fill(235); //color texto
    text(visible, pantallaX + 12, y); //muestra el texto en la posición calculada
  }

  //cursos parpadiante
  // Hace que el cursor parpadee cada 400 milisegundos
  if (floor(tiempo / 400) % 2 === 0) {
    fill(255); //color blanco

    // pequeño rectángulo al final de la última línea de diagnóstico
    rect(pantallaX + 12, pantallaY + 17 + 10 * 16 + 3, 5, 2);
  }
}

//pantalla azul
function dibujarCargaAzul(tiempo) {
  noStroke(); //sin bordes
  fill(0, 20, 125); //color fondo

  //rectángulo azul que ocupa toda el área de la pantalla del computador
  rect(pantallaX, pantallaY, pantallaW, pantallaH);

  textFont("monospace"); //font
  textSize(9); //tamaño
  textAlign(LEFT, BASELINE); //alineacion

  fill(255); //color texto

  //mensajes de la pantalla azul en diferentes posiciones
  text("TEMATTO SYSTEM", pantallaX + 18, pantallaY + 35);
  text("Loading universe...", pantallaX + 18, pantallaY + 65);
  text("Please don't panic_", pantallaX + 18, pantallaY + 85);

  //barra de carga
  noFill(); //sin color de relleno
  stroke(255); //color borde
  strokeWeight(1); //grosor borde

  //recatngulo de la barra
  rect(pantallaX + 18, pantallaY + 115, 250, 12);

  noStroke(); //sin borde para dibujar únicamente el relleno de la barra

  //progreso de la carga según el tiempo transcurrido,avanza durante 4.000 milisegundos y se detiene al 88%
  let progreso = constrain(tiempo / 4000, 0, 0.88);

  fill(255); //color relleno barra
  //relleno de la barra según el porcentaje de progreso
  rect(pantallaX + 20, pantallaY + 117, 246 * progreso, 8);

  // Cuando han pasado más de 3.500 milisegundos, aparece un mensaje de error
  if (tiempo > 3500) {
    fill(255); // color blanco para el mensaje

    text("REALITY NOT FOUND", pantallaX + 18, pantallaY + 155); //muestra un mensaje indicando que el sistema dejó de responder
  }
}

//glitch
function dibujarGlitchExplosivo(tiempo) {

  background(0);
  noStroke();

  // calcular la intensidad del glitch según el tiempo transcurrido
  let intensidad = constrain(tiempo / 2400, 0, 1);

  // definir la paleta de colores de la interferencia
  let paleta = [
    color(0, 220, 255),    // cian eléctrico
    color(255, 0, 110),    // fucsia
    color(145, 0, 255),    // violeta
    color(100, 255, 0),    // verde ácido
    color(255, 220, 0),    // amarillo
    color(240)             // blanco
  ];

  // generar franjas gruesas de colores y tamaños aleatorios
  let cantidadFranjas = floor(map(intensidad, 0, 1, 12, 38));

  for (let i = 0; i < cantidadFranjas; i++) {

    let y = random(height);
    let alto = random(4, 15 + intensidad * 35);
    let x = random(-width * 0.25, width * 0.25);
    let ancho = random(width * 0.2, width * 1.1);

    fill(random(paleta));
    rect(x, y, ancho, alto);
  }

  // superponer franjas cian y fucsia con desplazamientos opuestos
  for (let i = 0; i < 18; i++) {

    let y = random(height);
    let alto = random(3, 18);
    let desplazamiento = random(-100, 100) * intensidad;

    fill(0, 220, 255, 180);
    rect(desplazamiento, y, width * random(0.3, 1), alto);

    fill(255, 0, 110, 180);
    rect(-desplazamiento, y + random(-5, 5), width * random(0.2, 0.8), alto);
  }

  // crear cortes negros que interrumpen la imagen
  for (let i = 0; i < 12; i++) {

    let y = random(height);
    let alto = random(2, 16);
    let x = random(width * 0.6);

    fill(0);
    rect(x, y, random(width * 0.2, width), alto);
  }

  // añadir ruido analógico mediante líneas de colores
  for (let i = 0; i < 130; i++) {

    let x = random(width);
    let y = random(height);
    let largo = random(20, width * 0.25);

    stroke(random(paleta));
    strokeWeight(random(1, 3));
    line(x, y, x + largo, y);
  }

  noStroke();

  // aplicar líneas horizontales para simular una pantalla CRT
  stroke(0, 65);
  strokeWeight(1);

  for (let y = 0; y < height; y += 4) {
    line(0, y, width, y);
  }

  // generar parpadeos aleatorios de la señal
  if (random() < 0.06) {
    fill(0, 35);
    rect(0, random(height), width, random(8, 25));
  }

  // simular una pérdida momentánea de imagen
  if (random() < 0.025) {
    fill(0, 35);
    rect(0, 0, width, height);
  }

  noStroke();

  // fallos bruscos de señal
  if (random() < 0.08 + intensidad * 0.12) {
    background(random([
      color(0),
      color(0, 15, 35),
      color(0, 180, 220)
    ]));
  }

  // corte final 
  if (tiempo > 2200 && random() < 0.5) {
    background(0);
  }
  // apagon final de señal 

if (tiempo > 2000) {

  let apagado = map(
    tiempo,
    2000,
    2400,
    0,
    1
  );

  apagado = constrain(apagado, 0, 1);

  // Las franjas empiezan a desaparecer
  fill(0, 255 * apagado);
  rect(0, 0, width, height);

}
}


// pantalla transición glitch - escritorio

 // termianl con digo bianrio 
function dibujarPantallaTematto() {
  background(0, 5, 1);

  if (inicioTipografia === 0) {
    inicioTipografia = millis();
  }

  let tiempo = millis() - inicioTipografia;

  textFont("monospace");
  textAlign(LEFT, CENTER);
  textSize(12);
  noStroke();

  // altura y cantidad de filas para pantalla completa 
  let altoFila = 15;
  let cantidadFilas = ceil(height / altoFila) + 2;

  // codigo bianrio tematto 
  let secuencias = [
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
    "01010100 01000101 01001101 01000001 01010100 01010100 01001111",
  ];

  // terminal en toda la pantalla 
  for (let fila = 0; fila < cantidadFilas; fila++) {

    let direccion = fila % 2 === 0 ? 1 : -1;
    let velocidad = 0.018 + (fila % 4) * 0.004;

    let y = fila * altoFila + 7;

    let contenido = secuencias[fila % secuencias.length];
    let secuencia = contenido.repeat(8);

    let anchoFila = textWidth(secuencia);

    let desplazamiento =
      (tiempo * velocidad * direccion) % anchoFila;

    if (desplazamiento < 0) {
      desplazamiento += anchoFila;
    }

    let brillo = 185 + sin(tiempo * 0.0015 + fila * 0.4) * 35;

    fill(0, brillo, 55);

    text(secuencia, -desplazamiento, y);
        text(secuencia, anchoFila - desplazamiento, y);
  }

  // filtro crt 
  noStroke();

  for (let y = 0; y < height; y += 3) {
    fill(0, 0, 0, 28);
    rect(0, y, width, 1);
  }

    // mostrar el botón ENTER de forma intermitente después de 2200 ms
  if (tiempo > 2200 && floor(millis() / 550) % 2 === 0) {

    // calcular el tamaño del botón según el ancho disponible
    let anchoBoton = min(420, width - 40);
    let altoBoton = 34;

    // centrar el botón horizontalmente y ubicarlo cerca del borde inferior
    let xBoton = (width - anchoBoton) / 2;
    let yBoton = height - 65;
    
    // Fondo
    fill(0, 8, 2, 220);
    noStroke();
    rect(xBoton, yBoton, anchoBoton, altoBoton);

    // Contorno verde
    stroke(30, 180, 65, 160);
    strokeWeight(1);
    noFill();
    rect(xBoton, yBoton, anchoBoton, altoBoton);

    // Texto
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(12);
    fill(100, 255, 125);

    text(
      "PRESS ENTER TO ENTER THE UNIVERSE_",
      width / 2,
      yBoton + altoBoton / 2
    );
  }
}


//transicion al escritorio

function dibujarTransicionEscritorio() {

  let tiempo = millis() - tiempoTransicion;
  let duracion = 1400;

   // calcular el avance de la transición entre 0 y 1
  let progreso = constrain(tiempo / duracion, 0, 1);

  // dibujar el escritorio como fondo de la transición
  dibujarEscritorio();

  // aplicar franjas de interferencia sobre el escritorio
  if (progreso < 0.9) {

    let intensidad = map(progreso, 0, 0.9, 1, 0);

    for (let i = 0; i < 24; i++) {

      let y = random(height);
      let alto = random(2, 14) * intensidad + 1;
      let x = random(-width * 0.15, width * 0.15);
      let ancho = random(width * 0.25, width);

      fill(random([
        color(0, 220, 255, 180 * intensidad),
        color(255, 0, 110, 180 * intensidad),
        color(145, 0, 255, 180 * intensidad)
      ]));

      rect(x, y, ancho, alto);
    }

    // cortes horizontales 
    for (let i = 0; i < 7; i++) {

      let y = floor(random(height));
      let alto = max(1, floor(random(5, 22)));
      let desplazamiento = floor(random(-35, 35) * intensidad);

      copy(
        0,
        y,
        floor(width),
        alto,
        desplazamiento,
        y,
        floor(width),
        alto
      );
    }
  }

  // destello pequeño final 
  if (tiempo > 1150 && tiempo < 1250) {
    background(255, map(tiempo, 1150, 1250, 35, 0));
  }

  //termianr
  if (tiempo >= duracion) {
    faseFinal = "escritorio";
  }
}

//escritorio windows y navegar en el mundo

function dibujarEscritorio() {

  push();
  scale(width / 400, height / 384);

  switch (escena) {
    case 0:
      image(escritorio, 0, 0, 400, 384);

      // Carpeta 
      image(carpeta, 59, 130, 22, 26);

     // titulo carpeta 
image(tituloTematto, 49, 160, 38, 11);

      break;

    case 1:
      image(escritorio, 0, 0, 400, 384);
      image(ventana, 25, 60, 350, 270);
      break;

    case 2:
      dibujarVentanaCancion(ventanahap, "hap", [20, 100, 90]);
      break;

    case 3:
      dibujarVentanaCancion(ventanaaaaa, "aaaa", [100, 40, 130]);
      break;

    case 4:
      dibujarVentanaCancion(ventanar4ro, "r4rO", [150, 50, 30]);
      break;

    case 5:
      dibujarVentanaCancion(ventanasamps, "samps", [20, 70, 150]);
      break;

     case 6:
  // el escritorio de windows 98 como fondo
  image(escritorio, 0, 0, 400, 384);

  // mostrar la ventana de notepad sobre el escritorio
  dibujarNotepad();

  break;
  }// cierre del switch de escenas

  // reloj con hora real en escritorio 
  if (escena === 0 || escena === 1 || escena === 6) {

    let hora = obtenerHoraSistema();

    // Cubrir únicamente el área de la hora antigua
    noStroke();
    fill(190, 190, 190);
    rect(349.7, 365.3, 48.3, 15.3);

    // Dibujar la hora actual centrada
    textFont("Arial");
    textSize(8);
    textAlign(CENTER, CENTER);
    fill(0);
    text(hora, 373.85, 372.95);
  }

  // Ventana de información
  if (mostrarInfo) {
    dibujarVentanaInfo();
  }

  pop();
}


//efecto CRT pantalla windows inicio para generar el efecto de antiguo
function dibujarCRT(opacidad) {
  stroke(0, 0, 0, opacidad);
  strokeWeight(0.5);

  for (let y = pantallaY + 2; y < pantallaY + pantallaH; y += 4) {
    line(pantallaX, y, pantallaX + pantallaW, y);
  }

  noStroke();
}

// dibuja la ventana que contiene el universo de cada canción
function dibujarVentanaCancion(imagenVentana, nombre, color) {

  // dibuja el marco exterior de la ventana
  noStroke();
  fill(190, 190, 190);
  rect(0, 0, 400, 384);

  // añade bordes claros y oscuros para crear relieve
  stroke(255);
  strokeWeight(2);
  line(0, 20, 0, 0);
  line(0, 0, 400, 0);
  line(2, 22, 2, 380);
  line(2, 380, 398, 380);

  stroke(90);
  line(399, 20, 399, 383);
  line(5, 383, 399, 383);

  // dibuja la barra superior azul de la ventana
  noStroke();
  fill(0, 0, 145);
  rect(0, 0, 400, 20);

  // muestra el nombre del archivo en la barra superior
  fill(255);
  textFont("monospace");
  textStyle(BOLD);
  textSize(11);
  textAlign(LEFT, CENTER);
  text(nombre + ".zip", 5, 10);

  textStyle(NORMAL);

  // dibuja el botón de ayuda
  fill(205);
  stroke(80);
  strokeWeight(1);
  rect(380, 1, 8, 14);

  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(10);
  text("?", 384, 8);

  // dibuja el botón para cerrar la ventana
  fill(205);
  stroke(80);
  rect(390, 1, 8, 14);

  noStroke();
  fill(0);
  textSize(11);
  text("X", 394, 8);

  // dibuja el área interior de la ventana
  noStroke();
  fill(235);
  rect(5, 21, 390, 359);

  // añade bordes en relieve al área interior
  stroke(255);
  strokeWeight(2);
  line(7, 23, 393, 23);
  line(7, 23, 7, 376);

  stroke(100);
  line(393, 23, 393, 376);
  line(7, 376, 393, 376);

  // dibuja el contenido interior de la ventana
  drawingContext.save();

  drawingContext.beginPath();
  drawingContext.rect(10, 31, 380, 338);
  drawingContext.clip();

  // Dibujar universo AAAA únicamente en su ventana
  if (escena === 3) {
    push();
    translate(10, 31);
    dibujarAAAA();
    pop();
  }

  if (escena === 2) {
    push();
    translate(10, 31);
    hapDibujarEscena();
    hapDibujarBoton();
    pop();
  }
 if (escena === 4) {
  push();
  translate(10, 31);
  r4roDibujarEscena();
  r4roDibujarBoton();
  pop();
}
  
  if (escena === 5) {
    push();
    translate(10, 31);
    dibujarSAMPS();
    sampsDibujarBoton();
    pop();
  }

  drawingContext.restore();
}

//cunado la musica se acaba te saca 
function completarMundo(mundo) {

  if (mundo === 5) sampsCerrarCamara();

  // Evitar registrar dos veces el mismo universo
  if (!mundosCompletados.includes(mundo)) {
    mundosCompletados.push(mundo);
  }

  // Regresar a la carpeta My Universe
  escena = 1;
  mostrarInfo = false;

  console.log("Mundos completados:", mundosCompletados);

  // Comprobar si ya terminaron los cuatro universos
  if (mundosCompletados.length === 4) {

    // Iniciar el colapso final
    faseFinal = "colapso";
    inicioColapso = millis();

    // Preparar los efectos del colapso
    fragmentosIniciados = false;
    fragmentosColapso = [];

    console.log("TODOS LOS UNIVERSOS COMPLETADOS");
    console.log("INICIANDO COLAPSO...");
  }
}


//ventan ainformacion de cada carpeta 
function dibujarVentanaInfo() {

  // sombra
  noStroke();
  fill(60);
  rect(43, 73, 320, 245);

  // cuadrado gris
  fill(190);
  stroke(255);
  strokeWeight(2);
  rect(38, 68, 320, 245);

  // bordes con relieve
  stroke(255);
  line(39, 69, 357, 69);
  line(39, 69, 39, 312);

  stroke(90);
  line(357, 69, 357, 312);
  line(39, 312, 357, 312);

  // barra azul
  noStroke();
  fill(0, 0, 145);
  rect(43, 73, 310, 28);

  // titulo
  fill(255);
  textFont("monospace");
  textStyle(BOLD);
  textSize(10);
  textAlign(LEFT, CENTER);
  text("INFORMACIÓN DEL MUNDO", 51, 87);

  textStyle(NORMAL);

  // boton X
  fill(205);
  stroke(50);
  strokeWeight(1);
  rect(333, 75, 17, 22);

  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(15);
  text("X", 341.5, 86);

  // recuadro donde va ir informacion
  fill(245);
  stroke(100);
  strokeWeight(1);
  rect(55, 115, 285, 135);

  // configuracion de texto
  noStroke();
  textFont("Tahoma");
  textAlign(LEFT, TOP);

  // titulo del mundo
  fill("#523a83");
  textStyle(BOLD);
  textSize(9);

  // descripcion
  fill(35);
  textStyle(NORMAL);
  textSize(7.5);
  textLeading(9);

  //universo aaaa
  if (escena === 3) {

    fill("#523a83");
    textStyle(BOLD);
    textSize(11);

    text("aaaa", 65, 124);

    fill(35);
    textStyle(NORMAL);
    textSize(9);
    textLeading(13);

    text(
      "Un espacio donde el sonido se transforma en materia. Las frecuencias dan vida a formas, colores y destellos que cambian constantemente. Explora el universo con tus manos: acerca tu dedo, desplaza la materia y descubre cómo responde el espacio a tus movimientos.",
      65, 145, 265, 95
    );
  }

  //universo hap
  else if (escena === 2) {

    fill("#D94335");
    textStyle(BOLD);
    textSize(13);

    text("hap", 65, 124);

    fill(35);
    textStyle(NORMAL);
    textSize(10);
    textLeading(12);

    text(
      "Un universo de formas orgánicas que nacen y se transforman a través del sonido. La geometría, el color y la luz evolucionan al ritmo de la música, creando una figura en constante movimiento.",
      65, 145, 265, 95
    );
  }

  //universo samps
  else if (escena === 5) {

    fill("#318DAD");
    textStyle(BOLD);
    textSize(13);

    text("samps", 65, 124);

    fill(35);
    textStyle(NORMAL);
    textSize(10);
    textLeading(12);

    text(
      "Un universo visual donde las imágenes cobran vida a través del sonido. Los ritmos aceleran las formas, los graves generan desplazamientos y los agudos irrumpen con destellos de luz. Mueve tu rostro, déjate llevar por el sonido.",
      65, 145, 265, 95
    );
  }

  //universo raro
  else if (escena === 4) {

    fill("#A34B91");
    textStyle(BOLD);
    textSize(11);

    text("r4r0", 65, 124);

    fill(35);
    textStyle(NORMAL);
    textSize(9);
    textLeading(13);

    text(
      "Un universo visual de partículas y colores que se transforma a través de la música. Explora una consola interactiva donde puedes activar y combinar colores, controlar su intensidad y experimentar con diferentes composiciones. Enciende los colores, intervén la imagen y crea tu propio glitch.",
      65, 145, 265, 95
    );
  }

  textStyle(NORMAL);

  // boton OK
  fill(210);
  stroke(30);
  strokeWeight(1);
  rect(160, 270, 75, 27);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(11);
  text("OK", 197.5, 283.5);
}


// genera el efecto de glitch durante el colapso del universo
function dibujarGlitchColapso(t, mostrarPalabra) {

  background(0);
  noStroke();

  // calcula la intensidad del glitch según el tiempo transcurrido
  let intensidad = constrain(t / 900, 0, 1);

  // define la paleta de colores del efecto
  let paleta = [
    color(0, 220, 255),
    color(255, 0, 110),
    color(145, 0, 255),
    color(100, 255, 0),
    color(255, 220, 0),
    color(255)
  ];

  // determina la cantidad de franjas según la presencia de la palabra
  let cantidadFranjas = mostrarPalabra ? 45 : 32;

  // genera franjas horizontales de colores y tamaños aleatorios
  for (let i = 0; i < cantidadFranjas; i++) {

    let y = random(384);
    let alto = random(2, 5 + intensidad * 20);
    let x = random(-80, 80);
    let ancho = random(80, 430);

    fill(random(paleta));
    rect(x, y, ancho, alto);
  }

  // genera cortes de señal con desplazamientos de color
  for (let i = 0; i < 18; i++) {

    let y = random(384);
    let alto = random(2, 12);
    let desplazamiento = random(-70, 70);

    fill(0, 220, 255, 150);
    rect(desplazamiento, y, 400, alto);

    fill(255, 0, 110, 150);
    rect(-desplazamiento, y + 3, 400, alto);
  }

  // añade líneas de ruido digital en diferentes colores
  for (let i = 0; i < 100; i++) {

    let x = random(400);
    let y = random(384);
    let largo = random(8, 65);

    stroke(random(paleta));
    strokeWeight(random(1, 2));
    line(x, y, x + largo, y);
  }

  noStroke();

  // muestra la palabra temattó cuando está activada
  if (mostrarPalabra) {

    // aumenta la separación de los colores según la intensidad del glitch
    let separacion = map(intensidad, 0, 1, 2, 24);

    textFont("Tahoma");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(42);

    // separa los canales de color para crear un efecto de distorsión rgb
    fill(0, 220, 255);
    text("TEMATTÓ", 200 - separacion, 192);

    fill(255, 0, 110);
    text("TEMATTÓ", 200 + separacion, 192);

    fill(255);
    text("TEMATTÓ", 200, 192);

    // desplaza fragmentos horizontales de la palabra
    for (let i = 0; i < 12; i++) {

      let y = floor(random(155, 225));
      let alto = max(1, floor(random(2, 8)));
      let desplazamiento = floor(random(-65, 65));

      copy(
        0, y,
        400, alto,
        desplazamiento, y,
        400, alto
      );
    }

    // muestra un mensaje de error debajo de la palabra
    fill(255);
    textSize(10);
    text("SYSTEM FAILURE", 200, 245);
  }

  // añade líneas horizontales para simular la textura de una pantalla crt
  stroke(0, 65);
  strokeWeight(1);

  for (let y = 0; y < 384; y += 4) {
    line(0, y, 400, y);
  }

  noStroke();
}


//mostrar colapso 
function dibujarColapso(t) {
  push();
  if (t >= 6750 && !cierreYaInicio) {
  if (sonidoCierre) sonidoCierre.play();
  cierreYaInicio = true;
}
  scale(width / 400, height / 384);

  // inicia el colapso con un efecto de glitch explosivo
 if (t < 900) {
  if (t < 50 && !glitchFinalYaInicio) {
    if (sonidoGlitch) sonidoGlitch.play();
    glitchFinalYaInicio = true;
  }
    // reproduce el mismo efecto de glitch de la secuencia inicial
    dibujarGlitchExplosivo(t);
  }

  // comienza la aparición progresiva de ventanas de error
  else if (t < 5700) {

    // mantiene el glitch activo detrás de las ventanas
    dibujarGlitchColapso(900, false);

    // define las posiciones y dimensiones de las ventanas
    let ventanas = [
      { x: -5, y: 5, w: 180, h: 88 },
      { x: 100, y: 12, w: 170, h: 82 },
      { x: 235, y: 18, w: 175, h: 88 },
      { x: 25, y: 65, w: 165, h: 82 },
      { x: 180, y: 75, w: 190, h: 90 },
      { x: -15, y: 135, w: 180, h: 88 },
      { x: 115, y: 145, w: 170, h: 82 },
      { x: 260, y: 145, w: 175, h: 88 },
      { x: 25, y: 210, w: 190, h: 90 },
      { x: 175, y: 215, w: 165, h: 82 },
      { x: 275, y: 225, w: 170, h: 85 },
      { x: -10, y: 285, w: 180, h: 88 },
      { x: 110, y: 290, w: 175, h: 85 },
      { x: 245, y: 295, w: 185, h: 88 },
      { x: 55, y: 35, w: 155, h: 78 },
      { x: 205, y: 105, w: 180, h: 88 },
      { x: 70, y: 170, w: 170, h: 82 },
      { x: 190, y: 255, w: 185, h: 88 },
      { x: 0, y: 95, w: 165, h: 82 },
      { x: 145, y: 25, w: 180, h: 88 },
      { x: 225, y: 185, w: 170, h: 82 },
      { x: 35, y: 255, w: 180, h: 88 },
      { x: 155, y: 320, w: 175, h: 82 },
      { x: 280, y: 75, w: 165, h: 82 },
      { x: 85, y: 115, w: 185, h: 88 },
      { x: 15, y: 325, w: 170, h: 82 },
      { x: 210, y: 315, w: 180, h: 88 },
      { x: 115, y: 200, w: 165, h: 82 },
      { x: 300, y: 265, w: 175, h: 85 },
      { x: 65, y: 5, w: 185, h: 88 },
    ];

    // contiene los mensajes que aparecen en las ventanas de error
    let mensajes = [
      "SYSTEM ERROR",
      "TEMATTO.EXE",
      "NOT RESPONDING",
      "UNKNOWN WORLD",
      "SYSTEM OVERLOAD",
      "FILE CORRUPTED",
      "MEMORY FAILURE",
      "ERROR 404",
      "FATAL ERROR",
      "DATA LOST",
      "TOO MANY WORLDS",
      "PROGRAM CRASH",
      "WARNING",
      "REBOOT FAILED",
      "SYSTEM BLOCKED",
      "VIRUS DETECTED",
      "WORLD COLLAPSE",
      "NO MEMORY LEFT",
      "AUDIO FAILURE",
      "UNKNOWN SIGNAL",
      "FILE NOT FOUND",
      "MEMORY FULL",
      "TEMATTO ERROR",
      "SYSTEM FROZEN",
      "DATA OVERLOAD",
      "FATAL EXCEPTION",
      "UNIVERSE LOST",
      "ACCESS DENIED",
      "CRITICAL ERROR",
      "GOODBYE SYSTEM",
    ];

    // aumenta la cantidad de ventanas cada 150 milisegundos
    let cantidad = min(30, floor((t - 900) / 150) + 1);
    cantidad = max(0, cantidad);

    // recorre las ventanas que deben aparecer en pantalla
    for (let i = 0; i < cantidad; i++) {

      // genera un desplazamiento horizontal suave para cada ventana
      let movimientoX = sin(t * 0.0018 + i * 1.5) * 0.8;

      // genera un desplazamiento vertical suave para cada ventana
      let movimientoY = cos(t * 0.0015 + i * 1.8) * 0.4;

      // dibuja cada ventana con su posición, tamaño y mensaje correspondiente
      dibujarVentanaError(
        ventanas[i].x + movimientoX,
        ventanas[i].y + movimientoY,
        ventanas[i].w,
        ventanas[i].h,
        mensajes[i]
      );
    }
  }

  // congela la composición y oscurece la pantalla
  else if (t < 6500) {
    background(5);
    
    let ventanas = [
      { x: -5, y: 5, w: 180, h: 88 },
      { x: 100, y: 12, w: 170, h: 82 },
      { x: 235, y: 18, w: 175, h: 88 },
      { x: 25, y: 65, w: 165, h: 82 },
      { x: 180, y: 75, w: 190, h: 90 },
      { x: -15, y: 135, w: 180, h: 88 },
      { x: 115, y: 145, w: 170, h: 82 },
      { x: 260, y: 145, w: 175, h: 88 },
      { x: 25, y: 210, w: 190, h: 90 },
      { x: 175, y: 215, w: 165, h: 82 },
      { x: 275, y: 225, w: 170, h: 85 },
      { x: -10, y: 285, w: 180, h: 88 },
      { x: 110, y: 290, w: 175, h: 85 },
      { x: 245, y: 295, w: 185, h: 88 },
      { x: 55, y: 35, w: 155, h: 78 },
      { x: 205, y: 105, w: 180, h: 88 },
      { x: 70, y: 170, w: 170, h: 82 },
      { x: 190, y: 255, w: 185, h: 88 },
      { x: 0, y: 95, w: 165, h: 82 },
      { x: 145, y: 25, w: 180, h: 88 },
      { x: 225, y: 185, w: 170, h: 82 },
      { x: 35, y: 255, w: 180, h: 88 },
      { x: 155, y: 320, w: 175, h: 82 },
      { x: 280, y: 75, w: 165, h: 82 },
      { x: 85, y: 115, w: 185, h: 88 },
      { x: 15, y: 325, w: 170, h: 82 },
      { x: 210, y: 315, w: 180, h: 88 },
      { x: 115, y: 200, w: 165, h: 82 },
      { x: 300, y: 265, w: 175, h: 85 },
      { x: 65, y: 5, w: 185, h: 88 },
    ];

    let mensajes = [
      "SYSTEM ERROR",
      "TEMATTO.EXE",
      "NOT RESPONDING",
      "UNKNOWN WORLD",
      "SYSTEM OVERLOAD",
      "FILE CORRUPTED",
      "MEMORY FAILURE",
      "ERROR 404",
      "FATAL ERROR",
      "DATA LOST",
      "TOO MANY WORLDS",
      "PROGRAM CRASH",
      "WARNING",
      "REBOOT FAILED",
      "SYSTEM BLOCKED",
      "VIRUS DETECTED",
      "WORLD COLLAPSE",
      "NO MEMORY LEFT",
      "AUDIO FAILURE",
      "UNKNOWN SIGNAL",
      "FILE NOT FOUND",
      "MEMORY FULL",
      "TEMATTO ERROR",
      "SYSTEM FROZEN",
      "DATA OVERLOAD",
      "FATAL EXCEPTION",
      "UNIVERSE LOST",
      "ACCESS DENIED",
      "CRITICAL ERROR",
      "GOODBYE SYSTEM",
    ];

    // Mantener las 30 ventanas visibles
    for (let i = 0; i < 30; i++) {
      dibujarVentanaError(
        ventanas[i].x,
        ventanas[i].y,
        ventanas[i].w,
        ventanas[i].h,
        mensajes[i]
      );
    }
  }

 // muestra un destello blanco antes de la secuencia final
else if (t < 6750) {
  background(255);
}

// vuelve a mostrar el computador con el mensaje de despedida
else if (t < 11250) {

  // reinicia las transformaciones del canvas
  resetMatrix();

  // establece el fondo negro
  background(255);

  // calcula la escala del computador según el tamaño del canvas
  let escala = min(width / 400, height / 384);

  let ancho = 400 * escala;
  let alto = 384 * escala;

  // calcula la posición para centrar el computador
  let x = (width - ancho) / 2;
  let y = (height - alto) / 2;

  // dibuja el computador centrado
  image(computador, x, y, ancho, alto);

  // calcula la posición y dimensiones de la pantalla del computador
  let px = x + pantallaX * escala;
  let py = y + pantallaY * escala;
  let pw = pantallaW * escala;
  let ph = pantallaH * escala;

  // cubre la pantalla con un fondo negro
  noStroke();
  fill(0);
  rect(px, py, pw, ph);

  // primer momento: pantalla negra con parpadeos ocasionales
  if (t < 8250) {

    // genera destellos blancos aleatorios
    if (random() < 0.08) {
      fill(255);
      rect(px, py, pw, ph);
    }
  }

  // segundo momento: muestra el mensaje de despedida
  else {

    push();

    // configura el estilo y la alineación del texto
    textFont("monospace");
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    noStroke();

    // establece el color naranja del texto
    fill(255, 145, 25);

    // dibuja el mensaje principal
    textSize(16 * escala);

    text(
      "IT'S NOW SAFE TO EXIT",
      px + pw / 2,
      py + ph / 2 - 20 * escala
    );

    text(
      "THE UNIVERSE.",
      px + pw / 2,
      py + ph / 2 + 3 * escala
    );

    // dibuja el mensaje secundario
    textSize(10 * escala);

    text(
      "SYSTEM SHUTDOWN...",
      px + pw / 2,
      py + ph / 2 + 43 * escala
    );

    // muestra un cursor intermitente al final del mensaje
    if (floor(millis() / 450) % 2 === 0) {

      textAlign(LEFT, CENTER);
      textSize(12 * escala);

      text(
        "_",
        px + pw / 2 + 79 * escala,
        py + ph / 2 + 43 * escala
      );
    }

    pop();
  }
}

// cambia el estado del computador a apagado al finalizar la secuencia
else {
  estado = "apagado";
}

pop();
}

//ventanas de error
function dibujarVentanaError(x, y, w, h, mensaje) {
  push();

  // Sombra
  noStroke();
  fill(0);
  rect(x + 5, y + 5, w, h);

  // Cuerpo gris
  fill(190, 190, 190);
  stroke(40);
  strokeWeight(2);
  rect(x, y, w, h);

  // Barra azul
  fill(0, 0, 150);
  noStroke();
  rect(x + 2, y + 2, w - 4, 18);

  // Título
  fill(255);
  textFont("monospace");
  textAlign(LEFT, CENTER);
  textSize(9);
  text("SYSTEM WARNING", x + 6, y + 11);

  // Triángulo amarillo
  fill(255, 215, 0);
  stroke(20);
  strokeWeight(1.5);
  triangle(x + 13, y + 29, x + 27, y + 55, x + 2, y + 55);

  // Signo de admiración
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(15);
  text("!", x + 14, y + 45);

  // Mensaje
  fill(0);
  textAlign(LEFT, CENTER);
  textSize(8);
  text(mensaje, x + 34, y + 40);

  // Botón
  fill(210);
  stroke(50);
  rect(x + 75, y + 57, 60, 16);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(8);
  text("IGNORE", x + 105, y + 65);

  pop();
}
//interacciones teclado y mouse


function mousePressed(event) {
  // No interceptar los clics sobre los sliders
  if (
    r4roPanelColores &&
    r4roPanelColores.elt.contains(event.target)
  ) {
    return true;
  }

  // Cualquier otro clic enciende el computador si está apagado
  if (estado === "apagado") {
    userStartAudio();
if (sonidoInicio) sonidoInicio.play();
    estado = "encendido";
    tiempoEncendido = millis();
    faseFinal = "tipografia";
    inicioTipografia = 0;
    escena = 0;
    mostrarInfo = false;
    mundosCompletados = [];
    return false;
  }

  // Convertir el clic a las coordenadas internas del lienzo
  const rectLienzo = lienzo.elt.getBoundingClientRect();

  const mx =
    (event.clientX - rectLienzo.left) *
    (400 / rectLienzo.width);

  const my =
    (event.clientY - rectLienzo.top) *
    (384 / rectLienzo.height);

  console.log("CLIC:", mx.toFixed(1), my.toFixed(1));
  console.log(
    "ESTADO:", estado,
    "| FASE:", faseFinal,
    "| ESCENA:", escena,
    "| CLIC:", mx, my
  );

  // Interacciones del escritorio
  if (estado === "encendido" && faseFinal === "escritorio") {

    // Escritorio inicial
    if (escena === 0) {
      // Abrir My Universe
      if (mx > 59 && mx < 81 && my > 125 && my < 156) {
        escena = 1;
        return false;
      }

      // Abrir Notepad
      if (mx >= 14 && mx <= 35 && my >= 55 && my <= 90) {
        notepadScroll = 0;
        escena = 6;
        return false;
      }
    }

    // Ventana My Universe
    else if (escena === 1) {
      // Cerrar la ventana
      if (mx >= 350 && mx <= 375 && my >= 62 && my <= 88) {
        escena = 0;
        return false;
      }

      // Abrir HAP
      if (mx > 62 && mx < 105 && my > 178 && my < 220) {
        escena = 2;
        return false;
      }

      // Abrir AAAA
      if (mx > 137 && mx < 179 && my > 178 && my < 220) {
        escena = 3;
        aaaaCrearCuadricula();
        iniciarAAAA();

        aaaaFinalizado = false;
        aaaaReproduciendo = false;
        aaaaTiempoGuardado = 0;

        return false;
      }

      // Abrir RARO
      if (mx > 212 && mx < 254 && my > 178 && my < 220) {
        escena = 4;
        return false;
      }

      // Abrir SAMPS
      if (mx > 287 && mx < 329 && my > 178 && my < 220) {
        escena = 5;

        sampsIndiceFrame = 0;
        sampsTiempoAcumulado = 0;
        sampsTiempoGuardado = 0;
        sampsFinalizado = false;

        sampsCentroXInicial = null;
        sampsCentroYInicial = null;
        sampsFaces = [];

        sampsIniciarCamara();
        return false;
      }
    }

    // Ventana Notepad
    else if (escena === 6) {
      // Cerrar Notepad
      if (mx >= 369 && mx <= 380 && my >= 37 && my <= 55) {
        escena = 0;
      }

      return false;
    }

    // Interacciones dentro de los mundos
    if (escena >= 2 && escena <= 5) {
      // Play / pausa de RARO
      if (
        escena === 4 &&
        mx >= 20 && mx <= 85 &&
        my >= 41 && my <= 63
      ) {
        r4roControlarAudio();
        return false;
      }

      // Play / pausa de HAP
      if (
        escena === 2 &&
        mx >= 20 && mx <= 85 &&
        my >= 41 && my <= 63
      ) {
        hapControlarAudio();
        return false;
      }

      // Play / pausa de AAAA
      if (
        escena === 3 &&
        mx >= 20 && mx <= 110 &&
        my >= 41 && my <= 65
      ) {
        aaaaControlarAudio();
        return false;
      }

      // Play / pausa de SAMPS
      if (
        escena === 5 &&
        mx >= 20 && mx <= 85 &&
        my >= 41 && my <= 63
      ) {
        sampsControlarAudio();
        return false;
      }

      // Si la ventana de información está abierta
      if (mostrarInfo) {
        // Cerrar con OK
        if (mx >= 160 && mx <= 235 && my >= 270 && my <= 297) {
          mostrarInfo = false;
          return false;
        }

        // Cerrar con X
        if (mx >= 333 && mx <= 350 && my >= 75 && my <= 97) {
          mostrarInfo = false;
          return false;
        }

        return false;
      }

      // Abrir la ventana de información
      if (mx >= 379 && mx <= 389 && my >= 0 && my <= 22) {
        mostrarInfo = true;
        return false;
      }

      // Cerrar el mundo y volver a My Universe
      if (mx >= 388 && mx <= 400 && my >= 0 && my <= 22) {
        if (escena === 2) hapDetenerAudio();
        if (escena === 3) aaaaDetenerAudio();
        if (escena === 4) r4roDetenerAudio();

        if (escena === 5) {
          sampsDetenerAudio();
          sampsCerrarCamara();

          sampsTiempoGuardado = 0;
          sampsIndiceFrame = 0;
          sampsTiempoAcumulado = 0;
        }

        escena = 1;
        mostrarInfo = false;

        console.log("MUNDO CERRADO");
        return false;
      }
    }
  }

  return false;
}


//enter para pasar al escritorio
function keyPressed() {
    if (key === "r" || key === "R") {
    reiniciarExperiencia();
    return false;
  }
//pruebas para pantalla grande y pasar universos 
  // prueba universos completos 
  if (key === "1") completarMundo(2);
  if (key === "2") completarMundo(3);
  if (key === "3") completarMundo(4);
  if (key === "4") completarMundo(5);

  // pantalla compelta F
  if (key === "f" || key === "F") {

    let activar = !fullscreen();

    fullscreen(activar);

    return false;
  }

  if (keyCode === ENTER || key === "Enter") {

    // Pasar de la tipografía al escritorio
    if (estado === "encendido" && faseFinal === "tipografia") {
      faseFinal = "transicion";
      tiempoTransicion = millis();
    }
  }

  return false;
}
function reiniciarExperiencia() {
  cierreYaInicio = false;
  glitchFinalYaInicio = false;
  // Detener los audios si ya están cargados
  if (aaaaSonido && aaaaSonido.isPlaying()) aaaaSonido.stop();
  if (hapSonido && hapSonido.isPlaying()) hapSonido.stop();
  if (r4roSonido && r4roSonido.isPlaying()) r4roSonido.stop();
  if (sampsSonido && sampsSonido.isPlaying()) sampsSonido.stop();

  // Cerrar cámaras si estaban activas
  if (sampsVideo) sampsCerrarCamara();

  if (aaaaVideo && aaaaVideo.elt && aaaaVideo.elt.srcObject) {
    aaaaVideo.elt.srcObject.getTracks().forEach(pista => pista.stop());
    aaaaVideo.remove();
    aaaaVideo = null;
  }

  // Volver al estado inicial
  estado = "apagado";
  tiempoEncendido = 0;
  tiempoTransicion = 0;
  faseFinal = "tipografia";
  inicioTipografia = 0;
  escena = 0;
  mostrarInfo = false;
  mundosCompletados = [];

  // Reiniciar estados de audio y mundos
  aaaaReproduciendo = false;
  aaaaTiempoGuardado = 0;
  aaaaFinalizado = false;

  hapReproduciendo = false;
  hapTiempoGuardado = 0;
  hapFinalizado = false;

  r4roReproduciendo = false;
  r4roTiempoGuardado = 0;
  r4roFinalizado = false;

  sampsReproduciendo = false;
  sampsTiempoGuardado = 0;
  sampsIndiceFrame = 0;
  sampsTiempoAcumulado = 0;
  sampsFinalizado = false;

  // Reiniciar el final de la experiencia
  inicioColapso = 0;
  fragmentosColapso = [];
  fragmentosIniciados = false;
  notepadScroll = 0;

  // Salir de pantalla completa y recuperar el lienzo original
  if (fullscreen()) fullscreen(false);

  glitchEnPantallaCompleta = false;

  if (lienzo) {
    resizeCanvas(400, 384);
    ajustarPantalla();
  }

  console.log("EXPERIENCIA REINICIADA");
}

// cursor windows 98
function dibujarCursorWindows() {
  noCursor();

  // mouseX y mouseY ya están expresados en las coordenadas internas actuales del canvas. No hay que volver a escalarlos.
  push();
  translate(mouseX, mouseY);

  noStroke();

  // Sombra negra
  fill(0);
  beginShape();
  vertex(0, 0);
  vertex(0, 23);
  vertex(6, 17);
  vertex(11, 28);
  vertex(15, 26);
  vertex(10, 15);
  vertex(19, 15);
  endShape(CLOSE);

  // Flecha blanca
  fill(255);
  stroke(0);
  strokeWeight(0.8);

  beginShape();
  vertex(0, 0);
  vertex(0, 20);
  vertex(5, 15);
  vertex(10, 25);
  vertex(12, 24);
  vertex(8, 13);
  vertex(16, 13);
  endShape(CLOSE);

  pop();
}



//universo aaaa
async function iniciarAAAA() {

  if (aaaaCamaraInicializando || aaaaCamaraLista) return;

  aaaaCamaraInicializando = true;

  try {

    // Activar cámara
    aaaaVideo = createCapture(VIDEO);
    aaaaVideo.size(640, 480);
    aaaaVideo.hide();

    // Cargar HandPose
    aaaaHandPose = await ml5.handPose({
      flipped: true
    });

    // Detectar manos
    aaaaHandPose.detectStart(aaaaVideo, (resultados) => {
      aaaaManos = resultados;
    });

    aaaaCamaraLista = true;

    console.log("Universo AAAA listo");

  } catch (error) {

    console.error("Error al iniciar AAAA:", error);

  } finally {

    aaaaCamaraInicializando = false;
  }
}


// crea la cuadrícula de cuadrados del universo aaaa
function aaaaCrearCuadricula() {

  // reinicia el arreglo de cuadrados
  aaaaCuadrados = [];

  // define las dimensiones del área de dibujo
  const anchoAAAA = 380;
  const altoAAAA = 338;

  // calcula la cantidad de columnas y filas según el tamaño de cada cuadrado
  const columnas = ceil(anchoAAAA / aaaaTamano);
  const filas = ceil(altoAAAA / aaaaTamano);

  // recorre las filas y columnas para crear cada cuadrado
  for (let fila = 0; fila < filas; fila++) {
    for (let columna = 0; columna < columnas; columna++) {

      // guarda las propiedades iniciales de cada cuadrado
      aaaaCuadrados.push({

        // posición actual del cuadrado
        x: columna * aaaaTamano,
        y: fila * aaaaTamano,

        // conserva su posición de origen
        origenX: columna * aaaaTamano,
        origenY: fila * aaaaTamano,

        // asigna un color aleatorio de la paleta
        color: random(aaaaColores),

        // determina aleatoriamente si el cuadrado comienza visible
        visible: random() < 0.35,

        // inicializa la intensidad del destello
        destello: 0
      });
    }
  }
}

//dibujar universo aaaaa
function dibujarAAAA() {

  // Crear la cuadrícula la primera vez
  if (aaaaCuadrados.length === 0) {
    aaaaCrearCuadricula();
  }

  background(0);
  noStroke();

 
//analisis de audio aaaa
  if (aaaaReproduciendo && aaaaSonido.isPlaying()) {

    // Amplitud general
    aaaaNivel = aaaaAmplitud.getLevel();

    // Analizar frecuencias
    let espectro = aaaaFFT.analyze();

    // graves
    let sumaGraves = 0;

    for (let i = 1; i <= 10; i++) {
      sumaGraves += espectro[i];
    }

    aaaaGraves = sumaGraves / 10;

    // medios
    let sumaMedios = 0;

    for (let i = 11; i <= 70; i++) {
      sumaMedios += espectro[i];
    }

    aaaaMedios = sumaMedios / 60;

    // agudos
    let sumaAgudos = 0;

    for (let i = 91; i <= 300; i++) {
      sumaAgudos += espectro[i];
    }

    aaaaAgudos = sumaAgudos / 210;

    // Suavizar frecuencias
    aaaaGravesSuaves = lerp(aaaaGravesSuaves, aaaaGraves, 0.12);
    aaaaMediosSuaves = lerp(aaaaMediosSuaves, aaaaMedios, 0.12);
    aaaaAgudosSuaves = lerp(aaaaAgudosSuaves, aaaaAgudos, 0.12);

    aaaaNivelSuave = lerp(aaaaNivelSuave, aaaaNivel, 0.12);

    // Los graves controlan la cantidad de cuadrados
    let intensidad = map(
      constrain(aaaaGravesSuaves, 0.002, 0.007),
      0.002,
      0.007,
      15,
      75
    );

    // Los medios controlan el cambio de color
    let colorMusical = aaaaObtenerColorMedios();

    for (let i = 0; i < 90; i++) {

      let elegido = random(aaaaCuadrados);

      if (elegido.visible) {
        elegido.color = colorMusical;
      }
    }

    // Los agudos controlan los destellos
    let cantidadDestellos = map(
      constrain(aaaaAgudosSuaves, 0.00025, 0.00045),
      0.00025,
      0.00045,
      0,
      10
    );

    for (let i = 0; i < cantidadDestellos; i++) {

      let elegido = random(aaaaCuadrados);

      elegido.visible = true;
      elegido.destello = 2;
    }

    // Cambios de la cuadrícula
    for (let i = 0; i < intensidad; i++) {

      let elegido = random(aaaaCuadrados);

      elegido.visible = !elegido.visible;
      elegido.color = random(aaaaColores);
    }
  }

  //interacion con el dedo 
  let radio = 80;
  let fuerza = 35;

  for (const cuadrado of aaaaCuadrados) {

    let objetivoX = cuadrado.origenX;
    let objetivoY = cuadrado.origenY;

    if (aaaaManos.length > 0) {

      let dedo = aaaaManos[0].keypoints[8];

      // Adaptar coordenadas de cámara al área de la ventana
      let dedoX = dedo.x * (380 / 640);
      let dedoY = dedo.y * (338 / 480);

      let distancia = dist(
        dedoX,
        dedoY,
        cuadrado.origenX,
        cuadrado.origenY
      );

      if (distancia < radio && distancia > 0) {

        let empuje = map(distancia, 0, radio, fuerza, 0);

        let angulo = atan2(
          cuadrado.origenY - dedoY,
          cuadrado.origenX - dedoX
        );

        objetivoX += cos(angulo) * empuje;
        objetivoY += sin(angulo) * empuje;
      }
    }

    // Movimiento suave
    cuadrado.x = lerp(cuadrado.x, objetivoX, 0.25);
    cuadrado.y = lerp(cuadrado.y, objetivoY, 0.25);

    // Dibujar cuadrados visibles
    if (cuadrado.visible) {

      if (cuadrado.destello > 0) {

        fill("#ffffff");

        if (aaaaReproduciendo) {
          cuadrado.destello--;
        }

      } else {

        fill(cuadrado.color);
      }

      rect(
        cuadrado.x,
        cuadrado.y,
        aaaaTamano - 2,
        aaaaTamano - 2
      );
    }
  }


//punta de dedos 
  if (aaaaManos.length > 0) {

    let dedo = aaaaManos[0].keypoints[8];
//posiicon dedos 
    let dedoX = dedo.x * (380 / 640);
    let dedoY = dedo.y * (338 / 480);

    fill("#3b9b8d"); // figura de la punta del dedo 
    rect(dedoX - 3, dedoY - 3, 6, 6);
  }

  // boton play y pause aaaa
  push();

  noStroke();

  // Fondo
  fill("#523a83");
  rect(10, 10, 65, 22, 3);

  // Texto
  fill("#ffffff");
  textFont("monospace");
  textSize(7);
  textAlign(CENTER, CENTER);

  if (aaaaReproduciendo) {
    text("Ⅱ PAUSE", 42.5, 21);
  } else {
    text("▶ PLAY", 42.5, 21);
  }

  pop();

  // final autoamtico universo aaaa
  if (
    aaaaReproduciendo &&
    !aaaaSonido.isPlaying() &&
    !aaaaFinalizado
  ) {

    aaaaReproduciendo = false;
    aaaaFinalizado = true;
    aaaaTiempoGuardado = 0;

    console.log("UNIVERSO AAAA COMPLETADO");

    completarMundo(3);
  }
}


// obtiene el color según la intensidad de los medios del audio
function aaaaObtenerColorMedios() {

  // relaciona la intensidad de los medios con una posición dentro de la paleta
  let posicion = map(
    constrain(aaaaMediosSuaves, 0.0002, 0.0005),
    0.0002,
    0.0005,
    0,
    aaaaColores.length - 1
  );

  // identifica los dos colores que se van a combinar
  let indice = floor(posicion);
  let siguiente = min(indice + 1, aaaaColores.length - 1);

  // calcula la proporción de mezcla entre ambos colores
  let mezcla = posicion - indice;

  // devuelve el color resultante de la interpolación
  return lerpColor(
    color(aaaaColores[indice]),
    color(aaaaColores[siguiente]),
    mezcla
  );
}
// controla la reproducción y pausa del audio
async function aaaaControlarAudio() {

  // verifica que el audio esté cargado
  if (!aaaaAudioCargado || !aaaaSonido) {
    console.log("El audio todavía no está cargado");
    return;
  }

  // activa el audio del navegador
  await userStartAudio();

  // pausa el audio y guarda su posición actual
  if (aaaaSonido.isPlaying()) {

    aaaaTiempoGuardado = aaaaSonido.currentTime;

    aaaaSonido.pause();

    aaaaReproduciendo = false;

    console.log("AAAA pausado en:", aaaaTiempoGuardado);

  }

  // reanuda la reproducción desde el último tiempo guardado
  else {

    aaaaSonido.play(
      0,
      1,
      1,
      aaaaTiempoGuardado
    );

    aaaaReproduciendo = true;

    console.log("AAAA reanudado");
  }
}

// detiene el audio y reinicia su estado al cerrar el mundo
function aaaaDetenerAudio() {

  // verifica que exista el audio
  if (!aaaaSonido) return;

  // detiene la reproducción si está activa
  if (aaaaSonido.isPlaying()) {
    aaaaSonido.stop();
  }

  // reinicia las variables de reproducción y finalización
  aaaaReproduciendo = false;
  aaaaTiempoGuardado = 0;
  aaaaFinalizado = false;

  console.log("AAAA CERRADO Y AUDIO DETENIDO");
}


//control audio hap 
// controla la reproducción y pausa del audio
async function hapControlarAudio() {

  // verifica que el audio esté cargado
  if (!hapAudioCargado || !hapSonido) return;

  // activa el audio del navegador
  await userStartAudio();

  // reanuda la reproducción desde el último tiempo guardado
  if (!hapSonido.isPlaying()) {

    hapSonido.play(
      0,
      1,
      1,
      hapTiempoGuardado
    );

    // registra el inicio de la reproducción
    hapTiempoInicio = millis();
    hapReproduciendo = true;

  }

  // pausa el audio y guarda su posición actual
  else {

    hapTiempoGuardado = hapObtenerTiempo();

    hapSonido.pause();

    hapReproduciendo = false;
  }
}


//calcular tiempo de reproduccion
// obtiene el tiempo actual de reproducción del audio
function hapObtenerTiempo() {

  // suma el tiempo transcurrido al último tiempo guardado si el audio está reproduciéndose
  // si está detenido, devuelve el último tiempo guardado
  return hapReproduciendo
    ? hapTiempoGuardado + (millis() - hapTiempoInicio) / 1000
    : hapTiempoGuardado;
}

// boton hap 
function hapDibujarBoton() {

  push();

  noStroke();

  // Fondo del botón
  fill("#100307");
  stroke("#ff3038");
  strokeWeight(1);
  rect(10, 10, 65, 22, 3);

  // Texto
  noStroke();
  fill("#ff3038");
  textFont("monospace");
  textSize(8);
  textAlign(CENTER, CENTER);
  
  if (hapReproduciendo) {
    text("Ⅱ PAUSE", 42.5, 21);
  } else {
    text("▶ PLAY", 42.5, 21);
  }

  pop();
}


// dibuja el universo hap
function hapDibujarEscena() {

  // espera a que el audio esté cargado
  if (!hapAudioCargado) return;

  // obtiene el tiempo actual de reproducción
  let tiempoReal = hapObtenerTiempo();

  // ajusta la velocidad de la animación y limita su duración
  let t = min(tiempoReal * 2.5, 116 * 2.5);

  // analiza las frecuencias y la amplitud mientras se reproduce el audio
  if (hapSonido.isPlaying()) {

    hapNivel = hapAmplitud.getLevel();

    let espectro = hapFFT.analyze();

    // obtiene el valor máximo de las frecuencias graves
    let picoGraves = 0;

    for (let i = 0; i <= 6; i++) {
      picoGraves = max(picoGraves, espectro[i]);
    }

    hapGraves = picoGraves;

    // obtiene el valor máximo de las frecuencias agudas
    let picoAgudos = 0;

    for (let i = 10; i <= 40; i++) {
      picoAgudos = max(picoAgudos, espectro[i]);
    }

    hapAgudos = picoAgudos;

  } else {

    // reinicia los valores del audio cuando está detenido
    hapGraves = 0;
    hapAgudos = 0;
    hapNivel = 0;
  }

  // suaviza los cambios de amplitud y frecuencia para evitar movimientos bruscos
  hapGravesSuaves = lerp(hapGravesSuaves, hapGraves, 0.08);
  hapAgudosSuaves = lerp(hapAgudosSuaves, hapAgudos, 0.05);
  hapNivelSuave = lerp(hapNivelSuave, hapNivel, 0.06);

  // dibuja el fondo oscuro del universo
  push();

  noStroke();
  fill(16, 7, 13); // berenjena casi negro
  rect(0, 0, 380, 338);

  // calcula el radio de referencia de las figuras
  const R = min(380, 338) * 0.40;

  // ubica el origen de las figuras en el centro del canvas
  translate(190, 169);

  // dibuja las diferentes capas del universo
  hapDibujarNebulosa(t, R);
  hapDibujarUniverso(t, R);
  hapDibujarNuevoCentro(t, R);

  pop();

  // añade una textura de grano sobre la composición
  hapDibujarGranoSutil(t);

  // detecta el final de la reproducción y completa el universo
  if (
    hapReproduciendo &&
    !hapSonido.isPlaying() &&
    !hapFinalizado
  ) {
    hapReproduciendo = false;
    hapFinalizado = true;
    hapTiempoGuardado = 0;

    console.log("UNIVERSO HAP COMPLETADO");

    hapDetenerAudio();
    completarMundo(2);
  }
}


//formas visuales universo hap 
const HAP_CANTIDAD_LINEAS = 36;
const HAP_PUNTOS_CURVA = 140;


// fusion de formas 
// combina patrones florales y almendrados para definir la forma
function hapRadioFusion(angulo, fase = 0) {
 // genera las ondulaciones del patrón floral
  const flor = cos(angulo * 8 + fase);
   // genera la forma almendrada que complementa el patrón
  const almendra = cos(angulo * 2 - fase * 0.45);
// combina ambos patrones para calcular el radio final
  return 0.76 + 0.17 * flor + 0.07 * almendra;
}


// nebulosa 
// dibuja una nebulosa con capas circulares de tonos rojizos
function hapDibujarNebulosa(t, R) {

  noStroke();
 // genera siete capas de diferentes tamaños
  for (let i = 0; i < 7; i++) {
 // modifica el tamaño de cada capa mediante una oscilación
    const r = R * (0.25 + i * 0.13) *
      (1 + 0.035 * sin(t * 0.55 + i));
// alterna la transparencia entre dos tonos 
   fill(
  i % 2
    ? color(81, 21, 45, 12)   // vino oscuro
    : color(200, 62, 85, 10)  // frambuesa
);
// dibuja las capas con un ligero desplazamiento animado
    ellipse(
      cos(t * 0.12 + i) * R * 0.035,
      sin(t * 0.16 + i) * R * 0.035,
      r * 2.3,
      r * 2.3
    );
  }
}


//universo hap contornos 
// dibuja el universo de contornos
function hapDibujarUniverso(t, R) {
 // genera una ligera expansión y contracción de las figuras
  const respiracion = 1 + 0.018 * sin(t * 0.8);
 // obtiene el nivel de energía del audio
  const energia = constrain(
    map(hapNivelSuave, 0, 0.2, 0, 1),
    0,
    1
  );
 // genera las diferentes capas de contornos
  for (let i = 0; i < HAP_CANTIDAD_LINEAS; i++) {
 // distribuye las capas desde el centro hacia el exterior
    const escala = map(
      i,
      0,
      HAP_CANTIDAD_LINEAS - 1,
      0.045,
      1.02
    ) * respiracion;
 // calcula la rotación y oscilación de cada capa
    const giro =
      t * (0.018 + i * 0.00022) +
      sin(t * 0.27 + i * 0.12) * 0.025;
// añade una pequeña variación al tamaño de cada contorno
    const s = escala + sin(t * 1.1 + i * 0.16) * 0.009;
 // mezcla los colores según la capa y la energía del audio
    const mezcla = (sin(i * 0.12 + energia * 2.5) + 1) / 2;

    const rojo = lerp(81, 200, mezcla);
const verde = lerp(21, 62, mezcla);
const azul = lerp(45, 85, mezcla);
// dibuja una capa de contornos verdes de fondo
    hapDibujarContorno(
  s, R, t, giro,
  color(81, 21, 45, 25 + i * 0.3),
  2.1, i
);
// dibuja los contornos principales en tonos rojizos
    hapDibujarContorno(
      s, R, t, giro,
      color(rojo, verde, azul, 72 + i * 0.6),
      1.15, i
    );
// añade un contorno rojizo adicional en las capas pares
    if (i % 2 === 0) {

      hapDibujarContorno(
        s, R, t, giro + 0.015,
        color(255, 120, 150, 32),
        0.65, i
      );
    }
 // añade detalles luminosos en la última capa
    if (i === HAP_CANTIDAD_LINEAS - 1) {
 // calcula la intensidad del brillo según los agudos del audio
      const brilloAgudos = constrain(
        map(hapAgudosSuaves, 0, 0.001, 0, 1),
        0,
        1
      );
// dibuja una capa de luz rojiza tenue
      hapDibujarContorno(
        s * 0.985,
        R,
        t,
        -giro * 0.7,
        color(200, 62, 85, 18 + brilloAgudos * 35),
        1.8,
        i + 9
      );
// añade un contorno luminoso que aumenta con los agudos
      hapDibujarContorno(
        s * 0.985,
        R,
        t,
        -giro * 0.7,
        color(255, 195, 138, 20 + brilloAgudos * 65),
        0.8,
        i + 9
      );
    }
  }
}


// contornos organicos 
function hapDibujarContorno(escala, R, t, giro, tono, grosor, indice) {

  stroke(tono);
  strokeWeight(grosor);

  beginShape();
// recorre los puntos que forman el contorno
  for (let j = 0; j < HAP_PUNTOS_CURVA; j++) {

    const a = (TWO_PI * j) / HAP_PUNTOS_CURVA;
    const angulo = a + giro;
 // combina ondas para generar irregularidades en el contorno
    const onda =
      1 +
      sin(angulo * 5 + t * 0.9 + escala * 8) * 0.025 +
      sin(angulo * 9 - t * 0.7 + indice * 0.09) * 0.018 +
      sin(angulo * 16 + t * 0.45) * 0.009;
// modifica la forma según el tiempo y la escala
    const fase = sin(t * 0.3 + escala * 2) * 0.12;
// calcula el radio final de cada punto
    const r =
      hapRadioFusion(angulo, fase) *
      onda *
      escala *
      R;
// ubica cada punto en el contorno
    vertex(cos(a) * r, sin(a) * r);
  }

  endShape(CLOSE);// cierra la figura
}


// radio del nucleo central 
function hapRadioNucleo(angulo, puntas, intensidad) {

  return 0.78 + intensidad * cos(angulo * puntas);
}


//centro universo hap 
function hapDibujarNuevoCentro(t, R) {

  push();

  blendMode(ADD); //generar brillo
//energia del audio para modificar colores 
  const energiaColor = constrain(
    map(hapNivelSuave, 0, 0.2, 0, 1),
    0,
    1
  );

  const rosa = lerp(180, 255, energiaColor);
  const violeta = lerp(5, 25, energiaColor);
  const azul = lerp(0, 10, energiaColor);
//calcular la influencia de los garves en el tamaño del centro 
  const intensidadCentro = map(
    constrain(hapGravesSuaves, 0, 0.03),
    0,
    0.03,
    0,
    0.25
  );

  const base = R * 0.20 * (1 + intensidadCentro);


 //estrella exterior 
  // Crear cinco capas con diferentes escalas y rotaciones
  for (let capa = 0; capa < 5; capa++) {

    const escala = 1 + capa * 0.16;
    const giro = -t * 0.025 + capa * 0.045;
 // Alternar los colores entre tonos rosados y verdes
      stroke(
  capa % 2 === 0
    ? color(255, 195, 138, 100 - capa * 12)
    : color(200, 62, 85, 95 - capa * 12)
);
 // Variar el grosor según la capa
    strokeWeight(capa < 2 ? 1.7 : 0.9);

    beginShape();

    for (let j = 0; j < 220; j++) {
// Calcular el ángulo de cada punto de la figura
      const a = (TWO_PI * j) / 220;
      const angulo = a + giro;
 // Modificar la apertura y la forma de los pétalos
      const apertura = 0.045 * sin(t * 0.8);
      const forma = hapRadioNucleo(angulo, 12, 0.22 + apertura);
      const ondulacion = 1 + 0.025 * sin(angulo * 24 + t);
// Calcular el radio de cada punto
      const r = base * escala * forma * ondulacion;

      vertex(cos(a) * r, sin(a) * r);
    }

    endShape(CLOSE);
  }


  // estrella interior 
  // Crear cinco capas internas con rotación independiente
  for (let capa = 0; capa < 5; capa++) {

    push();

    rotate(t * 0.12 + capa * 0.08);
 // Alternar los colores entre rosado y verde
    stroke(
      capa % 2 === 0
        ? color(255, 100, 220, 100 - capa * 12)
        : color(30, 170, 45, 95 - capa * 12)
    );

    strokeWeight(1.1);

    beginShape();

    for (let j = 0; j < 200; j++) {
  // Calcular la forma y el radio de cada punto
      const a = (TWO_PI * j) / 200;

      const forma = hapRadioNucleo(a, 8, 0.28);

      const r =
        base *
        (0.57 + capa * 0.075) *
        forma *
        (1 + 0.025 * sin(a * 16 + t));

      vertex(cos(a) * r, sin(a) * r);
    }

    endShape(CLOSE);

    pop();
  }


  // mini flor central 
  // Dibujar una pequeña figura floral en el centro
  stroke(255, lerp(35, 5, energiaColor), 15, 190);
  strokeWeight(1.3);
  noFill();

  beginShape();

  for (let j = 0; j < 160; j++) {

    const a = (TWO_PI * j) / 160;
    const r = base * 0.13 * hapRadioNucleo(a, 8, 0.25);

    vertex(cos(a) * r, sin(a) * r);
  }

  endShape(CLOSE);


  //punto luminoso 
  noStroke();
blendMode(BLEND);
fill(255, 170, 115, 230);
circle(0, 0, base * 0.14);
  pop();
}


// grano sutil 
function hapDibujarGranoSutil(t) {
// Configurar el color y el grosor de las líneas
  stroke(180, 15, 10, 12);
  strokeWeight(1);
// Desplazar las líneas para generar movimiento continuo
  const desplazamiento = (t * 8) % 8;
  }

//detener hap 
function hapDetenerAudio() {
 // Comprobar que exista el audio
  if (!hapSonido) return;
// Guardar el tiempo actual y pausar la reproducción
  if (hapSonido.isPlaying()) {
    hapTiempoGuardado = hapObtenerTiempo();
    hapSonido.pause();
  }
// Actualizar el estado de reproducción
  hapReproduciendo = false;
}


//notepad 
function dibujarNotepad() {

  push();

  //ventana 
  fill(190);
  stroke(70);
  strokeWeight(1);
  rect(18, 35, 364, 314);

  //borde blanco
  stroke(255);
  line(19, 36, 380, 36);
  line(19, 36, 19, 348);

  //barra azul 
  noStroke();
  fill(0, 0, 128);
  rect(20, 37, 360, 19);

  // icono de notepad
  fill(0, 220, 190);
  stroke(0);
  rect(24, 40, 11, 12);

  // titulo
  noStroke();
  fill(255);
  textFont("Arial");
  textStyle(BOLD);
  textSize(10);
  textAlign(LEFT, CENTER);
  text("Untitled - Notepad", 39, 47);

  //botones superiores 
  fill(195);
  stroke(40);
  strokeWeight(1);
  rect(340, 38, 12, 16);
  rect(355, 38, 12, 16);
  rect(370, 38, 9, 16);

  // minimixar
  stroke(0);
  line(343, 50, 349, 50);

  // maximizar 
  noFill();
  rect(358, 41, 6, 8);

  // cerrar 
  stroke(0);
  line(372, 41, 377, 50);
  line(377, 41, 372, 50);

  // menu
  noStroke();
  fill(190);
  rect(20, 57, 360, 17);

  fill(20);
  textStyle(NORMAL);
  textSize(9);
  textAlign(LEFT, CENTER);

  text("File", 26, 65);
  text("Edit", 48, 65);
  text("Search", 71, 65);
  text("Help", 108, 65);

  // area blanca 
  fill(255);
  stroke(70);
  strokeWeight(1);
  rect(23, 75, 346, 250);

  // texto de presentacion 
  noStroke();
  fill(20);
  textFont("monospace");
  textSize(8);
  textAlign(LEFT, TOP);

 let contenido =
  "WHO IS TEMATTÓ?\n\n" +
  "Mateo Agate, 24 años. Amante de los\n" +
  "videojuegos, el fútbol y la música.\n" +
  "Disfruta escuchar salsa, rock y metal,\n" +
  "pero al crear explora sonidos\n" +
  "experimentales, hip-hop y rap.\n\n" +
  "Su música nace de las emociones\n" +
  "cada canción busca expresar algo\n" +
  "con lo que pueda identificarse.\n\n" +
  "ENTER THE UNIVERSE\n\n" +
  "TEMATTÓ transforma el sonido en\n" +
  "experiencias visuales e interactivas.\n\n" +
  "¿Qué pasaría si, en lugar de reparar\n" +
  "un error digital, decidiéramos entrar\n" +
  "en él y descubrir qué esconde?\n\n" +
  "Un glitch se convierte en una puerta\n" +
  "hacia mundos desconocidos.\n\n" +
  "Cuatro canciones, cuatro universos.\n" +
  "Cada uno tiene identidad visual,\n" +
  "sonora e interactiva.\n\n" +
  "KNOW MORE ABOUT THE ARTIST\n\n" +
  "Instagram: @matt.agate419\n\n" +
  "WELCOME TO MY UNIVERSE_";

// configuracion de tetxo 
  textFont("monospace");
  textSize(8);
  textLeading(10);
  textAlign(LEFT, TOP);
//altura max y desplazamiento max 
  let altoContenido = contenido.split("\n").length * 10;
  let altoVisible = 230;

  notepadMaxScroll = max(0, altoContenido - altoVisible);
  notepadScroll = constrain(notepadScroll, 0, notepadMaxScroll);

  // limitar el tetxo al area blanca del notepad
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(24, 76, 344, 248);
  drawingContext.clip();
//dibujar texto segun desplazamiento 
  push();
  noStroke();
  fill(20);
  text(contenido, 32, 85 - notepadScroll);
  pop();

  drawingContext.restore();

  // barra desplazamiento vertical 
  fill(190);
  stroke(100);
  rect(369, 75, 10, 250);
//calcular tamaño y posiicon del indicador 
  let altoBarra = 250;
  let altoBoton = max(
    18,
    altoBarra * (altoVisible / altoContenido)
  );

  let posicionBoton = 77;

  if (notepadMaxScroll > 0) {
    posicionBoton +=
      (notepadScroll / notepadMaxScroll) *
      (altoBarra - altoBoton);
  }

  fill(220);
  stroke(100);
  rect(370, posicionBoton, 8, altoBoton);

  // flechas verticales 
  fill(30);
  noStroke();
  triangle(372, 83, 376, 83, 374, 79);
  triangle(372, 318, 376, 318, 374, 322);

  // barra horizontal 
  fill(190);
  stroke(100);
  rect(23, 326, 356, 12);

  fill(220);
  rect(25, 327, 17, 10);

  // flechas horizontales 
  fill(30);
  noStroke();
  triangle(29, 332, 35, 329, 35, 335);
  triangle(373, 332, 367, 329, 367, 335);

  pop();
}


// desplazamiento del notepad 
function mouseWheel(event) {
  
  if (escena === 6) {
 // Actualizar la posición del contenido según el movimiento de la rueda
    notepadScroll += event.delta;
 // Limitar el desplazamiento para evitar salir de los límites del contenido
    notepadScroll = constrain(
      notepadScroll,
      0,
      notepadMaxScroll
    );
// Evitar el desplazamiento predeterminado de la página del navegador
    return false;
  }
}
function r4roCrearCursorSliders() {
  const panel = r4roPanelColores.elt;

  cursorPersonalizadoSliders = document.createElement("div");

  Object.assign(cursorPersonalizadoSliders.style, {
    position: "fixed",
    left: "0px",
    top: "0px",
    width: "16px",
height: "21px",
    background: "white",
    clipPath: "polygon(0 0, 0 100%, 28% 74%, 46% 100%, 61% 93%, 43% 68%, 80% 68%)",
    filter: "drop-shadow(1px 1px 0 black) drop-shadow(-1px -1px 0 black)",
    pointerEvents: "none",
    zIndex: "20000",
    display: "none"
  });

  document.body.appendChild(cursorPersonalizadoSliders);

  // Oculta la flecha normal sobre el panel y sus sliders
  panel.style.cursor = "none";
  panel.querySelectorAll("*").forEach((elemento) => {
  elemento.style.cursor = "none";
});

  // Mueve la flecha personalizada junto al puntero
  window.addEventListener("pointermove", (evento) => {
    cursorPersonalizadoSliders.style.left = evento.clientX + "px";
    cursorPersonalizadoSliders.style.top = evento.clientY + "px";
  });

  // Mostrarla al entrar al panel
  panel.addEventListener("pointerenter", () => {
    cursorPersonalizadoSliders.style.display = "block";
  });

  // Ocultarla al salir del panel
  panel.addEventListener("pointerleave", () => {
    cursorPersonalizadoSliders.style.display = "none";
  });
}