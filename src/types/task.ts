import { TaskStatus } from '@/constants/enums';

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedUser: string;
  status: TaskStatus;
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
}
