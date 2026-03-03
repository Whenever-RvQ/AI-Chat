import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import OpenAI from 'openai'
import started from 'electron-squirrel-startup';
//import fs from 'node:fs/promises'
import fs from 'node:fs'
import * as dotenv from 'dotenv'

dotenv.config()


async function chatWithDashscope() {
    // 创建API客户端
  const client = new OpenAI({
    apiKey: process.env.DASHSCOPE_API_KEY, // 替换示例中参数，将your_APIKey替换为真实值，如何获取API Key请查看：https://console.bce.baidu.com/iam/#/iam/apikey/list
    baseURL: process.env.DASHSCOPE_API_URL, // 千帆ModelBuilder平台地址
  });

  // const imgBuffer=await fs.readFile(path.join(__dirname, '../../public/image.png'))
  // const base64Img=imgBuffer.toString('base64')
  const fileObj=await client.files.create({
    file:fs.createReadStream(path.join(__dirname, '../../public/resource.txt')),
    purpose:'file-extract' as any
  })
  try {
    console.log('start...');
    
    // 使用更短的提示词以减少token使用
    //qwen-vl-plus:支持图片处理
    //qwen-flash:简短对话
    //qwen-long:支持长文本，文件处理
    const res =await client.chat.completions.create({
      model: 'qwen-long',
      messages: [
        {
          role:'system',
          content:'You are a helpful assistant that can answer questions about the content of the file.'
        },
        {
          role:'system',
          content:`fileid://${fileObj.id}`
        },
        {
        role: 'user',
        content: '请概括文章讲了什么？'
      },
     
    ],
      stream: true
    });
    
    for await(const chunk of res) {
      console.log('响应内容: %s', chunk.choices[0].delta.content);
    }
  } catch (error: any) {
    console.error('❌ 模型测试失败:', error.message);
    
    if (error.status) {
      console.error('状态码:', error.status);
    }
    
    if (error.status === 401) {
      console.error('认证失败，请检查API密钥是否正确');
    } else if (error.status === 429) {
      console.error('速率限制，请稍后再试或检查配额');
      console.error('如果是TPM限制，请注意减少输入和输出的token数量');
    } else if (error.status === 404) {
      console.error('模型不存在，请检查模型名称');
    } else {
      console.error('其他错误:', error);
    }
  }
}

chatWithDashscope()