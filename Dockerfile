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

# Copy our custom Nginx config (handles React Router's client-side routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
