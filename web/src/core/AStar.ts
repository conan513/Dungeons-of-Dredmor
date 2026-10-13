/**
 * AStar.ts - Dredmor Authentic A* Pathfinding Engine
 * Reverse-engineered from Dredmor-amd64:
 * - AStarSquare::getDistance (0x44e270) -> Manhattan Distance |dx| + |dy|
 * - AStarSquare::getCost (0x44cde0) -> Tile and Blocker Obstruction Checks
 * - AStarSquare::getEdgeCount & getEdge (0x44ca90 / 0x44cba0) -> 4 cardinal orthogonal edges
 * - AStarGenPath (0x44d9a0) -> Solution generation with node priority queue
 */

export interface PathNode {
  x: number;
  y: number;
  g: number;
  h: number;
  f: number;
  parent?: PathNode;
}

export type WalkabilityCheck = (x: number, y: number) => boolean;

export class AStar {
  /**
   * Authentic Manhattan distance heuristic matching Dredmor-amd64 AStarSquare::getDistance (0x44e270)
   */
  public static heuristic(x1: number, y1: number, x2: number, y2: number): number {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
  }

  /**
   * Finds full orthogonal path from (startX, startY) to (targetX, targetY).
   * Returns array of points including destination, excluding starting point.
   */
  public static findPath(
    startX: number,
    startY: number,
    targetX: number,
    targetY: number,
    isWalkable: WalkabilityCheck,
    maxIterations = 500
  ): { x: number; y: number }[] {
    if (startX === targetX && startY === targetY) {
      return [];
    }

    const openList: PathNode[] = [];
    const openMap = new Map<number, PathNode>();
    const closedSet = new Set<number>();

    // 16-bit bitpacking key: (y << 16) | x
    const makeKey = (x: number, y: number) => ((y & 0xffff) << 16) | (x & 0xffff);

    const startNode: PathNode = {
      x: startX,
      y: startY,
      g: 0,
      h: this.heuristic(startX, startY, targetX, targetY),
      f: this.heuristic(startX, startY, targetX, targetY),
    };

    openList.push(startNode);
    openMap.set(makeKey(startX, startY), startNode);

    // 4 cardinal directions matching Dredmor-amd64
    const neighbors = [
      { dx: 0, dy: -1 }, // North
      { dx: 0, dy: 1 },  // South
      { dx: -1, dy: 0 }, // West
      { dx: 1, dy: 0 },  // East
    ];

    let iterations = 0;

    while (openList.length > 0 && iterations++ < maxIterations) {
      // Find lowest F cost in openList
      let lowestIdx = 0;
      for (let i = 1; i < openList.length; i++) {
        if (openList[i].f < openList[lowestIdx].f || (openList[i].f === openList[lowestIdx].f && openList[i].h < openList[lowestIdx].h)) {
          lowestIdx = i;
        }
      }

      const current = openList.splice(lowestIdx, 1)[0];
      const currentKey = makeKey(current.x, current.y);
      openMap.delete(currentKey);
      closedSet.add(currentKey);

      // Destination reached
      if (current.x === targetX && current.y === targetY) {
        const path: { x: number; y: number }[] = [];
        let curr: PathNode | undefined = current;
        while (curr && (curr.x !== startX || curr.y !== startY)) {
          path.unshift({ x: curr.x, y: curr.y });
          curr = curr.parent;
        }
        return path;
      }

      for (const offset of neighbors) {
        const nx = current.x + offset.dx;
        const ny = current.y + offset.dy;
        const nKey = makeKey(nx, ny);

        if (closedSet.has(nKey)) continue;

        // Target cell can be reached even if occupied by player (to attack)
        const isTarget = nx === targetX && ny === targetY;
        if (!isTarget && !isWalkable(nx, ny)) {
          continue;
        }

        const tentG = current.g + 1;
        let neighborNode = openMap.get(nKey);

        if (!neighborNode) {
          const h = this.heuristic(nx, ny, targetX, targetY);
          neighborNode = {
            x: nx,
            y: ny,
            g: tentG,
            h,
            f: tentG + h,
            parent: current,
          };
          openList.push(neighborNode);
          openMap.set(nKey, neighborNode);
        } else if (tentG < neighborNode.g) {
          neighborNode.g = tentG;
          neighborNode.f = tentG + neighborNode.h;
          neighborNode.parent = current;
        }
      }
    }

    return [];
  }

  /**
   * Returns next step along path toward target, or null if no path found.
   */
  public static getNextStep(
    startX: number,
    startY: number,
    targetX: number,
    targetY: number,
    isWalkable: WalkabilityCheck
  ): { x: number; y: number } | null {
    const path = this.findPath(startX, startY, targetX, targetY, isWalkable);
    return path.length > 0 ? path[0] : null;
  }
}
