FROM node:20-alpine AS builder
WORKDIR /kohli_angel_final_site
COPY package*.json ./
RUN npm install
RUN npm install --save-dev @storybook/react @storybook/react-webpack5
COPY . .
ENV DISABLE_ESLINT_PLUGIN=true
ENV TSC_COMPILE_ON_ERROR=true
RUN npm run build

FROM nginx:alpine
COPY --from=builder /kohli_angel_final_site/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5575
CMD ["nginx", "-g", "daemon off;"]