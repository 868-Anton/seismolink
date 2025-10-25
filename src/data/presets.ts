import { EarthquakeInput, AftershockPoint } from '../lib/types';

export const haitiEarthquake: EarthquakeInput & { aftershockForecast: AftershockPoint[] } = {
  magnitude: 7.0,
  depth: 13,
  latitude: 18.457,
  longitude: -72.533,
  dateTime: '2010-01-12T21:53:00Z',
  eventName: 'Haiti 2010',
  aftershockForecast: [
    { day: 1, count: 45, avgMagnitude: 5.1, intensityLevel: 'High' },
    { day: 3, count: 20, avgMagnitude: 4.8, intensityLevel: 'Declining' },
    { day: 5, count: 10, avgMagnitude: 4.3, intensityLevel: 'Moderate' },
    { day: 7, count: 6, avgMagnitude: 3.9, intensityLevel: 'Low' },
    { day: 10, count: 3, avgMagnitude: 3.5, intensityLevel: 'Minimal' }
  ]
};

export const japanEarthquake: EarthquakeInput & { aftershockForecast: AftershockPoint[] } = {
  magnitude: 9.1,
  depth: 29,
  latitude: 38.297,
  longitude: 142.373,
  dateTime: '2011-03-11T05:46:00Z',
  eventName: 'Japan (Tohoku) 2011',
  aftershockForecast: [
    { day: 1, count: 300, avgMagnitude: 6.1, intensityLevel: 'Intense' },
    { day: 3, count: 180, avgMagnitude: 5.6, intensityLevel: 'Gradual decay' },
    { day: 5, count: 90, avgMagnitude: 5.0, intensityLevel: 'Moderate' },
    { day: 7, count: 45, avgMagnitude: 4.7, intensityLevel: 'Decline' },
    { day: 10, count: 25, avgMagnitude: 4.2, intensityLevel: 'Stable' }
  ]
};

export const turkeySyriaEarthquake: EarthquakeInput & { aftershockForecast: AftershockPoint[] } = {
  magnitude: 7.8,
  depth: 17,
  latitude: 37.166,
  longitude: 37.032,
  dateTime: '2023-02-06T01:17:00Z',
  eventName: 'Turkey–Syria 2023',
  aftershockForecast: [
    { day: 1, count: 70, avgMagnitude: 5.4, intensityLevel: 'Strong' },
    { day: 3, count: 35, avgMagnitude: 4.9, intensityLevel: 'Decline' },
    { day: 5, count: 20, avgMagnitude: 4.5, intensityLevel: 'Moderate' },
    { day: 7, count: 10, avgMagnitude: 4.1, intensityLevel: 'Low' },
    { day: 10, count: 5, avgMagnitude: 3.8, intensityLevel: 'Minimal' }
  ]
};

export const presetEarthquakes = [
  haitiEarthquake,
  japanEarthquake,
  turkeySyriaEarthquake
];
