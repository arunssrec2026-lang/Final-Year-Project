
export enum Language {
  ENGLISH = 'en',
  TAMIL = 'ta',
  HINDI = 'hi',
  MALAYALAM = 'ml',
  KANNADA = 'kn',
  TELUGU = 'te'
}

export type ModuleType = 'class' | 'library' | 'staff';

export interface AttendanceRecord {
  id: string;
  name: string;
  timestamp: string;
  location: string;
  status: 'Present' | 'Absent' | 'Late';
  module: ModuleType;
}

export interface User {
  id: string;
  name: string;
  role: 'Student' | 'Staff' | 'Librarian';
  avatar: string;
}

export interface TranslationStrings {
  title: string;
  dashboard: string;
  attendance: string;
  analytics: string;
  settings: string;
  classAttendance: string;
  libraryAttendance: string;
  staffAttendance: string;
  checkIn: string;
  checkOut: string;
  welcome: string;
  recentActivity: string;
  viewDetails: string;
  language: string;
  smartInsights: string;
  totalAttendance: string;
  present: string;
  absent: string;
  late: string;
}
