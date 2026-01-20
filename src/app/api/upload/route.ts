import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    
    // สร้างชื่อไฟล์ที่ไม่ซ้ำ
    const timestamp = Date.now();
    const fileName = `checkin/${timestamp}-${file.name}`;
    
    // อัพโหลดไปยัง Supabase Storage
    const { data, error } = await supabase.storage
      .from('WBL')
      .upload(fileName, file, { upsert: true });
    
    if (error) throw error;
    
    // ส่ง URL กลับ
    const { data: urlData } = supabase.storage.from('WBL').getPublicUrl(fileName);
    
    return NextResponse.json({ url: urlData.publicUrl });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}