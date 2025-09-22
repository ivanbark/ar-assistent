import { Module } from '@nestjs/common';
import { MaintenanceController } from './maintenance.controller';
import { MaintenanceService } from './maintenance.service';
import { FuzzyModule } from '../fuzzy-core/fuzzy.module';
import { MqttModule } from '../mqtt-core/mqtt.module';

@Module({
  imports: [FuzzyModule, MqttModule],
  controllers: [MaintenanceController],
  providers: [MaintenanceService],
})
export class MaintenanceModule {}
