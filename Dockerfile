# Build the Vite React application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Firebase is intentionally not configured for the initial public portfolio deployment.
# Vite will build the public site with Firebase disabled; admin features can be enabled later.
RUN npm run build

# Serve static assets on Cloud Run's expected port
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
