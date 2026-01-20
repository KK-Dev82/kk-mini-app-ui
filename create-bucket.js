require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('กรุณาตั้งค่า NEXT_PUBLIC_SUPABASE_URL และ SUPABASE_SERVICE_ROLE_KEY ใน .env.local');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createBucket() {
    try {
        // สร้าง bucket
        const { data, error } = await supabase.storage.createBucket('WBL', {
            public: true
        });
        
        if (error) {
            if (error.message.includes('already exists')) {
                console.log('✓ Bucket WBL มีอยู่แล้ว');
            } else {
                throw error;
            }
        } else {
            console.log('✓ สร้าง bucket WBL สำเร็จ');
        }
        
        // ตรวจสอบ buckets ทั้งหมด
        const { data: buckets, error: listError } = await supabase.storage.listBuckets();
        if (listError) throw listError;
        
        console.log('Buckets ที่มีอยู่:');
        buckets.forEach(bucket => {
            console.log(`- ${bucket.name} (${bucket.public ? 'public' : 'private'})`);
        });
        
    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error.message);
    }
}

createBucket();