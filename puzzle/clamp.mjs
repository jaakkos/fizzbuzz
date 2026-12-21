export function clamp(value, min, max) {
  if (min > max) {
    throw new RangeError('min must not be greater than max');
  }
  if (value < min) return min;
  if (value > max) return max;
  return value;
}
