'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layouts/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { authService } from '@/services/auth.service';
import { User } from '@/types/user';

export default function ProfilePage() {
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

  const handleLogout = () => {
    authService.logout();
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      
      <main className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        <Card className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <img 
              src={user.picture} 
              alt={user.name}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
            <p className="text-gray-600">{user.email}</p>
          </div>

          <div className="border-t pt-6">
            <Button 
              variant="danger" 
              onClick={handleLogout}
              className="w-full"
            >
              ออกจากระบบ
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
