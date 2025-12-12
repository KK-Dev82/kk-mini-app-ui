'use client';

interface UserBadgeProps {
  name?: string;
  picture?: string;
  status?: 'online' | 'offline';
}

export default function UserBadge({ name, picture, status = 'online' }: UserBadgeProps) {
  console.log('name', name)
  const firstName = name ? name.split(' ')[0] : 'User';
  
  return (
    <div className="bg-white rounded-[24px] p-4 shadow-lg mb-4">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img 
            src={picture || 'https://ui-avatars.com/api/?name=User&background=a78bfa&color=fff'} 
            alt="profile"
            className="w-12 h-12 rounded-full border-2 border-white shadow-md"
          />
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${status === 'online' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gray-900">สวัสดี, {firstName}</h3>
          <p className="text-sm text-gray-500">พร้อมทำงานวันนี้</p>
        </div>
      </div>
    </div>
  );
}