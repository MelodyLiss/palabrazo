# Despliegue de Palabrazo

```
Navegador ──► Vercel (cliente/: React + Vite, archivos estáticos)
    │
    └──────► Coolify, docker-compose.yml: servidor (Node + Express + Socket.IO) ──► basedatos (PostgreSQL)
```

- **Cliente** → Vercel. Le dice al navegador dónde está el servidor con `VITE_URL_SERVIDOR`.
- **Servidor + base de datos** → Coolify, juntos con `docker-compose.yml`. El servidor solo acepta conexiones de los dominios en `ORIGEN_CLIENTE`. Las tablas y los mazos iniciales se crean solos al primer arranque.

Ambos deben ir con **https** (si el cliente es https y el servidor http, el navegador bloquea la conexión).

---

## 0. Antes de empezar: el código en GitHub

Vercel y Coolify despliegan desde un repositorio Git. Ya está en https://github.com/MelodyLiss/palabrazo (rama `main`). El `.gitignore` deja fuera `node_modules`, los `.env` y los `.sqlite`.

## 1. Servidor + PostgreSQL en Coolify (todo junto, con `docker-compose.yml`)

El archivo `docker-compose.yml` de la raíz levanta dos contenedores: `servidor` (construido con `servidor/Dockerfile`) y `basedatos` (PostgreSQL 17). La base no queda expuesta a internet: solo el servidor la ve. Sus datos viven en el volumen `datos-postgres`, así que sobreviven a los redespliegues.

1. **+ New → Application → (tu repositorio de GitHub)**, rama `main`.
2. **Build Pack**: `Docker Compose`. Base Directory: `/`. Docker Compose Location: `/docker-compose.yml`.
3. Coolify muestra los dos servicios. En **servidor → Domains** pon el dominio de la API con el puerto interno, ej.: `https://api.tudominio.com:3001` (Coolify publica https://api.tudominio.com y redirige al 3001). A `basedatos` **no** le pongas dominio.
4. **Environment Variables** (Coolify las detecta del archivo):
   | Variable | Valor |
   |---|---|
   | `ORIGEN_CLIENTE` | el dominio de Vercel (paso 2). Varios separados por coma. Comodín para vistas previas: `https://palabrazo-*.vercel.app` |
   | `BD_CLAVE` | clave de PostgreSQL, larga y al azar |
   | `ADMIN_USUARIO` | usuario del panel admin (si la dejas vacía: `admin`) |
   | `ADMIN_CLAVE` | clave larga para el panel admin |
   | `SECRETO_TOKEN` | 32+ caracteres al azar |

   Para generar claves al azar (en tu equipo, una vez por cada una):
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   > `ORIGEN_CLIENTE` es obligatoria y el dominio de Vercel aún no existe: pon uno provisorio (ej.: `https://palabrazo.vercel.app`) y corrígelo en el paso 2.
   >
   > `BD_CLAVE` se fija la **primera vez** que se crea la base. Si después la cambias en Coolify, PostgreSQL seguirá con la anterior: guárdala bien desde el principio.
5. **Deploy**. Primero arranca la base; el servidor espera a que esté lista. En los registros del servidor debe aparecer `🟢 Base de datos lista (postgres)` y `💥 Palabrazo servidor en el puerto 3001`.
6. Comprueba en el navegador: `https://api.tudominio.com/api/salud` → `{"servidor":true,"baseDatos":true,"dialecto":"postgres"}`.

Si falta alguna variable obligatoria, Coolify o el servidor no arrancan y el registro dice cuál (es a propósito, para no quedar inseguro).

### Respaldos de la base

Al ir dentro del compose, Coolify no la trata como "Database" y no ofrece su botón de respaldos. Opción simple: en la aplicación, **Scheduled Tasks → + Add**, contenedor `basedatos`, frecuencia diaria (`0 4 * * *`) y el comando:
```
sh -c 'pg_dump -U palabrazo palabrazo > /var/lib/postgresql/data/respaldo-$(date +%u).sql'
```
Guarda un respaldo por día de la semana (se van reemplazando) dentro del mismo volumen. Para tenerlos fuera del servidor, descárgalos de vez en cuando.

## 2. Cliente en Vercel

1. **Add New → Project → (tu repositorio)**.
2. **Root Directory**: `cliente`. Vercel detecta Vite y usa `cliente/vercel.json` (compila con `npm run construir`, publica `dist/` y hace que `/sala/CODIGO` y `/admin` funcionen al recargar).
3. **Environment Variables**: `VITE_URL_SERVIDOR` = `https://api.tudominio.com` (sin `/` al final).
4. **Deploy**. Copia el dominio que te da Vercel (ej.: `https://palabrazo.vercel.app`).
5. Vuelve a Coolify, ponlo en `ORIGEN_CLIENTE` y haz **Redeploy**.

> Si cambias `VITE_URL_SERVIDOR`, hay que volver a desplegar en Vercel: el valor se fija al compilar.

## 3. Comprobación final

- Abre el dominio de Vercel, crea una sala y únete desde otro dispositivo con el código.
- Recarga la página dentro de la sala: debe volver a tu tablero.
- Entra a `/admin` con `ADMIN_USUARIO` / `ADMIN_CLAVE`.

## Cosas a saber

- **Las salas viven en la memoria del servidor**: cada despliegue nuevo del servidor termina las partidas en curso. Despliega cuando nadie esté jugando.
- **Una sola instancia** del servidor (no escalar a varias réplicas): las salas no se comparten entre instancias.
- Los mazos y tarjetas sí quedan guardados en PostgreSQL.
- Problemas típicos:
  - *"Sin respuesta del servidor" / no conecta* → revisa que `ORIGEN_CLIENTE` tenga exactamente el dominio de Vercel (con `https://`, sin `/` final) y que `VITE_URL_SERVIDOR` apunte al dominio de Coolify.
  - *El servidor se reinicia una y otra vez* → mira el registro: falta una variable o la base no arrancó (revisa los registros de `basedatos`).
