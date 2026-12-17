# Stage 1: Build the Vite React application
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies first for better layer caching
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source
COPY . .

# Vite bakes VITE_* env vars into the static bundle at build time
ARG VITE_WHATSAPP_COMMUNITY_URL
ARG VITE_INSTAGRAM_URL
ARG VITE_ARENA_LOCATION_COORDS
ARG VITE_ARENA_ADDRESS

ENV VITE_WHATSAPP_COMMUNITY_URL=${VITE_WHATSAPP_COMMUNITY_URL}
ENV VITE_INSTAGRAM_URL=${VITE_INSTAGRAM_URL}
ENV VITE_ARENA_LOCATION_COORDS=${VITE_ARENA_LOCATION_COORDS}
ENV VITE_ARENA_ADDRESS=${VITE_ARENA_ADDRESS}

RUN npm run build

# Stage 2: Serve static assets with lightweight Nginx
FROM nginx:1.27-alpine AS runner

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
