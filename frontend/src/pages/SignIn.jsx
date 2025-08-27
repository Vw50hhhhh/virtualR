import React, { useContext, useState } from 'react';
import bg from '../assets/authBg.png';
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/userContext';
import axios from 'axios'
import { configs } from 'eslint-plugin-react-refresh';

function SignIn() {
  const [showPassword,setShowPassword]=useState(false)
  const {serverUrl,userData, setUserData}=useContext(userDataContext)
  console.log('severurl',serverUrl)
  const navigate=useNavigate()

  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState('')
  const [loading,setLoading]=useState(false)

  // 提交数据
  const handleSignIn=async (e)=>{
    // 阻止表单默认提交行为
    e.preventDefault()
    setErr(' ')
    setLoading(true)
    try {
      let result = await axios.post(`${serverUrl}/api/auth/signin`,{email,password},{withCredentials:true})
      setUserData(result.data)
      setLoading(false)
      navigate('/')
    } catch (error) {
      console.log(error)
      setUserData(null)
      setLoading(false)
      setErr(error.response.data.message)
    }
  }
  return (
    <div>
      <div
        className="w-full h-[100vh] bg-cover flex justify-center items-center"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <form className="w-[90%] h-[600px] max-w-[500px] bg-[#00000062] backdrop-blur-md p-6 shadow-lg shadow-blue-950 
        flex flex-col items-center justify-center gap-[20px] px-[20px]" onSubmit={handleSignIn}>
          <h1 className='text-white text-[30px] font-semibold mb-[30px]'>登录
            <span className='text-blue-400'>虚拟助手</span></h1>
          
        

          <input type="email" placeholder='邮箱' className='w-full h-[60px] outline-none border-2 border-white 
          bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]'
          required onChange={(e)=>setEmail(e.target.value)} value={email} />

          {/* 密码中设置小眼睛，所以单独设置一个盒子 */}
          <div className='w-full h-[60px]  border-2  border-white bg-transparent text-white rounded-full text-[18px] relative'>
           
          <input type={showPassword?'text':'password'} placeholder='密码' className='w-full h-[60px] outline-none 
          bg-transparent  placeholder-gray-300 px-[20px] py-[10px] '
         required onChange={(e)=>setPassword(e.target.value)} value={password} />
           {/* 选择是否隐藏或者显示 */}
          {showPassword && <IoEye className='absolute top-[18px] right-[20px] w-[25px] h-[25px] text-[white]  cursor-pointer'
          onClick={()=>setShowPassword(false)} />}

          {/* 密码长度错误提示 */}
          {err.length>0 && <p className='text-red-500 text-[17px]'>
            *{err}
            </p>}

          {!showPassword && <IoEyeOff className='absolute top-[18px] right-[20px] w-[25px] h-[25px] text-[white] cursor-pointer'
          onClick={()=>setShowPassword(true)} />}
          
        
          </div>

          {/* 登录按钮 */}
          <button className='min-w-[150px] mt-[30px] h-[60px] bg-white text-black font-semibold text-[19px] rounded-full' disabled={
            loading}>{loading?'加载中':'登录'}</button>

          <p className='text-[white] text-[18px] cursor-pointer ' onClick={()=>navigate("/signup")}> 创建新账号？<span className='text-blue-400'>注册</span></p>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
