# Usar servidor web nginx leve
FROM nginx:alpine

# Copiar todos os arquivos HTML/CSS/JS para a pasta do nginx
COPY . /usr/share/nginx/html

# Expor a porta 80
EXPOSE 80

# Iniciar o nginx
CMD ["nginx", "-g", "daemon off;"]
