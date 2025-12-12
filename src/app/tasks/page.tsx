'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layouts/Header';
import TaskCard from '@/components/features/tasks/TaskCard';
import { taskService } from '@/services/task.service';
import { authService } from '@/services/auth.service';
import { Task } from '@/types/task';
import { User } from '@/types/user';
import { TaskStatus } from '@/constants/enums';

export default function TasksPage() {
  const [user, setUser] = useState<User>();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskStatus | 'ALL'>('ALL');

  useEffect(() => {
    // Mock data
    setUser({ 
      id: '1', 
      name: 'สมชาย ใจดี', 
      email: 'somchai@example.com', 
      picture: 'https://ui-avatars.com/api/?name=Somchai&background=2563eb&color=fff' 
    });
    
    setTasks([
      {
        id: '1',
        title: 'ตรวจสอบสถานที่ก่อสร้าง A',
        description: 'ตรวจสอบความคืบหน้าโครงการก่อสร้างอาคาร A ชั้น 5',
        assignedUser: 'สมชาย ใจดี',
        status: 'TODO' as any
      },
      {
        id: '2',
        title: 'ประชุมลูกค้า',
        description: 'ประชุมหารือแผนงานกับลูกค้าที่สำนักงานใหญ่',
        assignedUser: 'สมชาย ใจดี',
        status: 'DOING' as any
      },
      {
        id: '3',
        title: 'ส่งรายงานประจำเดือน',
        description: 'จัดทำและส่งรายงานสรุปผลการทำงานประจำเดือน',
        assignedUser: 'สมชาย ใจดี',
        status: 'DONE' as any
      }
    ]);
  }, []);

  const filteredTasks = filter === 'ALL' 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />
      
      <main className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        <h1 className="text-3xl font-bold mb-6">งานทั้งหมด</h1>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-4 py-2 rounded-lg ${filter === 'ALL' ? 'bg-blue-600 text-white' : 'bg-white'}`}
          >
            ทั้งหมด
          </button>
          <button
            onClick={() => setFilter(TaskStatus.TODO)}
            className={`px-4 py-2 rounded-lg ${filter === TaskStatus.TODO ? 'bg-blue-600 text-white' : 'bg-white'}`}
          >
            To Do
          </button>
          <button
            onClick={() => setFilter(TaskStatus.DOING)}
            className={`px-4 py-2 rounded-lg ${filter === TaskStatus.DOING ? 'bg-blue-600 text-white' : 'bg-white'}`}
          >
            Doing
          </button>
          <button
            onClick={() => setFilter(TaskStatus.DONE)}
            className={`px-4 py-2 rounded-lg ${filter === TaskStatus.DONE ? 'bg-blue-600 text-white' : 'bg-white'}`}
          >
            Done
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </main>
    </div>
  );
}
