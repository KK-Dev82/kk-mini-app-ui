'use client';
import { useState, useEffect } from 'react';
import { checkinService } from '@/services/checkin.service';
import { uploadService } from '@/services/upload.service';
import { CheckinRequest, CheckinStatus } from '@/types/checkin';

export default function CheckInCard() {
  const [status, setStatus] = useState<CheckinStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [showOffSiteForm, setShowOffSiteForm] = useState(false);
  const [showOffSiteModal, setShowOffSiteModal] = useState(false);
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [offSiteData, setOffSiteData] = useState({ photoFile: null as File | null, photoUrl: '', reason: '', notes: '', latitude: 0, longitude: 0 });
  const [leaveData, setLeaveData] = useState({ type: 'SICK_LEAVE', reason: '', photoFile: null as File | null, photoUrl: '', latitude: 0, longitude: 0 });

  const getCurrentLocation = (): Promise<{ latitude: number; longitude: number; accuracy?: number }> => {
    return new Promise((resolve, reject) => {
      if (!('geolocation' in navigator)) {
        return reject(new Error('อุปกรณ์นี้ไม่รองรับการระบุตำแหน่ง'));
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy
          });
        },
        (err) => {
          console.error('Geolocation error:', err);
          reject(new Error('ไม่สามารถระบุตำแหน่งได้'));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    });
  };

  useEffect(() => {
    // โหลดสถานะปัจจุบัน
    checkinService.getStatus()
      .then(setStatus)
      .catch(console.error);
  }, []);

  const handleCheckIn = async () => {
    if (loading || !status) return;

    setLoading(true);
    try {
      const location = await getCurrentLocation();
      console.log('location', location);

      const checkinData: CheckinRequest = {
        type: status.nextAction,
        latitude: location.latitude,
        longitude: location.longitude,
        leaveType: 'NONE'
      };

      const result = await checkinService.checkin(checkinData);
      console.log('Checkin result:', result);

      if (result.locationType === 'OFFSITE' && status.nextAction === 'CHECK_IN') {
        setOffSiteData((prev) => ({
          ...prev,
          latitude: location.latitude,
          longitude: location.longitude
        }));
        setShowOffSiteForm(true);
      } else {
        // โหลดสถานะใหม่
        const newStatus = await checkinService.getStatus();
        setStatus(newStatus);
      }
    } catch (error: any) {
      console.error('Check-in failed:', error);
      
      // Handle different error types
      let errorMessage = 'ไม่สามารถเช็คอินได้ กรุณาลองใหม่';
      
      if (error.message?.includes('Offsite checkin requires photo and reason')) {
        // แสดง modal แจ้งเตือนก่อน
        const match = error.message.match(/Distance: (\d+)m/);
        const distance = match ? match[1] : '0';
        // ใช้ location ที่ได้จากข้างบน
        const currentLocation = await getCurrentLocation();
        setOffSiteData(prev => ({ ...prev, latitude: currentLocation.latitude, longitude: currentLocation.longitude }));
        setShowOffSiteModal(true);
        return;
      } else if (error.message?.includes('401')) {
        errorMessage = 'กรุณาเข้าสู่ระบบใหม่';
      } else if (error.message?.includes('400')) {
        errorMessage = 'ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
      } else if (error.message?.includes('404')) {
        errorMessage = 'ไม่พบสถานที่ทำงาน';
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleOffSiteSubmit = async () => {
    setLoading(true);
    try {
      let photoUrl = '';
      if (offSiteData.photoFile) {
        photoUrl = await uploadService.uploadImage(offSiteData.photoFile);
      }
      
      await checkinService.checkin({
        type: 'CHECK_IN',
        latitude: offSiteData.latitude,
        longitude: offSiteData.longitude,
        leaveType: 'NONE',
        photo: photoUrl,
        reason: offSiteData.reason,
        notes: offSiteData.notes
      });
      
      const newStatus = await checkinService.getStatus();
      setStatus(newStatus);
      setShowOffSiteForm(false);
    } catch (error) {
      console.error('Offsite check-in failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLeave = async () => {
    setLoading(true);
    try {
      let photoUrl = '';
      if (leaveData.photoFile) {
        photoUrl = await uploadService.uploadImage(leaveData.photoFile);
      }
      
      await checkinService.checkin({
        type: 'LEAVE',
        leaveType: leaveData.type as any,
        reason: leaveData.reason,
        photo: photoUrl
      });
      
      const newStatus = await checkinService.getStatus();
      setStatus(newStatus);
      setShowLeaveForm(false);
      alert('บันทึกการลาสำเร็จ!');
    } catch (error) {
      console.error('Leave request failed:', error);
      alert('ไม่สามารถบันทึกการลาได้');
    } finally {
      setLoading(false);
    }
  };

  if (showLeaveForm) {
    return (
      <div className="bg-white rounded-[28px] p-6 shadow-lg">
        <h3 className="text-lg font-bold mb-4">📝 ขอลา</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">ประเภทการลา</label>
            <select
              value={leaveData.type}
              onChange={(e) => setLeaveData({...leaveData, type: e.target.value})}
              className="w-full p-3 border rounded-lg"
            >
              <option value="SICK_LEAVE">ลาป่วย</option>
              <option value="PERSONAL_LEAVE">ลากิจ</option>
              <option value="VACATION_LEAVE">ลาพักร้อน</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">เหตุผล</label>
            <textarea
              placeholder="ระบุเหตุผลในการลา"
              value={leaveData.reason}
              onChange={(e) => setLeaveData({...leaveData, reason: e.target.value})}
              className="w-full p-3 border rounded-lg h-20"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">แนบหลักฐาน (ถ้ามี)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setLeaveData({...leaveData, photoFile: file});
                }
              }}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={handleLeave}
              disabled={!leaveData.reason || loading}
              className="flex-1 bg-orange-600 text-white py-3 rounded-lg disabled:bg-gray-400"
            >
              {loading ? 'กำลังบันทึก...' : 'ส่งคำขอลา'}
            </button>
            <button 
              onClick={() => setShowLeaveForm(false)}
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg"
            >
              ยกเลิก
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showOffSiteModal) {
    return (
      <div className="bg-white rounded-[28px] p-6 shadow-lg">
        <h3 className="text-lg font-bold mb-4 text-center">แจ้งเตือน</h3>
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-gray-700 mb-2">เนื่องจากคุณอยู่นอกระยะเช็คอินที่กำหนด</p>
          <p className="text-gray-600 text-sm mb-6">คุณต้องการเช็คอินหรือไม่?</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowOffSiteModal(false)}
            className="flex-1 bg-gray-500 text-white py-3 rounded-2xl font-semibold"
          >
            ยกเลิก
          </button>
          <button 
            onClick={() => {
              setShowOffSiteModal(false);
              setShowOffSiteForm(true);
            }}
            className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-semibold"
          >
            เช็คอิน
          </button>
        </div>
      </div>
    );
  }

  if (showOffSiteForm) {
    return (
      <div className="bg-white rounded-[28px] p-6 shadow-lg">
        <h3 className="text-lg font-bold mb-4">เช็คอินนอกสถานที่</h3>
        <div className="space-y-4">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setOffSiteData({...offSiteData, photoFile: file});
              }
            }}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            placeholder="เหตุผลในการทำงานนอกสถานที่"
            value={offSiteData.reason}
            onChange={(e) => setOffSiteData({...offSiteData, reason: e.target.value})}
            className="w-full p-2 border rounded"
          />
          <textarea
            placeholder="หมายเหตุเพิ่มเติม (ไม่บังคับ)"
            value={offSiteData.notes}
            onChange={(e) => setOffSiteData({...offSiteData, notes: e.target.value})}
            className="w-full p-2 border rounded"
          />
          <div className="flex gap-2">
            <button 
              onClick={handleOffSiteSubmit} 
              disabled={!offSiteData.photoFile || !offSiteData.reason || loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded disabled:bg-gray-400"
            >
              {loading ? 'กำลังเช็คอิน...' : 'เช็คอิน'}
            </button>
            <button 
              onClick={() => setShowOffSiteForm(false)} 
              className="flex-1 bg-gray-500 text-white py-2 rounded"
            >
              ยกเลิก
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[28px] p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            status?.status === 'CHECKED_IN' ? 'bg-green-100' : 'bg-gray-100'
          }`}>
            <svg className={`w-5 h-5 ${
              status?.status === 'CHECKED_IN' ? 'text-green-600' : 'text-gray-500'
            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <p className="text-base font-semibold text-gray-900">
              {status?.message || 'Loading...'}
            </p>
            <p className="text-sm text-gray-500">
              {status?.lastCheckin?.worksite?.name || 'GPS Location Required'}
            </p>
          </div>
        </div>
      </div>

      <div className="h-px bg-gray-200 mb-6"></div>

      <div className="text-center mb-6">
        <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 ${
          status?.status === 'CHECKED_IN' ? 'bg-green-100' : 'bg-gray-100'
        }`}>
          <svg className={`w-7 h-7 ${
            status?.status === 'CHECKED_IN' ? 'text-green-600' : 'text-gray-500'
          }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          {status?.message || 'Loading...'}
        </h3>
        <p className="text-sm text-gray-500">
          {status?.nextAction === 'CHECK_OUT' ? 'คุณสามารถเช็คเอาท์ได้' : 'เริ่มต้นวันทำงานของคุณ'}
        </p>
      </div>

      <button 
        onClick={handleCheckIn}
        disabled={loading}
        className={`w-full font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors ${
          status?.nextAction === 'CHECK_OUT'
            ? 'bg-red-600 hover:bg-red-700 text-white' 
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        } disabled:bg-gray-400`}
      >
        {loading ? 'กำลังดำเนินการ...' : (status?.nextAction === 'CHECK_OUT' ? 'เช็คเอาท์' : 'เช็คอิน')}
      </button>
      
      <button 
        onClick={() => setShowLeaveForm(true)}
        disabled={loading}
        className="w-full mt-3 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-2xl transition-colors disabled:bg-gray-400"
      >
        📝 ขอลา
      </button>
    </div>
  );
}