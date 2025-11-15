# Multi-stage Dockerfile for Next.js (standalone output)
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Install deps first (better layer caching)
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund

# Copy source
COPY . .

# Build the app
RUN npm run build

# Runtime stage
FROM node:20-alpine AS runner
WORKDIR /app

# Set production env
ENV NODE_ENV=production

# Copy standalone output and public assets
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Expose Next.js port
EXPOSE 3000

# Default runtime envs (override at run time)
ENV PORT=3000

# Start the server
CMD ["node", "server.js"]
