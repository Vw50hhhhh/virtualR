import genToken from "../config/token.js"
import User from "../models/user.model.js"
import bcrypt from "bcryptjs"

//注册
export const signUp=async (req,res)=>{
  try {
    const {name,email,password}=req.body
    const existEmail=await User.findOne({email})
    if(existEmail){
      return res.status(400).json({message:"邮箱已经存在！"})
    }
    if(password.length<6){
      return res.status(400).json({message:"密码至少为6位！"})
    }

// 对密码进行哈希处理
    const hashedPassword=await bcrypt.hash(password,10)

    const user=await User.create({
      name,password:hashedPassword,email
    })

    //生成token,10天后过期
    const token=await genToken(user._id)

    res.cookie("token",token,{
      httpOnly:true,
      maxAge:7*24*60*60*1000,
      sameSite:"strict",
      secure:false
    })

    return res.status(201).json(user)
  } catch (error) {
     return res.status(500).json({message:`注册失败 ${error}`})
  }
}

// 登录
export const Login=async (req,res)=>{
  try {
    const {email,password}=req.body
    const user=await User.findOne({email})
    if(!user){
      return res.status(400).json({message:"邮箱不存在！"})
    }
    
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch){
      return res.status(400).json({message:"密码错误！"})
    }
  
    //生成token,10天后过期
    const token=await genToken(user._id)

    res.cookie("token",token,{
      httpOnly:true,
      maxAge:7*24*60*60*1000,
      sameSite:"strict",
      secure:false
    })

    return res.status(200).json(user)
  } catch (error) {
     return res.status(500).json({message:`登录失败 ${error}`})
  }
}

// 登出
export const logOut=async (req,res)=>{
  try {
    res.clearCookie("token")
    return res.status(200).json({message:"登出成功！"})
  } catch (error) {
    return res.status(500).json({message:`登出失败 ${error}`})
  }
}