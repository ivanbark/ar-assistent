FROM node:slim

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . . 

EXPOSE 3000

ENV MQTT_URL=mqtt://localhost:1883
ENV MQTT_TOPIC=Temperature
ENV MACHINE_ID=1


CMD ["npm", "start"]
