import { Module } from '@nestjs/common';
import { MqttService } from './mqtt.service';
import { MqttClientController } from './mqtt-client.controller';
import { MqttSubscriptionsController } from './mqtt-subscriptions.controller';
import { MqttDebugController } from './mqtt-debug.controller';

@Module({
  imports: [],
  controllers: [
    MqttClientController,
    MqttSubscriptionsController,
    MqttDebugController,
  ],
  providers: [MqttService],
  exports: [MqttService],
})
export class MqttModule {}
