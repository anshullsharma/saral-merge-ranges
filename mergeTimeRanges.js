/*
 * @param {Array<[number, number]>} ranges 
 * @param {number} threshold
 * @returns {Array<[number, number]>} 
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];

  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const merged = [[sorted[0][0], sorted[0][1]]];

  for (let i = 1; i < sorted.length; i++) {
    const [cS, cE] = sorted[i];
    const [lS, lE] = merged[merged.length - 1];

    if (cS <= lE + threshold) {
      merged[merged.length - 1][1] = Math.max(lE, cE);
    } else {
      merged.push([cS, cE]);
    }
  }

  return merged;
};

module.exports = { mergeTimeRanges };