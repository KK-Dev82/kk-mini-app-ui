export interface Worksite {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
}

export interface CheckinRequest {
  type: 'CHECK_IN' | 'CHECK_OUT' | 'LEAVE';
  latitude: number;
  longitude: number;
  leaveType?: 'NONE' | 'SICK_LEAVE' | 'PERSONAL_LEAVE' | 'VACATION_LEAVE';
  photo?: string;
  reason?: string;
  notes?: string;
}

export interface CheckinResponse {
  id: string;
  type: 'CHECK_IN' | 'CHECK_OUT';
  locationType: 'ONSITE' | 'OFFSITE';
  distance: number;
  worksite?: {
    id: string;
    name: string;
  };
  reason?: string;
  photoUrl?: string;
  createdAt: string;
}

export interface CheckinStatus {
  status: 'NEVER_CHECKED_IN' | 'NEW_DAY' | 'CHECKED_IN' | 'CHECKED_OUT';
  nextAction: 'CHECK_IN' | 'CHECK_OUT';
  message: string;
  lastCheckin?: {
    id: string;
    type: 'CHECK_IN' | 'CHECK_OUT';
    createdAt: string;
    worksite?: { name: string };
  };
}