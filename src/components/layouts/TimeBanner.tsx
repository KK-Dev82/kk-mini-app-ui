'use client';

import { useEffect, useState } from 'react';
import CheckInCard from '@/components/features/checkin/CheckInCard';

export default function TimeBanner() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('th-TH', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
      }));
      setDate(now.toLocaleDateString('th-TH', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-6 pb-20 bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 rounded-b-[40px]">
      {/* Hero Section - Time Display */}
      <div className="text-center mb-24 mt-8">
        <div className="inline-flex items-center gap-2 mb-3">
        </div>
        <h1 className="text-6xl font-bold text-purple-900 mb-2">{time}</h1>
        <p className="text-sm text-purple-700">{date}</p>
      </div>
    </div>
  );
}
