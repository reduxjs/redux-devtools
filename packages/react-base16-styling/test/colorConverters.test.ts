import type { Color } from '../src/colorConverters.js';
import { rgb2yuv, yuv2rgb } from '../src/colorConverters.js';

const colors: Color[] = [
  [0, 0, 0],
  [255, 255, 255],
  [255, 0, 0],
  [0, 255, 0],
  [0, 0, 255],
  [255, 255, 0],
  [0, 255, 255],
  [255, 0, 255],
  [18, 52, 86],
  [153, 153, 255],
];

test.each(colors)('yuv2rgb inverts rgb2yuv for rgb(%i, %i, %i)', (...rgb) => {
  const [r, g, b] = yuv2rgb(rgb2yuv(rgb));
  expect(r).toBeCloseTo(rgb[0], 0);
  expect(g).toBeCloseTo(rgb[1], 0);
  expect(b).toBeCloseTo(rgb[2], 0);
});
