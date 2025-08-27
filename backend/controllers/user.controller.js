import User from '../models/user.model.js';
import uploadOnCloudinary from '../config/cloudinary.js';
import moment from 'moment';
import { response } from 'express';
import geminiResponse from '../routes/gemini.js';

export const getCurrentUser = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select('-password');
    if(!user) {
      return res.status(400).json({ message: '用户未找到！' });
    }
    
   return res.status(200).json(user); 
  } catch (error) {
   return res.status(400).json({ message: '获取当前用户错误！' });
  }
}

// 更新用户,上传图片、姓名等
export const updateAssistant = async (req, res) => {
  try {
    const {assistantName, imageUrl} = req.body;
    let assistantImage= null;
    // 如果有上传的文件，则上传到 Cloudinary
    if(req.file) {
      assistantImage = await uploadOnCloudinary(req.file.path);
    }else{
      // 如果没有上传文件，则使用传入的 imageUrl
      assistantImage = imageUrl;
    }
    // 更新用户信息
    const user = await User.findByIdAndUpdate(
      req.userId,
      { assistantName, assistantImage },
      {new:true}
    ).select('-password');
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: '更新当前用户错误！' });
  }
}

export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;
   const user = await User.findById(req.userId)
   user.history.push(command)
   user.save()
   const userName = user.name;
    const assistantName = user.assistantName;
    // 调用 Gemini API 获取回答
    const result = await geminiResponse(command, assistantName, userName);
    // 从字符串 result 中提取 JSON 格式的数据
    const jsonMatch = result.match(/{[\s\S]*?}/);
    if(!jsonMatch) {
      return res.status(400).json({ message: '无法解析回答内容！' });
    }
    const gemResult = JSON.parse(jsonMatch[0]);
    const type = gemResult.type;
    switch (type){
      case 'get-date':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`当前日期为：${moment().format("YYYY-MM-DD")}`
        });
      case 'get-time':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`当前时间为：${moment().format("HH:mm A")}`
        });
       case 'get-day':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`当前星期几：${moment().format("dddd")}`
        });
        case 'get-month':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:`当前月份：${moment().format("MMMM")}`
        });
        case 'google_search':
        case 'youtube_search':
        case 'youtube_play':
        case 'general':
        case 'calculator_open':
        case 'instagram-open':
        case 'facebook-open':
        case 'weather-show':
        return res.json({
          type,
          userInput:gemResult.userInput,
          response:gemResult.response
        });
        default:
          return res.status(400).json({ message: '未知的回答类型！' });
    }

    
  } catch (error) {
    return res.status(500).json({ message: '虚拟助手回答出错！' });
  }
}