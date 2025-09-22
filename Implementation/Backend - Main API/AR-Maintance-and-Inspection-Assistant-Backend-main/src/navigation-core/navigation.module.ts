import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NavigationController } from './navigation.controller';
import { NavigationService } from './navigation.service';
import { GraphService } from './graph.service';
import { PathfindService } from './pathfind.service';

@Module({
  controllers: [NavigationController],
  providers: [NavigationService, GraphService, PathfindService, PrismaService],
})
export class NavigationModule {}
