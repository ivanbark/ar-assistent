import { Module } from '@nestjs/common';
import { TimeseriesService } from './timeseries.service';
import { TimeseriesController } from './timeseries.controller';

@Module({
  controllers: [TimeseriesController],
  providers: [TimeseriesService],
})
export class TimeseriesModule {}
