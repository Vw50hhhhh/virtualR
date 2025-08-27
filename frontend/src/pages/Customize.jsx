import React from "react";
import { useState, useRef, useContext } from "react";
import Card from "../components/Card";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.jpg"
import image3 from "../assets/authBg.png";
import image4 from "../assets/image4.png"
import image5 from "../assets/image5.png"
import image6 from "../assets/image6.jpeg"
import image7 from "../assets/image7.jpeg"
import { userDataContext } from '../context/userContext';
import { RiImageAddLine } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';
import { MdKeyboardBackspace } from "react-icons/md";

// 设置助理形象
function Customize() {
  const {serverUrl, userData, setUserData, 
    backendImage, setBackendImage, frontendImage, 
    setFrontendImage, selectedImage, setSelectedImage} = useContext(userDataContext);
  const navigate = useNavigate();
  // 创建一个 ref 对象 inputImage，初始值为 null
  const inputImage = useRef(null)
  // 处理图片上传
  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file));
  }
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-black to-[#030353] flex justify-center items-center flex-col p-[20px]">
      {/* 箭头 */}
      <MdKeyboardBackspace className="absolute top-[30px] left-[30px] text-white w-[25px] h-[25px] cursor-pointer" onClick={()=>{navigate('/')}}/>
      <h1 className="text-white mb-[30px] text-[30px] text-center">请选择你的<span className="text-blue-200">虚拟助手</span>形象</h1>
      <div className="w-[90%] max-w-[900px] flex justify-center items-center flex-wrap gap-[15px]">
      <Card image={image1}/>
      <Card image={image2}/>
      <Card image={image3}/>
      <Card image={image4}/>
      <Card image={image5}/>
      <Card image={image6}/>
      <Card image={image7}/>

      {/* 上传图片盒子，图标从react-icons中引入 */}
      <div className={`w-[80px] h-[160px] lg:w-[150px] lg:h-[250px] bg-[#020220] bg-[#020220] border-2 border-[#0000ff66] rounded-2xl 
    overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white
    flex items-center justify-center  ${selectedImage=='input'?'border-4 border-white shadow-2xl shadow-blue-950':'null'}`} onClick={()=>{
      inputImage.current.click()
      setSelectedImage('input')
      }}>
      {!frontendImage && <RiImageAddLine className="text-white w-[25px] h-[25px]" />}
      {frontendImage && <img src={frontendImage} className="h-full object-cover" />}
      
    </div>
    {/* 选择本地图片，显示在空盒子中 */}
    <input type="file" accept="image/*" ref={inputImage} hidden onChange={handleImage} />
      </div>
      {
      selectedImage && <button className='min-w-[150px] mt-[30px] h-[60px] bg-white text-black font-semibold cursor-pointer text-[19px] rounded-full' 
      onClick={()=>{
        navigate('/customize2');
      }}>下一步</button>
      }
     
  
    </div>
  );
}

export default Customize;
