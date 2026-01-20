'use client';
import { useState, useEffect } from 'react';

interface TrelloMember {
  id: string;
  fullName: string;
  username: string;
  avatarUrl: string;
}

interface TrelloLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function TrelloLinkModal({ isOpen, onClose, onSuccess }: TrelloLinkModalProps) {
  const [members, setMembers] = useState<TrelloMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<TrelloMember | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchTrelloMembers();
    }
  }, [isOpen]);

  const fetchTrelloMembers = async () => {
    try {
      const response = await fetch('/api/trello/members');
      const data = await response.json();
      setMembers(data);
    } catch (error) {
      console.error('Failed to fetch Trello members:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMemberSelect = (member: TrelloMember) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setSelectedMember(member);
      setIsTransitioning(false);
    }, 150);
  };

  const handleBack = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setSelectedMember(null);
      setIsTransitioning(false);
    }, 150);
  };

  const linkTrelloMember = async (trelloMemberId: string) => {
    try {
      const response = await fetch('/api/users/link-trello', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trelloMemberId })
      });

      if (response.ok) {
        onSuccess();
        onClose();
        alert('เชื่อมต่อ Trello สำเร็จ!');
      }
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ Trello');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full h-[500px] flex flex-col overflow-hidden">
        <div className="bg-blue-600 text-white p-6 flex items-center">
          {selectedMember && (
            <button 
              onClick={handleBack}
              className="mr-3 p-1 hover:bg-blue-700 rounded-full transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <div>
            <h2 className="text-xl font-bold">เชื่อมต่อบัญชี Trello</h2>
            <p className="text-blue-100 text-sm">
              {selectedMember ? 'ยืนยันการเลือก' : 'เลือกสมาชิก Trello ที่ตรงกับตัวคุณ'}
            </p>
          </div>
        </div>
        
        <div className="flex-1 relative overflow-hidden">
          <div className={`absolute inset-0 p-6 transition-all duration-300 ease-in-out ${
            isTransitioning ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'
          }`}>
            {selectedMember ? (
              <div className="flex flex-col h-full">
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-center mb-8">
                    <div className="w-24 h-24 mx-auto mb-4 relative">
                      <img 
                        src={selectedMember.avatarUrl} 
                        alt={selectedMember.fullName}
                        className="w-full h-full rounded-full border-4 border-blue-100"
                      />
                      <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{selectedMember.fullName}</h3>
                    <p className="text-gray-500 mb-6">@{selectedMember.username}</p>
                    <p className="text-gray-700">ยืนยันการเชื่อมต่อกับสมาชิกนี้หรือไม่?</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button 
                    className="flex-1 py-3 text-gray-600 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                    onClick={handleBack}
                  >
                    กลับ
                  </button>
                  <button 
                    className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                    onClick={() => linkTrelloMember(selectedMember.id)}
                  >
                    ยืนยัน
                  </button>
                </div>
              </div>
            ) : loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600">กำลังโหลดสมาชิก...</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto">
                  <div className="space-y-3">
                    {members.map((member, index) => (
                      <div 
                        key={member.id} 
                        className="flex items-center p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all transform hover:scale-[1.02]"
                        onClick={() => handleMemberSelect(member)}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <img 
                          src={member.avatarUrl} 
                          alt={member.fullName}
                          className="w-12 h-12 rounded-full mr-3"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{member.fullName}</h4>
                          <p className="text-gray-500 text-sm">@{member.username}</p>
                        </div>
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
                <button 
                  className="w-full py-3 mt-4 text-gray-600 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  ข้ามไปก่อน
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}