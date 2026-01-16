export interface ReportData {
  id: string;
  reporterName: string; // Nama (Disediakan oleh)
  position: string; // Jawatan
  activityName: string; // Nama aktiviti
  objective: string; // Objektif Aktiviti
  summary: string; // Ringkasan Aktiviti
  date: string; // Tarikh aktiviti
  day: string; // Hari
  startTime: string; // Masa Mula
  endTime: string; // Masa Tamat
  attendance: number; // Jumlah kehadiran
  images: string[]; // Base64 strings of the 6 images
  timestamp: number;
}

export interface AdminAuth {
  isAuthenticated: boolean;
}