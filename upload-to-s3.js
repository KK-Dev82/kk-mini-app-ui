const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');

// ตั้งค่า AWS
const s3 = new AWS.S3();

async function uploadFile(filePath, bucketName, s3Key) {
    try {
        const fileContent = fs.readFileSync(filePath);
        const params = {
            Bucket: bucketName,
            Key: s3Key,
            Body: fileContent
        };
        
        await s3.upload(params).promise();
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
        const s3Key = relativePath.replace(/\\/g, '/'); // แปลง \ เป็น / สำหรับ Windows
        return uploadFile(filePath, bucketName, s3Key);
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
const LOCAL_FOLDER = '.'; // โฟลเดอร์ปัจจุบัน
const BUCKET_NAME = 'WBL';

uploadMultipleFiles(LOCAL_FOLDER, BUCKET_NAME)
    .then(() => console.log('อัพโหลดเสร็จสิ้น'))
    .catch(error => console.error('เกิดข้อผิดพลาด:', error));