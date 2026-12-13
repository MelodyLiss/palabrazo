# MEMORIA DEL PROYECTO — PALABRAZO

> Bitácora viva. Se lee al iniciar cada sesión y se actualiza al cerrar cada tarea.

## Visión general
**Palabrazo**: plataforma web de juegos de mesa basados en **palabras y consignas**.
- **Fase 1:** online, de 3 a 10 jugadores.
- **Fase 2 (futuro):** versión híbrida — jugadores presenciales, las tarjetas se ven en el celular.
- **Banco central** de palabras, consignas y situaciones reutilizable por varios juegos
  (dibujar/adivinar, "adivina la palabra", "coincidir respuestas", etc.).
  Incluye mazos personalizados (ej.: "Villanos de One Piece").

## Primer juego: **Tres en Mente**
1. Una partida tiene **N vueltas**; cada vuelta = **3 rondas** con un **tablero 3×3 nuevo**. El puntaje se acumula entre vueltas.
2. En cada ronda se revela una consigna (la misma para todos).
3. Cada jugador escribe 3 respuestas en 3 casillas libres a elección. Al cerrar la ronda no se pueden cambiar ni borrar.
4. Al terminar las 3 rondas de la vuelta → **revelación** (ver abajo).
5. Al final de la vuelta se revisan los 3 en raya → puntaje extra.

## Decisiones tomadas
### Generales
- Idioma español en todo (código incluido).
- Atomic Design, archivos cortos, funciones de una sola tarea.
- Estilo neobrutalista/revista/cómic, colores vivos, bordes marcados, animaciones impactantes.

### Tecnología
- **Frontend:** React + Vite. **Animaciones:** GSAP.
- **Backend:** Node.js + Express + Socket.IO.
- **Base de datos:** PostgreSQL + Sequelize.
- **Despliegue:** VPS Contabo con Coolify (Docker + PostgreSQL allí). Un Dockerfile por app.
- **Desarrollo local:** sin Docker; PostgreSQL local. Conexión por `.env`.

### Salas
- Entrada con **apodo + código de sala**, sin registro.
- **Mínimo 3, máximo 10 jugadores.**
- El **anfitrión** crea la sala, configura, avanza fases **y también juega**.
- Todo **sincronizado**: consigna, revelación y conteo de puntos.
- **Reconexión:** el jugador recupera su tablero y su lugar en la partida (token guardado en el navegador).

### Configuración de partida (la elige el anfitrión)
- **Con tiempo** (límite manual por ronda) o **sin tiempo** (cada jugador marca "listo").
- En ambos modos el anfitrión tiene botón **cerrar ronda**: bloquea pizarras; lo vacío queda en blanco.
- **Cantidad de vueltas.**
- **Origen de consignas:** al azar del banco (por mazos elegidos), o cada jugador **escribe libremente** una consigna y se sortean.

### Revelación y votación (rediseño 2026-12-12)
- Ronda por ronda, jugador por jugador. Cartel grande "Turno de X" en el color del jugador.
- Las respuestas del jugador en turno están **boca abajo**; el **anfitrión** las voltea una por una.
- Al voltear una carta, cada uno de los demás **toca al tiro su carta** si coincide o aprieta **"No tengo"**. Cuando todos respondieron se resuelve (el anfitrión puede "No esperar más").
- **Idéntica** (sin importar mayúsculas, tildes, signos; la ñ se respeta) → coincide automáticamente. **Parecida** → se vota, una por una, en una ventana encima de la mesa.
- Votan **todos**, incluidos los involucrados. Mayoría simple. **Empate:** decide un jugador al azar entre los no involucrados.
- Círculos y estrellas se ponen solos. Estrella (misma casilla) → anuncio **"¡WOW! ¡ESTRELLA!"** con estrellas que estallan.
- Las palabras que ya coincidieron no se vuelven a mostrar; se salta al jugador sin respuestas pendientes.

### Puntaje (configurable desde admin)
- ⭕ Círculo (coincide palabra) = 1
- ⭐ Estrella (palabra + misma casilla) = 2 **adicional**: el puntaje es ACUMULABLE (casilla con estrella = círculo 1 + estrella 2 = 3). Corregido por la usuaria 2026-12-12.
- 3 en raya (fila/columna/diagonal de casillas con círculo) = +3 por línea

### Admin
- Panel de administración con usuario/contraseña definidos en el servidor (`.env`).
- Gestiona mazos, consignas, palabras y valores de puntaje.

## Plan por etapas
| # | Etapa | Contenido |
|---|---|---|
| 0 | Base | Estructura `cliente/` y `servidor/`, Vite, Express, conexión Sequelize, `.env`, tokens de diseño y primeros átomos |
| 1 | Banco de datos | Modelos `Mazo`, `Consigna`, `Palabra`, `Configuracion`; semillas iniciales; API REST |
| 2 | Panel admin | Login, CRUD de mazos/consignas/palabras, puntajes |
| 3 | Salas | Crear/unirse con código, sala de espera, configuración de partida, reconexión |
| 4 | Escritura | Consigna sincronizada, tablero 3×3, temporizador / "listo", cerrar ronda |
| 5 | Revelación ✅ | Tarjetas de respuestas, lanzar palabra, votación, desempate |
| 6 | Puntaje ✅ | Círculos, estrellas, 3 en raya, marcador, vueltas acumuladas |
| 7 | Pulido visual ✅ | Animaciones GSAP tipo cómic, sonidos (opcional), responsive |
| 8 | Despliegue ✅ (preparado) | Cliente en Vercel; servidor + PostgreSQL juntos en Coolify (docker-compose.yml) |

## Estado
### ✅ Hecho
- 2026-12-12: Creados `CLAUDE.md` y `MEMORIA.md`. Definición completa de reglas, tecnología y plan.
- 2026-12-12: **Etapa 0 completa.**
  - `servidor/`: Express 5 + Socket.IO + Sequelize. `src/indice.js` (arranque), `aplicacion.js`, `configuracion/` (entorno, baseDatos), `rutas/rutasSalud.js` (`GET /api/salud`), `sockets/iniciarSockets.js`. Variables en `.env` (plantilla `.env.ejemplo`). Scripts: `npm run dev`, `npm run iniciar`.
  - `cliente/`: React 19 + Vite 8 + GSAP (`@gsap/react`). Proxy de `/api` y `/socket.io` al puerto 3001. Scripts: `npm run dev`, `npm run construir`.
  - Diseño: `estilos/tokens.css` (colores, fuentes Bangers + Archivo, bordes, sombras duras) y `estilos/base.css` (fondo con trama de puntos).
  - Atomic Design: átomos `Boton`, `Titulo`, `CampoTexto`; molécula `TarjetaConsigna`; organismo `FormularioEntrada` (sin lógica aún); plantilla `PlantillaCentrada`; página `PaginaInicio`.
  - Animaciones en `cliente/src/animaciones/`: `animarEntradaImpacto`, `animarPresion`, `animarSacudida`.
  - `.claude/launch.json` con configuraciones `servidor` y `cliente`.
- 2026-12-12: **Etapa 1 completa (banco de datos).**
  - Modelos en `servidor/src/modelos/`: `Mazo` (nombre único, descripción, color, activo), `Tarjeta` (texto, tipo `consigna|palabra`, activa, mazoId), `Configuracion` (clave/valor JSON). Relación Mazo 1─N Tarjeta (borrado en cascada). Tablas con `sequelize.sync()` al arrancar.
  - Semillas (`semillas/`): mazos "Clásicos", "Completa la frase", "One Piece" + puntajes por defecto. Solo se insertan si la base está vacía.
  - Servicios (`servicios/`): `servicioMazos`, `servicioTarjetas` (incluye `sortearConsignas` para las partidas), `servicioConfiguracion`, `servicioToken` (token HMAC propio, 12 h).
  - API: `GET /api/mazos` (públicos activos). Admin (`/api/admin`, con `Authorization: Bearer`): `POST /sesion`, CRUD `/mazos`, `/mazos/:id/tarjetas`, CRUD `/tarjetas`, `GET|PUT /puntajes`.
  - Utilidades: `ErrorHttp`, `envolverAsync`, `mezclar`. Middlewares: `requiereAdmin`, `manejarErrores` (mensajes en español).
  - **Modo prueba sin PostgreSQL:** `BD_DIALECTO=sqlite` en `.env` usa el archivo `datos-prueba.sqlite`.
- 2026-12-12: **Etapa 2 completa (panel admin)** en `/admin`.
  - Nuevos átomos: `Caja`, `Etiqueta`, `Interruptor`, `MensajeError`; `Boton` con `tamano="chico"` y variantes `blanco`/`verde`.
  - Moléculas: `FormularioEnLinea`, `ItemMazo`, `FilaTarjeta`, `CampoConEtiqueta`.
  - Organismos: `FormularioLoginAdmin`, `ListaMazos`, `ListaTarjetas`, `PanelPuntajes`. Plantilla `PlantillaAdmin`. Página `PaginaAdmin`.
  - Ganchos: `usarSesionAdmin` (token en localStorage), `usarRecurso` (cargar/recargar), `usarAccion` (errores de acciones). Servicios: `clienteApi.js`, `apiAdmin.js`. Enrutador `react-router-dom` (`/` y `/admin`).
  - Probado en navegador: login incorrecto muestra error, listar/crear tarjetas y contador de mazo funcionan.
- 2026-12-12: **Etapa 3 completa (salas).**
  - Servidor `src/juego/`: `ErrorJuego` (mensajes que ve el jugador) y `salas/`: `constantesSala` (mín 3, máx 10, código de 5 letras sin O/0/I/1, colores), `generarCodigo`, `configuracionPartida` (valores por defecto + `normalizarConfiguracion`, limita segundos 15–600 y vueltas 1–5), `almacenSalas` (Map en memoria), `jugadores`, `vistaSala` (estado público sin tokens), `accionesSala` (crear, unirse, reconectar, configurar, salir, marcarDesconectado, iniciarPartida).
  - Sockets (`src/sockets/`): `manejarEvento` (respuesta `{ ok, ... }` por ack), `difundirSala` (`sala:estado`), `eventosSala`: `sala:crear`, `sala:unirse`, `sala:reconectar`, `sala:configurar`, `sala:iniciar`, `sala:salir`, `disconnect`.
  - Reglas: apodo único por sala (sin importar mayúsculas), no se entra con partida comenzada, solo el anfitrión configura/inicia, si el anfitrión sale el mando pasa al siguiente conectado, sala sin conectados se borra a los 30 min, al iniciar se exige ≥3 jugadores y ≥1 mazo (modo banco).
  - Cliente: `servicios/conexionSocket.js` (`emitir` como promesa), `servicios/sesionJuego.js` (código + token en localStorage), `servicios/apiMazos.js`, `ganchos/usarEstadoSala.js` (estado sincronizado + reconexión automática), `contexto/ContextoSala.jsx` (`ProveedorSala`, `usarSala`), `ganchos/usarEntradaSala.js`.
  - Componentes nuevos: átomo `Avatar`; moléculas `TarjetaJugador` (entra con golpe), `CodigoSala` (copiar enlace), `SelectorOpciones` (simple/múltiple), `CampoNumero` (confirma al salir o con Enter); organismos `ListaJugadores`, `PanelConfiguracion`, `SalaDeEspera`; plantilla `PlantillaSala`; página `PaginaSala` (`/sala/:codigo`). `estilos/colores.css` con clases `fondo-<color>`.
  - Enlace de invitación `/sala/CODIGO` muestra formulario de unirse con el código ya puesto.
  - Probado: script con 3 clientes (validaciones, permisos, reconexión, sin fuga de tokens) + navegador con 2 jugadores falsos (sincronización, desconexión/reconexión, recarga de página, error sin mazo, inicio de partida).
- 2026-12-12: **Etapa 4 completa (escritura).**
  - Servidor `src/juego/tresEnMente/`: `constantesJuego` (9 casillas, 3 rondas, 3 respuestas, máx 60/120 caracteres, ETAPAS `proponiendo|escribiendo|revelacion|resumen|fin`), `estadoPartida` (`crearPartida`, tableros, borradores, listos, propuestas, historial), `consignasPartida` (del banco sin repetir en la partida; de propuestas completando con el banco), `rondas` (`comenzarVuelta`, `iniciarRonda`, `cerrarRonda` bloquea borradores y archiva la vuelta), `escritura` (`escribirRespuesta` con `marcaRonda`, `marcarListo` exige 3 respuestas, `todosListos`), `propuestas`, `accionesPartida` (`crearPartidaDeSala`, `pasarSiguienteVuelta`, `idsEnJuego`), `vistaPartida` (cada jugador ve solo SU tablero; de los demás solo progreso y listos).
  - `servicioTarjetas.sortearConsignas(mazoIds|null)`: solo tarjetas y mazos activos; sin mazos = todo el banco.
  - Sockets: `contextoSocket.js`, `flujoJuego.js` (temporizador de ronda en el servidor, cierre automático cuando todos están listos o todos propusieron), `eventosJuego.js`: `juego:proponer`, `juego:cerrarPropuestas`, `juego:escribir`, `juego:listo`, `juego:cerrarRonda`, `juego:siguienteVuelta`. `difundirSala` ahora manda a cada jugador su propia vista.
  - **Tiempo de gracia** (`SEGUNDOS_GRACIA_DESCONEXION = 10`): un jugador recién desconectado (ej.: recargó) se sigue esperando; si no vuelve, la partida avanza sin él.
  - Cliente: `servicios/accionesJuego.js`, ganchos `usarBorradorRonda` (escritura local + envío con pausa de 350 ms; `vaciarPendientes` antes de "listo"), `usarCuentaRegresiva`. Animaciones `animarAnuncio`, `animarLatido`, `animarSello`.
  - Componentes: átomo `Temporizador` (explosión de cómic, late en rojo ≤10 s); moléculas `CasillaTablero`, `IndicadorRonda`, `FichaJugadorRonda`, `AnuncioImpacto` ("¡RONDA 2!", "¡VUELTA 1!", "¡TIEMPO!", "¡K.O.!"); organismos `TableroTresEnMente`, `EstadoJugadores`, `CabeceraRonda`, `FormularioPropuesta`, `PantallaPropuestas`, `PantallaEscritura`, `PantallaFinVuelta` (provisoria), `PantallaFinPartida` (provisoria), `JuegoTresEnMente` (elige pantalla por etapa); plantilla `PlantillaJuego`.
  - Probado: script (validaciones, cierre manual/automático, temporizador 15 s, 2 vueltas, modo propuestas, gracia de desconexión) + navegador con 2 jugadores falsos (modo con tiempo, modo propuestas, recarga a mitad de ronda, recorrido completo hasta fin de partida).
- 2026-12-12: **Etapa 5 completa (revelación y votación).**
  - Flujo: tras la 3ª ronda → etapa `revelacion`. Ronda por ronda, jugador por jugador (orden de entrada): el jugador en turno muestra sus respuestas de esa ronda **que aún no tienen círculo**; se salta a quien no tenga pendientes. Los demás "lanzan" una respuesta suya (de la misma ronda, sin círculo) contra una del jugador en turno → votan TODOS (también los involucrados) → mayoría simple. Empate → decide un jugador al azar entre los no involucrados (si no hay, se rechaza). Aceptada = círculo en ambas casillas; si además es la misma casilla = estrella en ambas. El anfitrión pasa al siguiente jugador ("Siguiente ▶", bloqueado durante una votación) y puede cerrar la votación con los votos que haya o cancelarla (también quien lanzó). Cuando todos votan se cierra sola. Al terminar las 3 rondas → etapa `resumen` (se archiva la vuelta) y el anfitrión pasa a la siguiente vuelta / termina.
  - Servidor `tresEnMente/revelacion/`: `turnosRevelacion` (iniciar, avanzar presentador, cartas de ronda), `lanzamientos` (lanzar, cancelar), `votacion` (votar, todosVotaron, cerrarVotacion con desempate, desempatar, marcar círculo/estrella), `vistaRevelacion` (no muestra votos ajenos, solo quién votó). `archivarVuelta` pasó a `estadoPartida`. Nueva etapa `resumen`; `pasarSiguienteVuelta` la exige. Celdas del tablero llevan `circulo`/`estrella`.
  - Sockets `eventosRevelacion.js`: `juego:lanzar`, `juego:votar`, `juego:desempatar`, `juego:cancelarLanzamiento`, `juego:cerrarVotacion`, `juego:siguientePresentador`.
  - Cliente: átomos `MarcaCirculo` (círculo de plumón que se dibuja, `animarTrazo`) y `MarcaEstrella`; moléculas `CartaRespuesta`, `BotonesVoto`; organismos `FilaCartas`, `DueloCoincidencia` (VS con choque `animarChoque`, votos, empate), `CabeceraRevelacion`, `PantallaRevelacion` (anuncios "¡A REVELAR!", "¡COINCIDEN!", "¡ESTRELLA!", "¡NOPE!"), `PantallaResumenVuelta` (reemplaza a `PantallaFinVuelta`: mi tablero marcado + conteo); gancho `usarSeleccionLanzamiento` (mi carta → la suya; si solo hay una suya, lanza directo). `CasillaTablero` muestra círculo y estrella.
  - Probado: script con 3 clientes (permisos, carta de otra ronda, lanzar durante votación, estrella, círculo sin estrella, empate + desempate, saltos de turno, resumen, fin) + navegador con bots (duelo, votar, ¡ESTRELLA!, ¡NOPE!, cartas con círculo ocultas en turnos siguientes, resumen y fin de partida).
- 2026-12-12: **Etapa 6 completa (puntaje y marcador).**
  - Regla: círculo 1 + estrella 2 (ACUMULABLE: casilla con estrella = 3) + 3 en raya 3 por cada línea (fila, columna o diagonal con las 3 casillas con círculo; una casilla puede estar en varias líneas). Valores leídos de la configuración del admin al iniciar la partida (`partida.valoresPuntaje`, fijos durante la partida).
  - Servidor `tresEnMente/puntaje/`: `calcularPuntaje` (`puntajeTablero` → { circulos, estrellas, lineas, total }), `anotarPuntajes` (al terminar la revelación suma al `partida.marcador` acumulado), `vistaResultados` (en etapas `resumen`/`fin`: tableros de todos, puntajes de la vuelta, marcador, puntos por vuelta). El historial guarda también los puntajes de cada vuelta.
  - Cliente: utilidades `ordenarMarcador` (empatados comparten posición) y `nombrarGanadores` ("¡Gana X!", "¡Empate: A y B!", nada si nadie sumó); animación `animarConteo`; moléculas `DesglosePuntaje`, `FilaMarcador` (👑 al primero); organismos `TableroResultado` (tablero chico con 3 en raya en lima), `Marcador`. `PantallaResumenVuelta`: tableros de todos (el mío primero) + marcador con lo ganado en la vuelta. `PantallaFinPartida`: ganador y marcador final con detalle por vuelta. La ☆ decorativa ya no aparece en casillas no editables.
  - Probado: cálculo directo (tablero con 2 líneas = 15), script de 3 clientes (4/4/0) y navegador 2 vueltas con bots (51 con 8 líneas, acumulado 64/54/10, "¡Gana Beto!").
- 2026-12-12: **Etapa 7 (pulido visual y celular) — primera pasada completa.**
  - Revisadas en 375 px todas las pantallas (portada, sala, escritura, revelación, duelo, resumen, final). Sin desborde horizontal.
  - Arreglos: textos largos en casillas con letra más chica (> 14 caracteres, también en el tablero chico); duelo en celular con las dos cartas lado a lado y VS al medio; cartas de respuesta de ancho parejo; en el resumen, en celular, el marcador y el botón del anfitrión van antes que los tableros (`PlantillaJuego` con `lateralPrimero`); la portada ya no dice "Ronda 1" (`TarjetaConsigna` acepta `etiqueta`).
  - Juego: molécula `BotonConfirmar` (doble toque, se sacude y vuelve a la normalidad en 3 s) usada en "Cerrar ronda"; contador "x/y votaron" en el duelo; `animarConteo` deja el valor final si se interrumpe; `respetarMovimientoReducido` acelera las animaciones si el sistema pide reducir movimiento.
- 2026-12-12: **Etapa 8 preparada (despliegue): cliente en Vercel, servidor + PostgreSQL en Coolify.** Guía paso a paso en `DESPLIEGUE.md`.
  - Cliente: `configuracion/urlServidor.js` lee `VITE_URL_SERVIDOR` (vacía en desarrollo = proxy de Vite); la usan `clienteApi` y `conexionSocket`. `cliente/vercel.json` (compila con `npm run construir`, publica `dist`, reescribe todas las rutas a `index.html`). `cliente/.env.ejemplo`.
  - Servidor: `ORIGEN_CLIENTE` acepta varios dominios separados por coma y comodín (`https://palabrazo-*.vercel.app`) vía `origenPermitido.js` (Express y Socket.IO). `BD_URL` (URL completa de Coolify) opcional. `verificarEntorno.js`: en producción no arranca si `SECRETO_TOKEN` < 32 caracteres, falta `ADMIN_CLAVE` o se usa sqlite (en desarrollo solo avisa). Sin base de datos en producción → sale con error para que Coolify reinicie. Cierre ordenado con SIGTERM. `Dockerfile` (node:24-alpine, solo dependencias de producción, usuario node, HEALTHCHECK a `/api/salud`) + `.dockerignore`.
  - Probado: comodines de origen; arranque en producción rechazado con configuración insegura; servidor en 3002 que solo acepta `localhost:4173` + cliente compilado con `VITE_URL_SERVIDOR` servido en 4173 (API, socket, recarga en `/sala/CODIGO` con reconexión, CORS rechaza otro dominio); instalación `npm ci --omit=dev` arranca sin sqlite3 y usa `BD_URL`. **No probado:** construir la imagen Docker (no hay Docker en este equipo) ni el despliegue real.

- 2026-12-12: **Servidor + PostgreSQL juntos en Coolify** (decisión de la usuaria): `docker-compose.yml` en la raíz con servicios `servidor` (build `./servidor`, espera a la base sana) y `basedatos` (postgres:17-alpine, volumen `datos-postgres`, sin puertos públicos, healthcheck `pg_isready`). Variables en Coolify: `ORIGEN_CLIENTE`, `BD_CLAVE`, `ADMIN_USUARIO`, `ADMIN_CLAVE`, `SECRETO_TOKEN`. `DESPLIEGUE.md` reescrito para Build Pack "Docker Compose" + respaldos con Scheduled Task (`pg_dump`). Validada la estructura del YAML; **no probado con Docker** (no hay Docker en este equipo).

- 2026-12-12: **Rediseño de la revelación** (pedido tras la prueba real con 2 navegadores + 1 celular). Servidor (`revelacion/`): `turnosRevelacion` (fases esperando/respondiendo/votando), `volteo`, `respuestas`, `comparacion` (normalizar texto), `resultados` (marca círculo/estrella), `votacion` (cola de parecidas), `avanceRevelacion`, `vistaRevelacion` (las cartas boca abajo no envían texto). Se borró `lanzamientos.js`. Eventos: `juego:voltearCarta`, `juego:responderCarta`, `juego:cerrarRespuestas`, `juego:votar`, `juego:desempatar`, `juego:cerrarVotacion`, `juego:siguientePresentador`. Cliente: `CartaVolteable` (giro 3D CSS), `CartelTurno`, `RespuestaJugador` (¡WOW! / ¡Igual! / ¡Vale! / No vale), `MesaRevelacion`, `PanelResponder`, `ControlesRevelacion`, `DueloCoincidencia` como ventana encima; `AnuncioImpacto` con variante "estrella" (`animarEstallidoEstrellas`) y que corta a otros anuncios (`ocultarOtrosAnuncios`). Se borró `usarSeleccionLanzamiento` (la selección en dos pasos era la causa de "solo podía seleccionar una").
  - Probado por script (permisos, idéntica automática con estrella, respuesta doble, carta usada, cola de parecidas, empate y desempate, cerrar sin esperar, recorrido de las 3 rondas mostrando las palabras correctas de cada ronda) y en el navegador con bots (2 partidas: volteo, ¡WOW!, votación, panel de respuesta, "No tengo", resumen).
  - "Solo se mostraban las palabras de la primera ronda": no se reprodujo (script y navegador muestran las palabras de cada ronda). Pendiente revisar con capturas de la usuaria.
  - **No probado:** la revelación nueva en vista de celular.

- 2026-12-12: **Tutorial "¿Cómo se juega?"** en la sala de espera (decisión de la usuaria: viñetas tipo cómic, solo desde la sala de espera). Ventana encima con 8 viñetas (Anterior/Siguiente, puntos, flechas del teclado, Escape y ✕ para cerrar; el último botón dice "¡A jugar!"). Archivos: `datos/pasosTutorial.js` (textos), `ganchos/usarPasos.js`, `ganchos/usarAlternar.js`, `moleculas/VinetaTutorial`, `moleculas/IlustracionTutorial` (dibujos con piezas reales del juego: tablero chico, cartas volteables que giran solas, respuestas ¡Igual!/¿Vale?) + `tablerosEjemplo.js`, `organismos/TutorialTresEnMente`. Revisado en escritorio y celular (375 px, sin scroll horizontal).
  - Los puntos que explica (círculo 1, estrella 3, 3 en raya +3) son los valores por defecto: si se cambian en el admin, el tutorial no se entera.

- 2026-12-12: **Bordes cortados en carteles inclinados** (captura de la usuaria): `clip-path` recortaba el borde y la sombra. Cartel de turno y anuncios ahora usan `border-radius` disparejo; las explosiones ("VS" del duelo y temporizador) usan el nuevo átomo `FormaExplosion` (SVG con borde y sombra). Regla: **no usar `clip-path` en elementos con borde o sombra**.

- 2026-12-12: **Avatares con imagen** (decisiones de la usuaria: se eligen en la sala de espera; no se repiten en la sala). Las imágenes van en **`cliente/src/recursos/avatares/`** (ver `LEEME.md` ahí): `datos/catalogoAvatares.js` las toma solas con `import.meta.glob`; el id es el nombre del archivo normalizado (`utilidades/idDeArchivo.js`). Al entrar a la sala se asigna uno libre al azar (`ganchos/usarAvatarInicial.js`); se cambia tocando el propio avatar (✏️) → `SelectorAvatar` + `OpcionAvatar` (ocupados en gris con el apodo del dueño). Servidor: `jugador.avatar` (id o null), `salas/avatares.js` (solo en la sala de espera, formato `[a-z0-9_-]`, único en la sala), evento `sala:elegirAvatar`, va en `vistaSala`. El átomo `Avatar` muestra la imagen o, si no hay, la inicial de color; también sale en el cartel de turno de la revelación.
  - Probado con 12 imágenes de prueba (borradas después): asignación al azar, selector, ocupados, rechazo de repetidos y de ids inválidos, cartel con imagen y con inicial. Con la carpeta vacía la app funciona igual que antes (no aparece el ✏️).

- 2026-12-12: La usuaria subió 10 avatares (`1.webp` … `10.webp`); el catálogo ordena con orden numérico natural. **Avatares más grandes** (base 64 px, grande 96 px, fichas de ronda 48 px, marcador 44 px). En la revelación, el panel de jugadores pone **primero y en grande** (en su color, "Muestra sus cartas 🃏") a quien muestra las cartas y **chicos** a los demás (`EstadoJugadores` con `destacadoId`, `FichaJugadorRonda` variantes destacado/chico); en celular el destacado es una fila compacta porque el cartel de turno ya lo muestra en grande. El cartel de turno lleva el avatar arriba.

- 2026-12-13: **Categoría de la consigna** (decisión de la usuaria: etiqueta en la tarjeta; las escritas por jugadores dicen "De los jugadores"). Servidor: cada consigna es `{ texto, categoria }` (`categoria = { nombre, color }` del mazo, o `null`); `sortearConsignas` trae nombre y color del mazo; las vistas mandan `consigna` (texto) + `categoria`. Cliente: `TarjetaConsigna` con prop `categoria` → etiqueta "📚 Mazo" en el color del mazo (en blanco si coincide con el color de la tarjeta), al escribir y al revelar.
- 2026-12-13: **Sonidos** (decisiones de la usuaria: archivos en una carpeta, con efectos generados mientras falten; en revelación, rondas, sala/final y botones). Carpeta **`cliente/src/recursos/sonidos/`** con `LEEME.md` (12 nombres fijos: click, jugador-entra, comienza, ronda, listo, tic, voltear, coincide, nope, estrella, votacion, ganador). Código en `src/sonidos/`: `sintesis.js` (tono, ruido, melodía con Web Audio), `efectosSintetizados.js`, `contextoAudio.js`, `preferenciaSonido.js` (silencio en localStorage `palabrazo-silencio`), `reproducirSonido.js` (archivo si existe, si no el sintetizado), `momentosSala.js` (compara estado anterior/nuevo → qué sonidos). `ganchos/usarSonidosSala.js` en `PaginaSala`; `click` en el átomo `Boton`; `tic` en `Temporizador`; botón flotante 🔊/🔇 `BotonSonido` en toda la app. No suena nada al reconectar.
  - Probado: lógica de momentos con 12 casos; en el navegador con bots se registraron click, jugador-entra, comienza, ronda, listo, 10 tic, voltear, coincide, estrella, votacion y ganador; silencio corta todo. **No se puede escuchar desde aquí**: falta que la usuaria oiga los efectos generados.

### 🔧 Mejoras
- Editar texto de mazos/tarjetas en línea (hoy solo crear, activar/desactivar y borrar).
- Cambiar color/descripción de un mazo desde el panel.
- Usar migraciones de Sequelize en vez de `sync()` antes de producción.
- Las salas viven en memoria: si el servidor se reinicia se pierden. Evaluar guardar snapshot en BD.
- Validar en el servidor que los `mazoIds` existan y estén activos.
- Permitir al anfitrión expulsar jugadores.
- Si un jugador escribe justo al cerrarse la ronda, lo tecleado en los últimos 350 ms se pierde.
- Revelación: avisar a quien desempata con sonido/vibración.
- Si un jugador se va de la sala a mitad de partida, desaparece del marcador final (se arma con los jugadores presentes). Evaluar guardar apodo/color en el marcador.
- Con 10 jugadores el resumen muestra 10 tableros chicos: evaluar un selector o carrusel en móvil.
- Al editar archivos del servidor, `node --watch` lo reinicia y se pierden las salas en curso (solo afecta al desarrollo).

### 📋 Pendientes
- Cuando la usuaria esté en el equipo: comprobar PostgreSQL local, crear la base `palabrazo` y en `servidor/.env` poner `BD_DIALECTO=postgres` + sus credenciales.
- `servidor/.env` actual es de prueba (SQLite, clave admin generada al azar: verla en el propio `.env`).
- Despliegue hecho y funcionando: servidor + PostgreSQL en Coolify, cliente en Vercel. Código en https://github.com/MelodyLiss/palabrazo (rama main).
- Sonidos: la usuaria puede dejar archivos en `cliente/src/recursos/sonidos/` para reemplazar los generados.
- Nueva prueba real de la revelación (la usuaria mandará capturas) y revisar la vista de celular.
- Subir a GitHub y redesplegar (Coolify + Vercel): tutorial, arreglo de bordes y avatares.
- La usuaria subirá las imágenes de avatares a `cliente/src/recursos/avatares/` (ideal 10 o más, cuadradas 256 px).

### 🐞 Errores conocidos
- PostgreSQL local no detectado (no hay servicio ni puerto 5432 escuchando). Se trabaja con SQLite mientras tanto.
- Un mismo navegador = un mismo jugador (la sesión está en localStorage). Para probar con varios jugadores usar otro navegador, ventana de incógnito o el script de jugadores falsos.
- Si el panel del navegador de Claude está oculto, las animaciones GSAP quedan congeladas a mitad (el navegador pausa los cuadros); no es un error de la app.
- Si se instala una dependencia con Vite encendido puede aparecer "Invalid hook call"; se soluciona recargando/reiniciando Vite.
