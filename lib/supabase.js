import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ฟังก์ชันสำหรับดึง URL ของรูปภาพ
export function getImageUrl(fileName, bucketName = 'WBL') {
  const { data } = supabase.storage
    .from(bucketName)
    .getPublicUrl(fileName);
  
  return data.publicUrl;
}

// ฟังก์ชันสำหรับอัพโหลดไฟล์
export async function uploadFile(file, fileName, bucketName = 'WBL') {
  const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(fileName, file, {
      upsert: true
    });
  
  if (error) throw error;
  return data;
}