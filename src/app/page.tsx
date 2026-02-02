'use client';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useEffect, useState } from 'react';
import LoginButton from '@/components/LoginButton';
import LogoutButton from '@/components/LogoutButton';
import CheckInCard from '@/components/features/checkin/CheckInCard';
import WeeklyTasks from '@/components/features/tasks/WeeklyTasks';
import TimeBanner from '@/components/layouts/TimeBanner';
import UserBadge from '@/components/ui/UserBadge';
import TrelloLinkModal from '@/components/modals/TrelloLinkModal';
import { authService } from '@/services/auth.service';
import { User } from '@/types/user';

export default function HomePage() {
  const { user, isLoading } = useUser();
  const [userData, setUserData] = useState<User | null>(null);
  const [showTrelloModal, setShowTrelloModal] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [showWhitelistError, setShowWhitelistError] = useState(false);

  console.log('userๅ/_', user);

  useEffect(() => {
    if (user) {
      initializeApp();
    }
  }, [user]);

  const initializeApp = async () => {
    try {
      setInitError(null);
      console.log('Starting initializeApp...');
      
      const callbackResponse = await fetch('/api/auth/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sub: user.sub!,
          email: user.email!,
          name: user.name!,
          picture: user.picture!,
          given_name: user.given_name || '',
          family_name: user.family_name || '',
          email_verified: user.email_verified || false
        })
      });
      
      console.log('Callback response status:', callbackResponse.status);
      const callbackData = await callbackResponse.json();
      console.log('Callback data:', callbackData);
      
      // ตรวจสอบ whitelist error
      if (!callbackResponse.ok || callbackData.error || callbackData.success === false) {
        if (callbackData.message?.includes('not whitelisted') || 
            callbackData.message?.includes('not authorized') ||
            callbackData.message?.includes('not approved')) {
          setShowWhitelistError(true);
          return;
        }
        throw new Error(callbackData.message || 'Authentication failed');
      }
      
      if (callbackData.access_token) {
        console.log('Got access token, setting cookie...');
        document.cookie = `backend_token=${callbackData.access_token}; path=/; max-age=${60 * 60 * 24 * 7}`;
        
        console.log('Fetching user profile...');
        const userProfile = await authService.getUser();
        setUserData(userProfile);
        console.log('success fetch user profile:', userProfile);
        
        if (!userProfile.trelloMemberId) {
          console.log('test condition check - no trello id');
          setShowTrelloModal(true);
        }
        
        console.log('Setting isInitialized to true');
        setIsInitialized(true);
      } else {
        console.error('No access_token in response');
        setInitError('ไม่ได้รับ token จากเซิร์ฟเวอร์');
      }
    } catch (error) {
      console.error('App initialization failed:', error);
      setInitError('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง');
    }
  };

  if (isLoading) return <div>Loading...</div>;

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
        {!isInitialized ? (
          initError ? (
            <div className="bg-white rounded-[28px] p-6 shadow-lg text-center">
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">เกิดข้อผิดพลาด</h3>
              <p className="text-gray-600 mb-4">{initError}</p>
              <button 
                onClick={() => window.location.href = '/api/auth/logout'}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
              >
                ออกจากระบบ
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-[28px] p-6 shadow-lg">
              <div className="animate-pulse space-y-4">
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-40 bg-gray-200 rounded"></div>
              </div>
              <p className="text-center text-gray-500 mt-4">กำลังโหลดข้อมูล...</p>
            </div>
          )
        ) : (
          <>
            <CheckInCard />
            <WeeklyTasks />
          </>
        )}
      </div>
      <div className="fixed top-4 right-4 z-50">
        <LogoutButton />
      </div>
      
      <TrelloLinkModal 
        isOpen={showTrelloModal}
        onClose={() => setShowTrelloModal(false)}
        onSuccess={() => {
          authService.getUser().then(setUserData);
        }}
      />
      
      {/* Whitelist Error Modal */}
      {showWhitelistError && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[28px] p-8 max-w-md w-full text-center shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">ไม่สามารถเข้าสู่ระบบได้</h2>
            <p className="text-gray-600 mb-2">อีเมลของคุณไม่ได้รับอนุญาต</p>
            <p className="text-gray-600 mb-8">ให้เข้าใช้ระบบ</p>
            <p className="text-sm text-gray-500 mb-6">กรุณาติดต่อผู้ดูแลระบบ</p>
            <LogoutButton />
          </div>
        </div>
      )}
    </div>
  );
}
