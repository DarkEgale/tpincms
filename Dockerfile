FROM node:20-alpine

WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy application code
COPY . .

# Expose the port Express listens on
EXPOSE 5000

# Run as a non-root user for security
USER node

# .env must be mounted/injected at runtime (never baked into the image)
CMD ["node", "server.js"]