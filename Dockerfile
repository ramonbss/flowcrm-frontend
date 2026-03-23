# =============================================
# frontend/Dockerfile — Multi-Stage Build
# =============================================

# --- Stage 1: Build ---
# "builder" uses a full Node image to install deps and compile the Vite app.
# This stage is DISCARDED after the build, so node_modules never end up in production.
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies first (cached layer - only re-runs if package.json changes)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source code and build the static files
COPY . .
RUN npm run build


# --- Stage 2: Serve ---
# "runner" uses a tiny nginx image. We only copy the built /dist folder from Stage 1.
# The final image is ~25MB instead of ~500MB.
FROM nginx:1.27-alpine AS runner

# Copy Vite's output (the compiled static app) into Nginx's public folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy our nginx config as a TEMPLATE — ${NGINX_BACKEND_URL} will be
# substituted at container startup, not at build time.
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Default backend URL — works with Docker Compose service name.
# Override at runtime: docker run -e NGINX_BACKEND_URL=myhost:8000 ...
ENV NGINX_BACKEND_URL=backend:8000

EXPOSE 80

# envsubst replaces ${NGINX_BACKEND_URL} in the template and writes the real
# config, then starts Nginx in the foreground.
CMD ["sh", "-c", "envsubst '${NGINX_BACKEND_URL}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
