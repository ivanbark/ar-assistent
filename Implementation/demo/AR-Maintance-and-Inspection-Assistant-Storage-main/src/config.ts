import dotenv from "dotenv";

dotenv.config();

export const mqttBrokerUrl = `mqtt://${process.env.MQTT_HOST_IP}:1883`;
export const mqttTopic = "#"; // hardcoded
export const hostPort = process.env.HOST_PORT;
