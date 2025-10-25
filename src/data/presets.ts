import { EarthquakeData, AftershockForecast, PredictionResults } from '../types';

export const presetEarthquakes: EarthquakeData[] = [
  {
    id: 'haiti-2010',
    name: 'Haiti 2010',
    magnitude: 7.0,
    depth: 13,
    latitude: 18.457,
    longitude: -72.533,
    dateTime: '2010-01-12T21:53:00Z',
    energy: 2.0e15
  },
  {
    id: 'japan-2011',
    name: 'Japan (Tohoku) 2011',
    magnitude: 9.1,
    depth: 29,
    latitude: 38.297,
    longitude: 142.373,
    dateTime: '2011-03-11T05:46:00Z',
    energy: 1.99e18
  },
  {
    id: 'turkey-syria-2023',
    name: 'Turkey–Syria 2023',
    magnitude: 7.8,
    depth: 17,
    latitude: 37.166,
    longitude: 37.032,
    dateTime: '2023-02-06T01:17:00Z',
    energy: 7.1e16
  }
];

export const haitiForecast: AftershockForecast[] = [
  { day: 1, count: 45, avgMagnitude: 5.1, intensityLevel: 'High' },
  { day: 3, count: 20, avgMagnitude: 4.8, intensityLevel: 'Declining' },
  { day: 5, count: 10, avgMagnitude: 4.3, intensityLevel: 'Moderate' },
  { day: 7, count: 6, avgMagnitude: 3.9, intensityLevel: 'Low' },
  { day: 10, count: 3, avgMagnitude: 3.5, intensityLevel: 'Minimal' }
];

export const japanForecast: AftershockForecast[] = [
  { day: 1, count: 300, avgMagnitude: 6.1, intensityLevel: 'Intense' },
  { day: 3, count: 180, avgMagnitude: 5.6, intensityLevel: 'Gradual decay' },
  { day: 5, count: 90, avgMagnitude: 5.0, intensityLevel: 'Moderate' },
  { day: 7, count: 45, avgMagnitude: 4.7, intensityLevel: 'Decline' },
  { day: 10, count: 25, avgMagnitude: 4.2, intensityLevel: 'Stable' }
];

export const turkeySyriaForecast: AftershockForecast[] = [
  { day: 1, count: 70, avgMagnitude: 5.4, intensityLevel: 'Strong' },
  { day: 3, count: 35, avgMagnitude: 4.9, intensityLevel: 'Decline' },
  { day: 5, count: 20, avgMagnitude: 4.5, intensityLevel: 'Moderate' },
  { day: 7, count: 10, avgMagnitude: 4.1, intensityLevel: 'Low' },
  { day: 10, count: 5, avgMagnitude: 3.8, intensityLevel: 'Minimal' }
];

export const presetResults: Record<string, PredictionResults> = {
  'haiti-2010': {
    energy: 2.0e15,
    aftershockForecasts: haitiForecast,
    riskRadius: 140,
    directionalCone: { angle: 30, direction: 'Northwest' },
    probability7Days: 18,
    probability14Days: 12,
    probability30Days: 7,
    aiSummary: 'Analyzing Haiti 2010 Earthquake (M7.0, Depth 13 km). Estimated energy: 2.0×10^15 J. 45 aftershocks predicted in first 24 hours, decaying to 3 by day 10. Likely direction: Northwest fault zone. Risk radius: 140 km. Probability of M≥5 aftershock in 7 days: 18%. Seismolink learning module updated.'
  },
  'japan-2011': {
    energy: 1.99e18,
    aftershockForecasts: japanForecast,
    riskRadius: 450,
    directionalCone: { angle: 25, direction: 'East' },
    probability7Days: 42,
    probability14Days: 35,
    probability30Days: 22,
    aiSummary: 'Analyzing Japan (Tohoku) 2011 Earthquake (M9.1, Depth 29 km). Estimated energy: 1.99×10^18 J. 300 aftershocks predicted in first 24 hours, decaying to 25 by day 10. Likely direction: East fault zone. Risk radius: 450 km. Probability of M≥6 aftershock in 7 days: 42%. Seismolink learning module updated.'
  },
  'turkey-syria-2023': {
    energy: 7.1e16,
    aftershockForecasts: turkeySyriaForecast,
    riskRadius: 180,
    directionalCone: { angle: 35, direction: 'Northeast' },
    probability7Days: 28,
    probability14Days: 19,
    probability30Days: 11,
    aiSummary: 'Analyzing Turkey–Syria 2023 Earthquake (M7.8, Depth 17 km). Estimated energy: 7.1×10^16 J. 70 aftershocks predicted in first 24 hours, decaying to 5 by day 10. Likely direction: Northeast fault zone. Risk radius: 180 km. Probability of M≥5.5 aftershock in 7 days: 28%. Seismolink learning module updated.'
  }
};
