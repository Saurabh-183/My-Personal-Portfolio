import type { UseInViewOptions } from "framer-motion";

export interface CardOrigin {
  x: number;
  y: number;
  rotate: number;
  scale: number;
}

/** Returns directional corner offset so grid cards fly in from the four corners and align into place. */
export function getCardOrigin(index: number, columns: 2 | 3 | 5): CardOrigin {
  if (columns === 2) {
    const isRight = index % 2 === 1;
    const isBottomHalf = Math.floor(index / 2) % 2 === 1;
    return {
      x: isRight ? 240 : -240,
      y: isBottomHalf ? 170 : -170,
      rotate: isRight ? (isBottomHalf ? -11 : 11) : isBottomHalf ? 11 : -11,
      scale: 0.72,
    };
  }

  if (columns === 5) {
    const pos = index % 5;
    const isBottomRow = Math.floor(index / 5) % 2 === 1;
    const origins: CardOrigin[] = [
      { x: -230, y: isBottomRow ? 140 : -140, rotate: isBottomRow ? 10 : -10, scale: 0.74 },
      { x: -120, y: isBottomRow ? -140 : 140, rotate: isBottomRow ? -7 : 7, scale: 0.74 },
      { x: 0, y: isBottomRow ? 165 : -165, rotate: 0, scale: 0.72 },
      { x: 120, y: isBottomRow ? -140 : 140, rotate: isBottomRow ? 7 : -7, scale: 0.74 },
      { x: 230, y: isBottomRow ? 140 : -140, rotate: isBottomRow ? -10 : 10, scale: 0.74 },
    ];
    return origins[pos];
  }

  const col = index % 3;
  const row = Math.floor(index / 3);
  const fromBottom = row >= 1;

  if (col === 0) {
    return {
      x: -250,
      y: fromBottom ? 175 : -175,
      rotate: fromBottom ? 11 : -11,
      scale: 0.72,
    };
  }
  if (col === 2) {
    return {
      x: 250,
      y: fromBottom ? 175 : -175,
      rotate: fromBottom ? -11 : 11,
      scale: 0.72,
    };
  }
  // Center column sweeps in vertically from top or bottom to meet the corner cards
  return {
    x: fromBottom ? 45 : -45,
    y: fromBottom ? 210 : -210,
    rotate: fromBottom ? -4 : 4,
    scale: 0.72,
  };
}

/** Builds Framer Motion props for scroll-triggered four-corner card convergence. */
export function getCornerMotionProps(
  index: number,
  columns: 2 | 3 | 5,
  isInView: boolean,
  customOrigin?: CardOrigin,
  stagger = 0.045
) {
  const origin = customOrigin ?? getCardOrigin(index, columns);
  const hiddenState = {
    opacity: 0,
    x: origin.x,
    y: origin.y,
    rotate: origin.rotate,
    scale: origin.scale,
  };
  const visibleState = {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
  };

  return {
    initial: hiddenState,
    animate: isInView ? visibleState : hiddenState,
    transition: {
      type: "spring" as const,
      stiffness: 60,
      damping: 14,
      mass: 0.95,
      delay: isInView ? index * stagger : 0,
    },
  };
}

export const CARDS_IN_VIEW_OPTIONS: UseInViewOptions = {
  once: false,
  amount: "some",
  margin: "-60px 0px -150px 0px",
};

export const SHORT_IN_VIEW_OPTIONS: UseInViewOptions = {
  once: false,
  amount: "some",
  margin: "-40px 0px -90px 0px",
};
