# Imagen del servidor de Palabrazo para Coolify.
FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production \
    PUERTO=3001

# Dependencias primero (se reutilizan si solo cambia el código).
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src

USER node
EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PUERTO}/api/salud" > /dev/null || exit 1

CMD ["node", "src/indice.js"]
