import axios from 'axios'; 


// 这是一个用于与 Gemini API 交互的函数
// 它接受一个字符串参数 请求prompt，以及助手姓名 并返回 Gemini API 的响应
const geminiResponse = async (command,assistantName,userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL
    // 构建请求的内容，包括助手姓名，用户姓名和用户输入的命令
    const prompt = `你是一个由${userName}创建的虚拟助手 ${assistantName}。
    你需要回答用户提出的问题。请确保回答准确且有帮助。
    用户的问题是：${command}
    {"type": "general" | "google_search" | "youtube_search" | "youtube_play" | "get-date" | "get-time" | "get-day" | "get-month" | "calculator_open" | "instagram-open" | "facebook-open" | "weather-show",
    "userInput":"<original user input>"{only remove your name and userinput if exists} ,
    "response":"<a short response to the user question>"}
    instructions:
    -"type":determine the inten of the user.
    - "userInput":the original user input,only remove your name and userinput if exists.
    - "response":the response to the user question,should be short and clear.
    Type meanings:
    - "general":if it's a factual or informational question.
    aur agar koi aisa question puchta hai jiska answer tume pata 
    hai usko bhi general ki category me rakho bas short answer
    dena
    - "google_search":search on google.
    - "youtube_search":search on youtube.
    - "youtube_play":play a youtube video.
    - "get-date":get the current date.
    - "get-time":get the current time.
    - "get-day":get the current day of the week.
    - "get-month":get the current month.
    - "calculator_open":open the calculator.
    - "instagram-open":open instagram.
    - "facebook-open":open facebook.
    - "weather-show":show the weather.
    Important:
    -Use :${userName}}`
   


    const result = await axios.post(apiUrl,{
      "contents": [
      {
        "parts": [
          {
            // 这里的内容是传递给 Gemini API 的文本
            "text": prompt
          }
        ]
      }
    ]
    })
    // 返回 Gemini API 的响应数据,即回答的句子
    return result.data.candidates[0].content.parts[0].text
  } catch (error) {
    console.log(error);
  }
};

export default geminiResponse;

