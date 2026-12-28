// Robot pixelado original de esta web (cuadrícula de 12 × 12).
// «#» cuerpo, «o» ojos, «-» boca, «.» vacío.
const SPRITE = [
  ".....##.....",
  ".....##.....",
  "..########..",
  "..#......#..",
  "..#.o..o.#..",
  "..#......#..",
  "..#..--..#..",
  "..########..",
  "....####....",
  ".##########.",
  ".#.######.#.",
  "...##..##...",
];

export function PixelRobot() {
  return (
    <svg
      className="flex-none motion-safe:animate-robot-pop"
      viewBox="0 0 12 12"
      width="72"
      height="72"
      shapeRendering="crispEdges"
      aria-hidden="true"
      data-robot=""
    >
      {SPRITE.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              className={
                cell === "o"
                  ? "origin-center fill-foreground [transform-box:fill-box] motion-safe:animate-robot-blink"
                  : cell === "-"
                    ? "fill-muted-foreground"
                    : "fill-primary"
              }
            />
          ),
        ),
      )}
    </svg>
  );
}
