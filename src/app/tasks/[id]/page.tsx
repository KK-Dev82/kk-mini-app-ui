'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/layouts/Header';
import Card from '@/components/ui/Card';
import { taskService } from '@/services/task.service';
import { authService } from '@/services/auth.service';
import { Task } from '@/types/task';
import { User } from '@/types/user';
import { TaskStatus } from '@/constants/enums';

export default function TaskDetailPage() {
  const params = useParams();
  const [user, setUser] = useState<User>();
  const [task, setTask] = useState<Task>();

  useEffect(() => {
    // Mock data
    setUser({ 
      id: '1', 
      name: 'สมชาย ใจดี', 
      email: 'somchai@example.com', 
      picture: 'https://ui-avatars.com/api/?name=Somchai&background=2563eb&color=fff' 
    });
    
    setTask({
      id: params.id as string,
      title: 'ตรวจสอบสถานที่ก่อสร้าง A',
      description: 'ตรวจสอบความคืบหน้าโครงการก่อสร้างอาคาร A ชั้น 5 ให้แน่ใจว่าทุกอย่างเป็นไปตามแผนและมาตรฐานความปลอดภัย',
      assignedUser: 'สมชาย ใจดี',
      status: 'TODO' as any,
      location: {
        lat: 13.7563,
        lng: 100.5018,
        address: '123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110'
      }
    });
  }, [params.id]);

  if (!task) return <div>Loading...</div>;

  const statusColors = {
    [TaskStatus.TODO]: 'bg-gray-200 text-gray-800',
    [TaskStatus.DOING]: 'bg-blue-200 text-blue-800',
    [TaskStatus.DONE]: 'bg-green-200 text-green-800'
  };

  const statusText = {
    [TaskStatus.TODO]: 'To Do',
    [TaskStatus.DOING]: 'Doing',
    [TaskStatus.DONE]: 'Done'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      
      <main className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        <Card className="max-w-3xl mx-auto">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold">{task.title}</h1>
            <span className={`px-4 py-2 rounded-full ${statusColors[task.status]}`}>
              {statusText[task.status]}
            </span>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-2">รายละเอียดงาน</h2>
              <p className="text-gray-700">{task.description}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-2">ผู้รับผิดชอบ</h2>
              <p className="text-gray-700">{task.assignedUser}</p>
            </div>

            {task.location && (
              <div>
                <h2 className="text-lg font-semibold mb-2">ตำแหน่งที่ต้องเช็คอิน</h2>
                <p className="text-gray-700 mb-3">{task.location.address}</p>
                <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">แผนที่ (Google Maps API)</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}
