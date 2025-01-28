# Stage 1: Install dependencies and build the app
FROM node:22-slim AS builder

# Set working directory
WORKDIR /app

# Set environment variables for Next.js
ENV NEXT_PUBLIC_LEAP_API_URL=https://api.acadally.com/
ENV NEXT_PUBLIC_ONBOARDING_API_URL=https://api.acadally.com/
ENV NEXT_PUBLIC_STUDENT_API_URL=https://api.acadally.com/studentapis

# Copy package files and install dependencies
COPY package.json package-lock.json ./

# Clean up and install dependencies
RUN npm install --only=production && npm cache clean --force

# Install sharp explicitly (optimized for the platform)
RUN npm install sharp

# Copy the rest of the application code
COPY . .

# Build the Next.js app with memory limit
RUN node --max-old-space-size=2048 ./node_modules/.bin/next build

# Stage 2: Serve the app using a lightweight image
FROM node:22-slim

# Set working directory
WORKDIR /app

# Copy necessary files from the builder stage
COPY --from=builder /app/package.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# Expose the port the app will run on
EXPOSE 3000

# Start the application
CMD ["npm", "start"]