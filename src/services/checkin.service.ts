import { api } from '@/utils/api';
import { Worksite, CheckinRequest, CheckinResponse, CheckinStatus } from '@/types/checkin';

export const checkinService = {
  getWorksites: (): Promise<Worksite[]> => api.get('/worksites'),
  
  getStatus: (): Promise<CheckinStatus> => 
    fetch('/api/checkin/status')
      .then(res => res.json()),
  
  checkin: (data: CheckinRequest): Promise<CheckinResponse> => 
    fetch('/api/checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(async res => {
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.details || result.error || 'Checkin failed');
      }
      return result;
    }),
  
  getHistory: (): Promise<CheckinResponse[]> => api.get('/checkin/history')
};