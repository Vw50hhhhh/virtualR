import React, { startTransition } from "react";
import { useContext } from "react";
import { userDataContext } from "../context/userContext";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { useEffect } from "react";  
import { useState } from "react";
import { useRef } from "react";
import aiImg from "../assets/ai.gif"
import userImg from "../assets/user.gif"
import {CgMenuRight} from "react-icons/cg"
import { RxCross1 } from "react-icons/rx";


function Home() {
  const { userData ,serverUrl,setUserData,getGeminiResponse} = useContext(userDataContext);
  const navigate = useNavigate();
  console.log('userData in Home:', userData);
  const [listening,setListening] = useState(false)
  const [userText, setUserText] = useState("")
  const [aiText, setAiText] = useState("")
  const isSpeakingRef = useRef(false)
  const recognitionRef = useRef(null)
  const [ham, setHam] = useState(false)
  const isRecognizingRef = useRef(false)
  // Web Speech API 中用于访问浏览器语音合成功能的入口对象,下面的speak函数会使用
  const synth = window.speechSynthesis
  const handleLogOut=async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      setUserData(null);
      navigate('/signin');
    } catch (error) {
      setUserData(null);
      console.log(error);
    }
  }

  const startRecognition=()=>{
    if(!isSpeakingRef.current && !isRecognizingRef.current){
      try {
       recognitionRef.current?.start()
       setListening(true)
    } catch (error) {
      if(!error.message.includes("start")){
        console.log("Recognition error",error);
      }
    }
    }
    
  }

  // 使用了 Web Speech API 的 语音合成（Text-to-Speech, TTS） 功能，用于在浏览器中将文字转换为语音并播放
  const speak=(text)=>{
    // 创建语音实例
    const utterence = new SpeechSynthesisUtterance(text);
    utterence.lang='zh-CN'
    const voices = window.speechSynthesis.getVoices()
    const hindiVoice = voices.find(v => v.lang === 'zh-CN')
    if(hindiVoice){
      utterence.voice = hindiVoice
    }
    isSpeakingRef.current = true
    utterence.onend=()=>{
      setAiText("")
      isSpeakingRef.current=false
     
     setTimeout(() => {
      startRecognition()
     }, 800);
    }
    synth.cancel()
    // 播放语音
    synth.speak(utterence);
  }

  // handleCommand 函数，用于处理不同类型的用户指令，执行相应的操作（如语音播报、打开网页等）
  const handleCommand=(data)=>{
    const {type,userInput,response} = data
    // 调用speak函数，语音输出回答内容
    speak(response)
    // 根据指令的类型，执行相应的操作
    if(type === "google-search"){
      const query = encodeURIComponent(userInput)
      window.open(`https://www.google.com/search?q=${query}`,'_blank')
    }
    if(type === "calculator-open"){
    
      window.open(`https://www.google.com/search?q=calculator`,'_blank')
    }
    if(type === "instagram"){
   
      window.open(`https://www.instagram.com/`,'_blank')
    }
     if(type === "facebook-open"){
   
      window.open(`https://www.facebook.com/`,'_blank')
    }
     if(type === "weather-show"){
   
      window.open(`https://www.google.com/search?q=weather`,'_blank')
    }
    if(type === "youtube-search" || type === "youtube-play"){
      const query = encodeURIComponent(userInput)
      window.open(`https://www.youtube.com/results?search_query=${query}`,'_blank')
    }

  }
  // Web Speech API 的语音识别功能，用于在浏览器中实现语音转文字
  useEffect(()=>{
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = 'zh-CN'; // 设置语言为中文
    recognitionRef.current = recognition

    let isMounted = true

    const startTimeout = setTimeout(() => {
      if(isMounted && !isSpeakingRef.current && !isRecognizingRef.current){
        try {
          recognition.start()
           console.log("Recognition requested to start!");
        } catch (error) {
          if(error.name !== "InvalidStateError"){
            console.log("start error:", error);
          }
        }
      }
    }, 1000);

    

    recognition.onstart = ()=>{
     
      isRecognizingRef.current = true
      setListening(true)
    }

    recognition.onend=()=>{
      isRecognizingRef.current = false
      setListening(false)
      if(isMounted && !isSpeakingRef.current){
        setTimeout(() => {
          if(isMounted){
            try {
              recognition.start()
              console.log("recognition restart");
            } catch (error) {
              if(error.name !== "InvalidStateError"){
                console.log(error);
              }
            }
          }
        }, 1000);
      }
    }

    recognition.onerror = (event)=>{
      console.warn("Recognition error", event.error);
      isRecognizingRef.current = false
      setListening(false)
      if(event.error!=="aborted" && isMounted && !isSpeakingRef.current){
        setTimeout(() => {
          if(isMounted){
            try {
              recognition.start()
              console.log("Recognition restarted after ");
            } catch (error) {
              if(error.name !== "InvalidStateError"){
                console.log(error);
              }
            }
          }
        }, 1000);
      }
    }

    recognition.onresult=async (e)=>{
      const transcript = e.results[e.results.length - 1][0].transcript.trim()
      console.log("识别结果:", transcript);

      if(transcript.tolowerCase().includes(userData.assistantName.tolowerCase())) {
        setAiText(" ")
        setUserText(transcript)
        recognition.stop()
        isRecognizingRef.current=false
        setListening(false)
       const data = await getGeminiResponse(transcript);
       // 处理得到的命令
       handleCommand(data)
       setAiText(data.response)
       setUserText("")
      }
    }

    
      const greeting = new SpeechSynthesisUtterance(`嗨${userData.name},需要我帮忙做什么吗？`)
      greeting.lang = 'zh-CN'
      window.speechSynthesis.speak(greeting)
    
    return ()=>{
      isMounted = false
      clearTimeout(startTimeout)
      recognition.stop()
      setListening(false)
      isRecognizingRef.current = false
    }
  },[])

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-black to-[#02023d] flex justify-center items-center flex-col gap-[15px] overflow-hidden">

       <CgMenuRight className="lg:hidden text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]"  onClick={()=>setHam(true)}/>
      
       <div className={`absolute lg:hidden top-0 w-full h-full bg-[#00000053] backdrop-blur-lg flex flex-col items-start gap-[15px] p-[20px] ${ham?"translate-x-0":"translate-x-full"} transition-transform`}>
          <RxCross1 className=" text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]" onClick={()=>setHam(false)}/>
          <button className='min-w-[150px] mt-[30px] h-[60px] bg-white text-black font-semibold text-[19px] rounded-full  top-[20px] right-[20px] cursor-pointer px-[20px] py-[10px]'
       onClick={handleLogOut}> 登出</button>

        <button className='min-w-[150px] mt-[30px] h-[60px] bg-white text-black font-semibold text-[19px] rounded-full top-[100px] right-[20px] cursor-pointer px-[20px] py-[10px]'
        onClick={() => navigate('/customize')}>个性化你的虚拟助手</button>

        <div className="w-full h-[2px] bg-gray-400"></div>
        <h1 className="text-white font-semibold text-[19px]">历史记录</h1>
        <div className="w-full h-[400px] gap-[20px] overflow-y-auto flex flex-col ">
          {userData.history?.map((his)=>(
            <span className="text-gray-200 text-[18px] truncate ">{his}</span>
          ))}
        </div>
       </div>

       

      <button className='min-w-[150px] mt-[30px] h-[60px] bg-white text-black font-semibold text-[19px] rounded-full absolute hidden lg:block top-[20px] right-[20px] cursor-pointer px-[20px] py-[10px]'
       onClick={handleLogOut}> 登出</button>

       <button className='min-w-[150px] mt-[30px] h-[60px] bg-white text-black font-semibold text-[19px] rounded-full absolute hidden lg:block top-[100px] right-[20px] cursor-pointer px-[20px] py-[10px]'
        onClick={() => navigate('/customize')}>个性化你的虚拟助手</button>
      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">

        <img src={userData?.assistantImage} alt="Assistant" className=" h-full object-cover " />
       
      </div>
       <h1 className="text-white text-[18px] font-semibold">我是{userData?.assistantName}</h1>
       {!aiText && <img src={userImg} alt="" className="w-[200px]"/>}
        {aiText && <img src={aiImg} alt="" className="w-[200px]"/>}
         {/* 显示问题和回答 */}
        <h1 className="text-white text-[18px] font-semibold text-wrap">{userText?userText:aiText?aiText:null}</h1>
    </div>
  );
}

export default Home;
