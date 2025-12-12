'use client';

import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { User } from '@/types/user';

interface HeaderProps {
  user?: User;
}

export default function Header({ user }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href={ROUTES.HOME} className="text-xl font-bold text-blue-600">
          WLB App
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href={ROUTES.HOME} className="hover:text-blue-600">
            Home
          </Link>
          <Link href={ROUTES.TASKS} className="hover:text-blue-600">
            Tasks
          </Link>
          <Link href={ROUTES.CHECK_IN_HISTORY} className="hover:text-blue-600">
            History
          </Link>
          
          {user && (
            <Link href={ROUTES.PROFILE} className="flex items-center gap-2">
              <img 
                src={user.picture} 
                alt={user.name} 
                className="w-8 h-8 rounded-full"
              />
              <span>{user.name}</span>
            </Link>
          )}
        </nav>
        
        {user && (
          <div className="md:hidden">
            <img 
              src={user.picture} 
              alt={user.name} 
              className="w-8 h-8 rounded-full"
            />
          </div>
        )}
      </div>
    </header>
  );
}
