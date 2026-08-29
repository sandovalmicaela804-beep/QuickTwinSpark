# =========================================================
# QUICKTWINSPARK
# DOCKERFILE DEL FRONTEND
# =========================================================
# Imagen base de Nginx
FROM nginx:alpine
# Eliminar la configuración por defecto de Nginx
RUN rm -rf /usr/share/nginx/html/*
# Copiar el frontend al directorio público de Nginx
COPY . /usr/share/nginx/html/
# Exponer el puerto HTTP
EXPOSE 80
# Ejecutar Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]

