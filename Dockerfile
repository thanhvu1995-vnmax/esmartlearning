FROM node:20-alpine

WORKDIR /app

# Install CA certificates and curl, then fetch AWS RDS global SSL bundle
RUN apk add --no-cache ca-certificates curl \
  && mkdir -p /app/certs \
  && curl -fsSL https://truststore.pki.rds.amazonaws.com/global/global-bundle.pem -o /app/certs/rds-global-bundle.pem \
  && chmod 0644 /app/certs/rds-global-bundle.pem || true

# Install production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source
COPY server.js ./
COPY db ./db
COPY data ./data
COPY public ./public

RUN chown -R node:node /app
USER node

ENV NODE_ENV=production \
    PORT=3000 \
    DB_SSL_CA=/app/certs/rds-global-bundle.pem

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
