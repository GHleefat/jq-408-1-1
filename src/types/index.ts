export interface CompostBinData {
  id: number;
  name: string;
  position: [number, number, number];
  temperature: number;
  humidity: number;
  maturity: number;
  lastUpdated: Date;
}
