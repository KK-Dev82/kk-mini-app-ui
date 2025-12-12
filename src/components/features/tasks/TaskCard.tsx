import Link from 'next/link';
import Card from '@/components/ui/Card';
import { Task } from '@/types/task';
import { ROUTES } from '@/constants/routes';
import { TaskStatus } from '@/constants/enums';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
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
    <Link href={ROUTES.TASK_DETAIL(task.id)}>
      <Card className="hover:shadow-lg transition cursor-pointer">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold">{task.title}</h3>
          <span className={`px-3 py-1 rounded-full text-sm ${statusColors[task.status]}`}>
            {statusText[task.status]}
          </span>
        </div>
        
        <p className="text-gray-600 mb-3 line-clamp-2">{task.description}</p>
        
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>👤</span>
          <span>{task.assignedUser}</span>
        </div>
      </Card>
    </Link>
  );
}
