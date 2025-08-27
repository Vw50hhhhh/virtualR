import React, { useContext, useState } from "react";
import bg from "../assets/authBg.png";
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/userContext";
import axios from "axios";

function SignUp() {
  // 控制密码是否可见，初始值为false,默认隐藏密码
  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl, setUserData } = useContext(userDataContext);
  console.log("severurl", serverUrl);
  const navigate = useNavigate();
  // 存储用户输入的表单数据（初始值为空字符串）。
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // 存储后端返回的错误信息（初始值为空字符串）
  const [err, setErr] = useState("");
  // 控制按钮的加载状态（初始值 false，即默认不显示加载
  const [loading, setLoading] = useState(false);

  // 事件处理函数 提交数据
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErr(" ");
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { name, email, password },
        { withCredentials: true }
      );
      setUserData(result.data);
      setLoading(false);
      navigate("/customize");
    } catch (error) {
      console.log(error);
      setUserData(null);
      setLoading(false);
      setErr(error.response.data.message);
    }
  };
  return (
    <div>
      <div
        className="w-full h-[100vh] bg-cover flex justify-center items-center"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <form
          className="w-[90%] h-[600px] max-w-[500px] bg-[#00000062] backdrop-blur-md p-6 shadow-lg shadow-blue-950 
        flex flex-col items-center justify-center gap-[20px] px-[20px]"
          onSubmit={handleSignUp}
        >
          <h1 className="text-white text-[30px] font-semibold mb-[30px]">
            注册
            <span className="text-blue-400">虚拟助手</span>
          </h1>

          <input
            type="text"
            placeholder="输入你的姓名"
            className="w-full h-[60px] outline-none border-2 border-white 
          bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
            required
            onChange={(e) => setName(e.target.value)}
            value={name}
          />

          <input
            type="email"
            placeholder="邮箱"
            className="w-full h-[60px] outline-none border-2 border-white 
          bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
            required
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />

          {/* 密码中设置小眼睛，所以单独设置一个盒子 */}
          <div className="w-full h-[60px]  border-2  border-white bg-transparent text-white rounded-full text-[18px] relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="密码"
              className="w-full h-[60px] outline-none 
          bg-transparent  placeholder-gray-300 px-[20px] py-[10px] "
              required
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            {/* 选择是否隐藏或者显示 */}
            {showPassword && (
              <IoEye
                className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-[white]  cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            )}

            {/* 密码长度错误提示 */}
            {err.length > 0 && (
              <p className="text-red-500 text-[17px]">*{err}</p>
            )}

            {!showPassword && (
              <IoEyeOff
                className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-[white] cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>

          {/* 注册按钮 */}
          <button
            className="min-w-[150px] mt-[30px] h-[60px] bg-white text-black font-semibold text-[19px] rounded-full"
            disabled={loading}
          >
            {loading ? "加载中" : "注册"}
          </button>

          <p
            className="text-[white] text-[18px] cursor-pointer "
            onClick={() => navigate("/signin")}
          >
            {" "}
            已注册？
            <span className="text-blue-400">登录</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
