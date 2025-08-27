import axios from "axios";

import React, { createContext, useState, useEffect } from "react";
export const userDataContext=createContext()

// 全局上下文 与后端连接
function UserContext({children}){
  const serverUrl="http://localhost:8000"
  const [userData,setUserData]=useState(null)
    // 存储前端显示的图片 URL
  const [frontendImage, setFrontendImage] =useState(null)
    // 存储实际要上传到后端的图片文件对象
  const [backendImage, setBackendImage] = useState(null)

  const [selectedImage, setSelectedImage] = useState(null)

  const handleCurrentUser=async ()=>{
    try {
      const result=await axios.get(`${serverUrl}/api/user/current`,{withCredentials:true})
      setUserData(result.data)
      console.log(result.data)
      
    } catch (error) {
      console.log(error);
    }
  }

  const getGeminiResponse = async (command) => {
      try {
        const result = await axios.post(`${serverUrl}/api/user/asktoassistant`, { command }, { withCredentials: true });
        return result.data;
      } catch (error) {
        console.log(error);
      }
  }
  useEffect(()=>{handleCurrentUser()},[])
  const value = {serverUrl, userData, setUserData, 
    backendImage, setBackendImage, frontendImage, setFrontendImage, selectedImage, setSelectedImage,getGeminiResponse};
  return (
    <div>
      <userDataContext.Provider value={value}>
      {children}
      </userDataContext.Provider>
    </div>
  )
}

export default UserContext;