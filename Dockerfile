# Stage 1: Install dependencies and build the app
FROM node:22-alpine AS builder

# Set working directory
WORKDIR /app

ARG NEXT_PUBLIC_LEAP_API_URL
ENV NEXT_PUBLIC_LEAP_API_URL=${NEXT_PUBLIC_LEAP_API_URL}

ARG NEXT_PUBLIC_ONBOARDING_API_URL
ENV NEXT_PUBLIC_ONBOARDING_API_URL=${NEXT_PUBLIC_ONBOARDING_API_URL}

ARG NEXT_PUBLIC_STUDENT_API_URL
ENV NEXT_PUBLIC_STUDENT_API_URL=${NEXT_PUBLIC_STUDENT_API_URL}

# Copy package files and install dependencies
COPY package.json package-lock.json ./

RUN rm -rf node_modules .cache
RUN npm install
RUN npm i sharp
#COPY ./node_modules ./node_modules

# Copy the rest of the application
COPY . .

# Build the Next.js app
RUN npm run build

# Stage 2: Serve the app using a lightweight image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy only necessary files from the builder
COPY --from=builder /app/package.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY .env.local /app/.env.local

# Expose the port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
