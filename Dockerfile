# syntax=docker/dockerfile:1

# Stage 1: Install dependencies
FROM node:22-slim AS deps
WORKDIR /app
COPY --link package.json package-lock.json ./
# Private registries: docker buildx build --secret id=npmrc,src=<path-to-.npmrc> .
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc,required=false \
    npm ci

# Stage 2: Development (used by compose with target: dev)
FROM deps AS dev
COPY --link . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

# Stage 3: Build
FROM deps AS build
COPY --link . .
RUN npm run build

# Stage 4: Production
FROM node:22-slim AS production
WORKDIR /app

# Create non-root user
RUN groupadd --system appgroup && useradd --system --gid appgroup appuser

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000

# Copy only what is needed to run (Next.js standalone output)
COPY --from=build --chown=appuser:appgroup /app/.next/standalone ./
COPY --from=build --chown=appuser:appgroup /app/.next/static ./.next/static
COPY --from=build --chown=appuser:appgroup /app/public ./public

USER appuser

EXPOSE 3000

CMD ["node", "server.js"]
