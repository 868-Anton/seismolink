export interface EarthquakeInput {
  magnitude: number;
  depth: number;
  latitude?: number;
  longitude?: number;
  dateTime?: string;
  eventName?: string;
}

export interface AftershockPoint {
  day: number;
  count: number;
  avgMagnitude: number;
  intensityLevel: string;
}

export interface AnalysisResult {
  energyJoules: string;
  riskRadiusKm: number;
  directionText: string;
  aiConfidence7d: number;
  aiConfidence14d: number;
  aiConfidence30d: number;
  summary: string;
  aftershockForecast: AftershockPoint[];
}
