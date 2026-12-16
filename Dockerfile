# Stage 1: Build Angular Application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Stage 2: Serve Application
FROM nginx:alpine

COPY --from=build /app/dist/civil-engineer-portfolio/browser /usr/share/nginx/html
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
