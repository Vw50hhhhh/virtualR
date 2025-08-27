import jwt from "jsonwebtoken"
const genToken=async (userId)=>{
  try {
    // 10天后过期
    const token = await jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"10d"})
    return token
    
  } catch (error) {
    console.log(error)
  }
}

export default genToken