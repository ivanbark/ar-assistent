import { GraphNodeId, PathType, NearestReturnType } from '../navigation.entity';

export class NavigationQueryDto {
  from: GraphNodeId;
  to: GraphNodeId;
  type: PathType = PathType.SHALLOW;
}

export class NearestNodeQueryDto {
  x: number;
  y: number;
  z: number;
  yThreshold?: number;
  returnType?: NearestReturnType = NearestReturnType.SHALLOW;
}
