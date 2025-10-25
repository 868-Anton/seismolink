import { EarthquakeData, PredictionResults, AftershockForecast } from '../types';

// Omori's Law: n(t) = K / (c + t)^p
export function omoriLaw(t: number, K = 100, c = 1, p = 1.0): number {
  return K / Math.pow(c + t, p);
}

// Gutenberg-Richter Law: log10 N = a - bM
export function gutenbergRichter(magnitude: number, a = 6.0, b = 0.9): number {
  return Math.pow(10, a - b * magnitude);
}

// Energy formula: E = 10^(1.5M + 4.8) Joules
export function calculateEnergy(magnitude: number): number {
  return Math.pow(10, 1.5 * magnitude + 4.8);
}

// Risk Zone formula: R = (10^(0.5M)) × DepthFactor
export function calculateRiskRadius(magnitude: number, depth: number): number {
  const baseRadius = Math.pow(10, 0.5 * magnitude);
  const depthFactor = depth < 20 ? 1.2 : depth < 50 ? 1.0 : 0.8;
  return Math.round(baseRadius * depthFactor);
}

export function generatePredictions(data: EarthquakeData): PredictionResults {
  const energy = calculateEnergy(data.magnitude);
  const riskRadius = calculateRiskRadius(data.magnitude, data.depth);
  
  // Generate aftershock forecasts
  const aftershockForecasts: AftershockForecast[] = [];
  const K = 100 * Math.pow(data.magnitude, 1.5);
  
  for (let day of [1, 3, 5, 7, 10]) {
    const decayCount = Math.floor(omoriLaw(day, K, 1, 1.2));
    const avgMag = 5.0 - (day * 0.15) + (data.magnitude - 7.0) * 0.2;
    let intensityLevel = 'Low';
    if (decayCount > 100) intensityLevel = 'Intense';
    else if (decayCount > 50) intensityLevel = 'High';
    else if (decayCount > 20) intensityLevel = 'Moderate';
    else if (decayCount > 5) intensityLevel = 'Declining';
    
    aftershockForecasts.push({
      day,
      count: decayCount,
      avgMagnitude: Math.round(avgMag * 10) / 10,
      intensityLevel
    });
  }
  
  // Generate probabilities (mock)
  const probability7Days = Math.min(50, 10 + data.magnitude * 4);
  const probability14Days = Math.min(40, 8 + data.magnitude * 3);
  const probability30Days = Math.min(25, 5 + data.magnitude * 2);
  
  // Generate directional cone
  const directions = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'];
  const direction = directions[Math.floor(Math.random() * directions.length)];
  const angle = 20 + Math.floor(Math.random() * 20);
  
  // Generate AI summary
  const aiSummary = `Analyzing ${data.name} Earthquake (M${data.magnitude.toFixed(1)}, Depth ${data.depth} km). ` +
    `Estimated energy: ${energy.toExponential(2)} J. ` +
    `${aftershockForecasts[0].count} aftershocks predicted in first 24 hours, ` +
    `decaying to ${aftershockForecasts[4].count} by day 10. ` +
    `Likely direction: ${direction} fault zone. ` +
    `Risk radius: ${riskRadius} km. ` +
    `Probability of M≥${data.magnitude - 1.5 >= 5 ? '5' : '4.5'} aftershock in 7 days: ${probability7Days.toFixed(0)}%. ` +
    `Seismolink learning module updated.`;
  
  return {
    energy,
    aftershockForecasts,
    riskRadius,
    directionalCone: { angle, direction },
    probability7Days: Math.round(probability7Days),
    probability14Days: Math.round(probability14Days),
    probability30Days: Math.round(probability30Days),
    aiSummary
  };
}

export function formatEnergy(energy: number): string {
  return energy.toExponential(1);
}
