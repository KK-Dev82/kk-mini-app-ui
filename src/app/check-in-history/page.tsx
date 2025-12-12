'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layouts/Header';
import Card from '@/components/ui/Card';
import { authService } from '@/services/auth.service';
import { User } from '@/types/user';

export default function CheckInHistoryPage() {
  const [user, setUser] = useState<User>();

  useEffect(() => {
    // Mock data
    setUser({ 
      id: '1', 
      name: 'สมชาย ใจดี', 
      email: 'somchai@example.com', 
      picture: 'https://ui-avatars.com/api/?name=Somchai&background=2563eb&color=fff' 
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      
      <main className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        <h1 className="text-3xl font-bold mb-6">ประวัติการเช็คอิน</h1>

        <Card className="text-center py-12">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-semibold mb-2">Coming Soon</h2>
          <p className="text-gray-600">ฟีเจอร์นี้กำลังอยู่ในระหว่างการพัฒนา</p>
        </Card>
      </main>
    </div>
  );
}
