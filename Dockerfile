#Usamos node js como base
FROM node:18
#Direccion del contenedor de trabajo
WORKDIR /app
#instalamos dependencias
COPY package*.json ./
RUN npm install

COPY . .
#exponemos el puerto
EXPOSE 3000
#comando de arranque
CMD ["node", "index.js"]

