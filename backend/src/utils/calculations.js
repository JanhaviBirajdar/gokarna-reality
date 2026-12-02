export const SQFT_PER_GUNTHA = 1089;

export function roundTo(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
}

export function sqFtToGuntha(areaSqFt) {
  if (!areaSqFt || Number(areaSqFt) <= 0) return 0;
  return roundTo(Number(areaSqFt) / SQFT_PER_GUNTHA, 2);
}

export function gunthaToSqFt(areaGuntha) {
  if (!areaGuntha || Number(areaGuntha) <= 0) return 0;
  return roundTo(Number(areaGuntha) * SQFT_PER_GUNTHA, 0);
}

export function enrichPropertyMetrics(doc) {
  if (!doc) return null;
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  const areaSqFt = Number(plain.areaSqFt) || 0;
  const areaGuntha = plain.areaGuntha ? Number(plain.areaGuntha) : sqFtToGuntha(areaSqFt);
  const priceOnRequest = Boolean(plain.priceOnRequest) || plain.askingPrice === null || plain.askingPrice === undefined;
  const askingPrice = priceOnRequest ? null : Number(plain.askingPrice);

  let pricePerSqFt = null;
  let pricePerGuntha = null;

  if (!priceOnRequest && askingPrice !== null && askingPrice > 0 && areaSqFt > 0) {
    pricePerSqFt = Math.round(askingPrice / areaSqFt);
    pricePerGuntha = Math.round(askingPrice / (areaSqFt / SQFT_PER_GUNTHA));
  }

  return {
    ...plain,
    id: plain._id ? String(plain._id) : plain.id || plain.propertyId,
    areaSqFt,
    areaGuntha,
    priceOnRequest,
    askingPrice,
    calculatedMetrics: {
      pricePerSqFt,
      pricePerGuntha,
      formulaNote: 'Calculated from asking price and plot area (1 Guntha = 1,089 sq. ft.). Indicative unless price and area are verified.',
    },
  };
}

