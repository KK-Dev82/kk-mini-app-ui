import { auth0 } from '@/lib/auth0';
import LoginButton from '@/components/LoginButton';
import LogoutButton from '@/components/LogoutButton';
import CheckInCard from '@/components/features/checkin/CheckInCard';
import TimeBanner from '@/components/layouts/TimeBanner';
import UserBadge from '@/components/ui/UserBadge';

export default async function HomePage() {
  const session = await auth0.getSession();
  const user = session?.user;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ backgroundImage: 'url(/mobile.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="bg-white/20 backdrop-blur-md rounded-[40px] p-8 shadow-2xl border-2 border-white/30 text-center max-w-md w-full">
          {/* <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-200 to-blue-200 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-purple-900">ระบบ WLB</h1>
          <p className="mb-8 text-gray-600 text-lg">กรุณาเข้าสู่ระบบเพื่อใช้งาน</p> */}
          <h1 className="text-3xl font-bold mb-2 text-purple-900">เข้าสู่ระบบ WLB</h1>
          <p className="mb-8 text-gray-600 text-lg">จัดการงาน เวลา และการทำงานของคุณอย่างง่ายดาย</p>
          <LoginButton />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-24" style={{ background: 'var(--bg-primary)' }}>
      <TimeBanner />
      <div className="absolute inset-x-4 top-[200px] z-50 space-y-4">
        <UserBadge 
          name={user?.name || user?.nickname} 
          picture={user?.picture} 
        />
        <CheckInCard />
      </div>
      <div className="fixed top-4 right-4 z-50">
        <LogoutButton />
      </div>
    </div>
  );
}
