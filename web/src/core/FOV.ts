/**
 * Field of View (FOV) calculation using symmetric raycasting/shadowcasting
 * Mirrors Dungeons of Dredmor's vis.cpp Line of Sight and visibility checks.
 */

export class FOV {
  public static calculate(
    originX: number,
    originY: number,
    radius: number,
    isOpaque: (x: number, y: number) => boolean,
    setVisible: (x: number, y: number) => void
  ): void {
    setVisible(originX, originY);

    // Raycast in full 360 degree sweep with dense angular step
    const stepAngle = 0.02; // ~314 rays
    for (let angle = 0; angle < Math.PI * 2; angle += stepAngle) {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      let x = originX + 0.5;
      let y = originY + 0.5;

      for (let r = 0; r < radius; r += 0.4) {
        x += cos * 0.4;
        y += sin * 0.4;

        const tileX = Math.floor(x);
        const tileY = Math.floor(y);

        setVisible(tileX, tileY);

        if (isOpaque(tileX, tileY)) {
          break; // Wall blocks view
        }
      }
    }
  }
}
