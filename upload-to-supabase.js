require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// ตั้งค่า Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('กรุณาตั้งค่า NEXT_PUBLIC_SUPABASE_URL และ SUPABASE_SERVICE_ROLE_KEY ใน .env.local');
    process.exit(1);
}
const supabase = createClient(supabaseUrl, supabaseKey);

async function uploadFile(filePath, bucketName, fileName) {
    try {
        const fileBuffer = fs.readFileSync(filePath);
        
        const { data, error } = await supabase.storage
            .from(bucketName)
            .upload(fileName, fileBuffer, {
                upsert: true
            });
        
        if (error) throw error;
        return `✓ ${path.basename(filePath)}`;
    } catch (error) {
        return `✗ ${path.basename(filePath)}: ${error.message}`;
    }
}

async function uploadMultipleFiles(localFolder, bucketName) {
    const files = getAllFiles(localFolder);
    console.log(`พบไฟล์ ${files.length} ไฟล์`);
    
    const uploadPromises = files.map(filePath => {
        const relativePath = path.relative(localFolder, filePath);
        const fileName = relativePath.replace(/\\/g, '/');
        return uploadFile(filePath, bucketName, fileName);
    });
    
    const results = await Promise.all(uploadPromises);
    results.forEach(result => console.log(result));
}

function getAllFiles(dirPath, arrayOfFiles = []) {
    const files = fs.readdirSync(dirPath);
    
    files.forEach(file => {
        const fullPath = path.join(dirPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
        } else {
            arrayOfFiles.push(fullPath);
        }
    });
    
    return arrayOfFiles;
}

// รันสคริปต์
const FILE_PATH = process.argv[2] || '.';
const BUCKET_NAME = 'WBL';

if (fs.existsSync(FILE_PATH) && fs.statSync(FILE_PATH).isFile()) {
    // อัพโหลดไฟล์เดียว
    const fileName = path.basename(FILE_PATH);
    uploadFile(FILE_PATH, BUCKET_NAME, fileName)
        .then(result => {
            console.log(result);
            console.log('อัพโหลดเสร็จสิ้น');
        })
        .catch(error => console.error('เกิดข้อผิดพลาด:', error));
} else {
    // อัพโหลดหลายไฟล์
    uploadMultipleFiles(FILE_PATH, BUCKET_NAME)
        .then(() => console.log('อัพโหลดเสร็จสิ้น'))
        .catch(error => console.error('เกิดข้อผิดพลาด:', error));
}