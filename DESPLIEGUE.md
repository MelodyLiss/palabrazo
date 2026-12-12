# Despliegue de Palabrazo

```
Navegador ──► Vercel (cliente/: React + Vite, archivos estáticos)
    │
    └──────► Coolify (servidor/: Node + Express + Socket.IO, Docker) ──► PostgreSQL (Coolify)
```

- **Cliente** → Vercel. Le dice al navegador dónde está el servidor con `VITE_URL_SERVIDOR`.
- **Servidor** → Coolify con el `servidor/Dockerfile`. Solo acepta conexiones de los dominios en `ORIGEN_CLIENTE`.
- **Base de datos** → PostgreSQL creado en Coolify. Las tablas y los mazos iniciales se crean solos al primer arranque.

Ambos deben ir con **https** (si el cliente es https y el servidor http, el navegador bloquea la conexión).

---

## 0. Antes de empezar: el código en GitHub

Vercel y Coolify despliegan desde un repositorio Git. Sube la carpeta `palabras/` completa (el `.gitignore` ya deja fuera `node_modules`, `.env` y los `.sqlite`).

## 1. PostgreSQL en Coolify

1. En tu proyecto de Coolify: **+ New → Database → PostgreSQL**.
2. Nombre de la base: `palabrazo`. Guarda y arráncala.
3. Copia la **Postgres URL (internal)**: algo como `postgres://usuario:clave@nombre-del-servicio:5432/palabrazo`. La usarás como `BD_URL`.

## 2. Servidor en Coolify

1. **+ New → Application → (tu repositorio de GitHub)**.
2. Configuración:
   | Campo | Valor |
   |---|---|
   | Build Pack | `Dockerfile` |
   | Base Directory | `/servidor` |
   | Ports Exposes | `3001` |
   | Domains | el que quieras para la API, ej.: `https://api.tudominio.com` |
   | Health Check Path | `/api/salud` |
3. **Environment Variables**:
   | Variable | Valor |
   |---|---|
   | `BD_URL` | la URL interna del paso 1 |
   | `ORIGEN_CLIENTE` | el dominio de Vercel (paso 3). Varios separados por coma. Comodín para vistas previas: `https://palabrazo-*.vercel.app` |
   | `ADMIN_USUARIO` | el usuario del panel admin |
   | `ADMIN_CLAVE` | una clave larga para el panel admin |
   | `SECRETO_TOKEN` | 32+ caracteres al azar (ver abajo) |

   Para generar el secreto (en tu equipo):
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
4. **Deploy**. En los registros debe aparecer `🟢 Base de datos lista (postgres)` y `💥 Palabrazo servidor en el puerto 3001`.
5. Comprueba en el navegador: `https://api.tudominio.com/api/salud` → `{"servidor":true,"baseDatos":true,"dialecto":"postgres"}`.

Si falta alguna variable importante, el servidor **no arranca** y el registro dice cuál (es a propósito, para no quedar inseguro).

## 3. Cliente en Vercel

1. **Add New → Project → (tu repositorio)**.
2. **Root Directory**: `cliente`. Vercel detecta Vite y usa `cliente/vercel.json` (compila con `npm run construir`, publica `dist/` y hace que `/sala/CODIGO` y `/admin` funcionen al recargar).
3. **Environment Variables**: `VITE_URL_SERVIDOR` = `https://api.tudominio.com` (sin `/` al final).
4. **Deploy**. Copia el dominio que te da Vercel (ej.: `https://palabrazo.vercel.app`).
5. Vuelve a Coolify, ponlo en `ORIGEN_CLIENTE` y **redeploy** del servidor.

> Si cambias `VITE_URL_SERVIDOR`, hay que volver a desplegar en Vercel: el valor se fija al compilar.

## 4. Comprobación final

- Abre el dominio de Vercel, crea una sala y únete desde otro dispositivo con el código.
- Recarga la página dentro de la sala: debe volver a tu tablero.
- Entra a `/admin` con `ADMIN_USUARIO` / `ADMIN_CLAVE`.

## Cosas a saber

- **Las salas viven en la memoria del servidor**: cada despliegue nuevo del servidor termina las partidas en curso. Despliega cuando nadie esté jugando.
- **Una sola instancia** del servidor (no escalar a varias réplicas): las salas no se comparten entre instancias.
- Los mazos y tarjetas sí quedan guardados en PostgreSQL.
- Problemas típicos:
  - *"Sin respuesta del servidor" / no conecta* → revisa que `ORIGEN_CLIENTE` tenga exactamente el dominio de Vercel (con `https://`, sin `/` final) y que `VITE_URL_SERVIDOR` apunte al dominio de Coolify.
  - *El servidor se reinicia una y otra vez* → mira el registro: falta una variable o `BD_URL` no es la interna.
