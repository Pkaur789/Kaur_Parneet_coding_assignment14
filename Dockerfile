# Build the optimized Create React App application.
FROM node:22-alpine AS build
WORKDIR /Kaur_Parneet_final_site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Serve only the production build, not the development server.
FROM nginx:1.27-alpine
WORKDIR /Kaur_Parneet_final_site
COPY --from=build /Kaur_Parneet_final_site/build ./
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5575
CMD ["nginx", "-g", "daemon off;"]
