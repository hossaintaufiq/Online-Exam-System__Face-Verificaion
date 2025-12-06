/**
 * Calculate Euclidean distance between two face descriptors
 * @param {Array} descriptor1 - First face descriptor array
 * @param {Array} descriptor2 - Second face descriptor array
 * @returns {number} - Euclidean distance
 */
function calculateDistance(descriptor1, descriptor2) {
  if (!descriptor1 || !descriptor2) {
    throw new Error('Descriptors are required');
  }
  if (descriptor1.length !== descriptor2.length) {
    throw new Error('Descriptors must have the same length');
  }
  return Math.sqrt(
    descriptor1.reduce((acc, val, i) => acc + Math.pow(val - descriptor2[i], 2), 0)
  );
}

/**
 * Check if two face descriptors match within tolerance
 * @param {Array} descriptor1 - First face descriptor array
 * @param {Array} descriptor2 - Second face descriptor array
 * @param {number} tolerance - Maximum distance for a match (default: 0.4)
 * @returns {boolean} - True if descriptors match
 */
function isFaceMatch(descriptor1, descriptor2, tolerance = 0.4) {
  try {
    const distance = calculateDistance(descriptor1, descriptor2);
    return distance < tolerance;
  } catch (error) {
    console.error('Error in face matching:', error);
    return false;
  }
}

module.exports = {
  calculateDistance,
  isFaceMatch
};

