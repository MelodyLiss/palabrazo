// Piezas para generar sonidos con Web Audio: un tono que barre frecuencias y un golpe de ruido.
const VOLUMEN_BASE = 0.25;

// Volumen que sube de golpe y se apaga suave (evita chasquidos).
const envolvente = (contexto, volumen, inicio, duracion) => {
  const ganancia = contexto.createGain();
  ganancia.gain.setValueAtTime(0.0001, inicio);
  ganancia.gain.exponentialRampToValueAtTime(volumen * VOLUMEN_BASE, inicio + 0.01);
  ganancia.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
  ganancia.connect(contexto.destination);
  return ganancia;
};

export const tono = (contexto, { tipo = 'square', desde, hasta = desde, duracion = 0.15, volumen = 1, retraso = 0 }) => {
  const inicio = contexto.currentTime + retraso;
  const oscilador = contexto.createOscillator();
  oscilador.type = tipo;
  oscilador.frequency.setValueAtTime(desde, inicio);
  oscilador.frequency.exponentialRampToValueAtTime(hasta, inicio + duracion);
  oscilador.connect(envolvente(contexto, volumen, inicio, duracion));
  oscilador.start(inicio);
  oscilador.stop(inicio + duracion + 0.02);
};

export const ruido = (contexto, { desde = 800, hasta = 3000, duracion = 0.2, volumen = 1, retraso = 0 }) => {
  const inicio = contexto.currentTime + retraso;
  const muestras = Math.ceil(contexto.sampleRate * duracion);
  const memoria = contexto.createBuffer(1, muestras, contexto.sampleRate);
  const datos = memoria.getChannelData(0);
  for (let i = 0; i < muestras; i++) datos[i] = Math.random() * 2 - 1;
  const fuente = contexto.createBufferSource();
  fuente.buffer = memoria;
  const filtro = contexto.createBiquadFilter();
  filtro.type = 'bandpass';
  filtro.frequency.setValueAtTime(desde, inicio);
  filtro.frequency.exponentialRampToValueAtTime(hasta, inicio + duracion);
  fuente.connect(filtro).connect(envolvente(contexto, volumen, inicio, duracion));
  fuente.start(inicio);
};

// Varias notas seguidas: [[frecuencia, duración], ...].
export const melodia = (contexto, notas, { tipo = 'square', volumen = 0.8, separacion } = {}) => {
  let retraso = 0;
  for (const [frecuencia, duracion] of notas) {
    tono(contexto, { tipo, desde: frecuencia, duracion, volumen, retraso });
    retraso += separacion ?? duracion;
  }
};
