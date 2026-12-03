export function calculateStackDepths(currentScroll, points, heights, offset) {
  const depths = new Array(points.length).fill(0);
  let accumulatedDepth = 0;

  for (let index = points.length - 1; index >= 0; index -= 1) {
    if (index < points.length - 1) {
      const span = Math.max(1, (heights[index] ?? 400) - offset);
      const cover = Math.min(
        1,
        Math.max(0, (currentScroll - (points[index + 1] - span)) / span)
      );
      accumulatedDepth += cover;
    }

    depths[index] = accumulatedDepth;
  }

  return depths;
}
