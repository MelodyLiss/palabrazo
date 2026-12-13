# Sonidos

Deja aquí los archivos de sonido. La app los usa **solos**, sin tocar código.
Mientras falte un archivo, ese momento suena con un efecto generado por la app.

**Formatos:** `.mp3`, `.ogg`, `.wav` o `.m4a`. Cortos (menos de 2 segundos, salvo `ganador`) y livianos (menos de 100 KB).

**El nombre del archivo indica cuándo suena** (sin importar la extensión):

| Archivo          | Cuándo suena                                          |
|------------------|-------------------------------------------------------|
| `click`          | Al tocar cualquier botón                              |
| `jugador-entra`  | Entra un jugador a la sala de espera                  |
| `comienza`       | El anfitrión comienza la partida                      |
| `ronda`          | Empieza una ronda nueva                               |
| `listo`          | Alguien marca "¡Listo!"                               |
| `tic`            | Cada segundo de los últimos 10 del temporizador       |
| `voltear`        | Se voltea una carta en la revelación                  |
| `coincide`       | Una respuesta coincide (¡Igual! / ¡Vale!)             |
| `nope`           | Una respuesta parecida no vale (¡NOPE!)               |
| `estrella`       | ¡WOW! Coincidencia en la misma casilla                |
| `votacion`       | Se abre una votación                                  |
| `ganador`        | Fin de la partida (fanfarria)                         |

Ejemplo: `estrella.mp3`. Después de agregar archivos hay que subir los cambios (git push).
