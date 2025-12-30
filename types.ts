
export type LanguageCode = 'en' | 'ta' | 'hi' | 'ml' | 'kn' | 'te';

export interface AttendanceRecord {
  id: string;
  date: string;
  time: string;
  status: 'present' | 'absent' | 'late';
  module: 'class' | 'library' | 'staff';
  details: string;
}

export interface LanguageStrings {
  title: string;
  dashboard: string;
  classAttendance: string;
  libraryAttendance: string;
  staffAttendance: string;
  stats: string;
  settings: string;
  checkIn: string;
  checkOut: string;
  attendanceHistory: string;
  insights: string;
  getInsights: string;
  loading: string;
  noData: string;
  present: string;
  absent: string;
  late: string;
  selectLanguage: string;
}

export type Translations = Record<LanguageCode, LanguageStrings>;
