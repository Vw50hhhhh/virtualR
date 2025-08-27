import jwt from 'jsonwebtoken';
const isAuth = async (req, res, next) => {
 try {
  const token = req.cookies.token;
  if (!token) {
    return res.status(400).json({ message: "未授权访问，请先登录！" });
  }

  const verifyToken = await jwt.verify(token, process.env.JWT_SECRET);
  req.userId = verifyToken.userId
  next();
  
 } catch (error) {
  console.error(error);
  return res.status(500).json({ message: "服务器内部错误，请稍后再试！" });
 }
}

export default isAuth;