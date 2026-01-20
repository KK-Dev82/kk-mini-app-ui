'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import Header from '@/components/layouts/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { authService } from '@/services/auth.service';
import { User } from '@/types/user';

export default function ProfilePage() {
  const { user: auth0User } = useUser();
  const [user, setUser] = useState<User | null>(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', birthDate: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (auth0User) {
      // ดึงข้อมูล user จาก backend
      authService.getUser()
        .then(userData => {
          setUser(userData);
          setFormData({ 
            name: userData.name, 
            birthDate: userData.birthDate || '' 
          });
        })
        .catch(console.error);
    }
  }, [auth0User]);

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

          {editing ? (
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">ชื่อ</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="กรอกชื่อของคุณ"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">วันเกิด</label>
                <input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1"
                >
                  {loading ? 'กำลังบันทึก...' : 'บันทึก'}
                </Button>
                <Button 
                  variant="secondary"
                  onClick={() => setEditing(false)}
                  className="flex-1"
                >
                  ยกเลิก
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">ชื่อ:</span>
                <span className="font-medium">{user.name}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">วันเกิด:</span>
                <span className="font-medium">{user.birthDate || 'ไม่ระบุ'}</span>
              </div>
              <Button 
                onClick={() => setEditing(true)}
                className="w-full"
              >
                แก้ไขข้อมูล
              </Button>
            </div>
          )}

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
