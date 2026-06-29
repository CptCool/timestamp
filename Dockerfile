FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html impressum.html styles.css app.js favicon.svg /usr/share/nginx/html/

EXPOSE 80
