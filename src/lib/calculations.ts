import { EarthquakeInput, AftershockPoint, AnalysisResult } from './types';

/**
 * THEORETICAL SIMULATIONS ONLY - These calculations are for educational purposes.
 * This is NOT real seismic forecasting. This app is for educational/demonstration purposes only.
 */

/**
 * Fake energy calculation - returns formatted Joule estimate based on magnitude
 * Theoretical formula: E = 10^(1.5M + 4.8) Joules
 */
export function fakeEnergy(magnitude: number): string {
  const exponent = 1.5 * magnitude + 4.8;
  const energyValue = Math.pow(10, exponent);
  return energyValue.toExponential(1) + ' J';
}

/**
 * Fake aftershock forecast generation based on magnitude
 * Generates theoretical decay pattern following Omori's Law
 */
export function fakeAftershockForecast(magnitude: number): AftershockPoint[] {
  // Base decay parameters - scaled by magnitude
  const baseCount = Math.floor(50 * Math.pow(magnitude, 2));
  const avgMagBase = magnitude * 0.7;
  
  const intensities = [
    magnitude > 8 ? 'Intense' : 'High',
    'Declining',
    'Moderate',
    'Low',
    'Minimal'
  ];
  
  return [1, 3, 5, 7, 10].map((day, i) => ({
    day,
    count: Math.floor(baseCount / (day * 1.5)),
    avgMagnitude: Math.round((avgMagBase - day * 0.2) * 10) / 10,
    intensityLevel: intensities[i]
  }));
}

/**
 * Mock direction generator
 */
function generateDirection(): string {
  const directions = ['North', 'Northwest', 'West', 'Southwest', 'South', 'Southeast', 'East', 'Northeast'];
  const direction = directions[Math.floor(Math.random() * directions.length)];
  const angle = 20 + Math.floor(Math.random() * 21); // 20-40 degrees
  return `Likely direction: ${direction} fault zone. Spread ±${angle}°`;
}

/**
 * Mock AI confidence calculation based on magnitude
 */
function calculateConfidence(magnitude: number, days: number): number {
  const baseConfidence = magnitude * 4;
  const timeDecay = days / 7;
  const confidence = Math.min(50, baseConfidence - (timeDecay * 5));
  return Math.max(5, Math.round(confidence));
}

/**
 * Generate AI summary in the specified voice and structure
 */
function generateSummary(
  input: EarthquakeInput,
  energy: string,
  forecast: AftershockPoint[],
  radius: number,
  direction: string,
  confidence7d: number
): string {
  const name = input.eventName || `Earthquake Event`;
  const mag = input.magnitude;
  const depth = input.depth;
  const day1Count = forecast[0].count;
  const day10Count = forecast[4].count;
  const threshold = mag - 1.5 >= 5 ? '5' : '4.5';
  
  return `Analyzing ${name} Earthquake (M${mag}, Depth ${depth} km). Estimated energy: ${energy}. ${day1Count} aftershocks predicted in first 24 hours, decaying to ${day10Count} by day 10. ${direction} Risk radius: ${radius} km. Probability of M≥${threshold} aftershock in 7 days: ${confidence7d}%. Seismolink learning module updated.`;
}

/**
 * Analyze earthquake event with mock calculations
 * THEORETICAL SIMULATION - NOT FOR REAL EMERGENCY RESPONSE
 */
export function analyzeEvent(input: EarthquakeInput): AnalysisResult {
  const energyJoules = fakeEnergy(input.magnitude);
  const riskRadiusKm = Math.round(100 + (input.magnitude * 20) - (input.depth * 2));
  const directionText = generateDirection();
  
  const aiConfidence7d = calculateConfidence(input.magnitude, 7);
  const aiConfidence14d = calculateConfidence(input.magnitude, 14);
  const aiConfidence30d = calculateConfidence(input.magnitude, 30);
  
  const aftershockForecast = fakeAftershockForecast(input.magnitude);
  const summary = generateSummary(
    input,
    energyJoules,
    aftershockForecast,
    riskRadiusKm,
    directionText,
    aiConfidence7d
  );
  
  return {
    energyJoules,
    riskRadiusKm,
    directionText,
    aiConfidence7d,
    aiConfidence14d,
    aiConfidence30d,
    summary,
    aftershockForecast
  };
}
