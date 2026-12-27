import styles from "./PixelRobot.module.css";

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
      className={styles.robot}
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
                  ? styles.eye
                  : cell === "-"
                    ? styles.mouth
                    : styles.body
              }
            />
          ),
        ),
      )}
    </svg>
  );
}
