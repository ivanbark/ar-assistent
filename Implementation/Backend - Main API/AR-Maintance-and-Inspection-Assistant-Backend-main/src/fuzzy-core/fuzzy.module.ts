import { Module } from '@nestjs/common';
import { FuzzyService } from './fuzzy.service';

@Module({
  providers: [FuzzyService],
  exports: [FuzzyService],
})
export class FuzzyModule {}
