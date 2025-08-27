import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';
const uploadOnCloudinary = async (filePath) => {
 
    // Configuration
    cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET // Click 'View API Keys' above to copy your API secret
    });

    // Uploading an image
    try {
      const uploadResult = await cloudinary.uploader
       .upload(filePath)
       fs.unlinkSync(filePath); // 删除本地文件
      return uploadResult.secure_url
    } catch (error) {
      fs.unlinkSync(filePath);
      return resizeBy.status(500).json({ message: '上传图片失败！' });
    }

} 

export default uploadOnCloudinary;