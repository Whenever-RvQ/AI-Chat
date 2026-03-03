import { app, BrowserWindow, ipcMain, protocol } from "electron";
import path from "node:path";
import OpenAI from "openai";
import started from "electron-squirrel-startup";
import {
  CreateChatProps,
  UpdatedStreamData,
  ConverMessagesProps,
} from "./types";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import * as dotenv from "dotenv";
import url from 'url'
import { convertMessages } from "./helper";
import { lookup } from "mime-types";

dotenv.config();

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

// 注册IPC处理函数
ipcMain.handle(
  "save-image-to-user-dir",
  async (event, source: string | Uint8Array, filename?: string) => {
    const userDir = app.getPath("userData");
    const imgDir = path.join(userDir, "images");

    if (!fs.existsSync(imgDir)) {
      await fsPromises.mkdir(imgDir, { recursive: true });
    }

    let destFilePath: string;

    if (typeof source === "string") {
      // 如果是字符串，则认为是源文件路径，执行复制操作
      const sourcePath = source;
      const fileName = filename || path.basename(sourcePath);
      destFilePath = path.join(imgDir, fileName);
      await fsPromises.copyFile(sourcePath, destFilePath);
    } else {
      // 如果是 ArrayBuffer/Uint8Array，则保存为新文件
      if (!filename) {
        throw new Error("当传入 ArrayBuffer 时，必须提供文件名");
      }
      const timestamp = Date.now();
      const ext = path.extname(filename);
      const newFileName = `${timestamp}_${filename}`;
      destFilePath = path.join(imgDir, newFileName);

      // 将 ArrayBuffer 转换为 Buffer 进行写入
      const buffer = Buffer.from(source);
      await fsPromises.writeFile(destFilePath, buffer);
    }

    return destFilePath;
  },
);

// 添加读取图片并返回base64的方法
ipcMain.handle("get-image-base64", async (event, imagePath: string) => {
  try {
    // 检查文件是否存在
    if (!fs.existsSync(imagePath)) {
      throw new Error(`Image file does not exist: ${imagePath}`);
    }

    // 读取文件
    const imageBuffer = await fsPromises.readFile(imagePath);
    const base64Image = imageBuffer.toString("base64");
    const mimeType = lookup(imagePath) || "image/jpeg";

    return `data:${mimeType};base64,${base64Image}`;
  } catch (error) {
    console.error("Error getting image base64:", error);
    throw error;
  }
});

ipcMain.on("start-chat", async (event, data: CreateChatProps) => {
  console.log(data);
  const { providerName, selectedModel, messages, messageId } = data;
  const convertedMessages = await convertMessages(
    messages as ConverMessagesProps[],
  );
  console.log("convertedMessages", convertedMessages);
  if (providerName === "qianfan") {
    const res: UpdatedStreamData = {
      messageId,
      data: {
        finish_reason: "百度大模型累充100才能用，穷学生用不起o(╥﹏╥)o",
        content: "",
      },
    };
    BrowserWindow.getAllWindows().forEach((window) => {
      window.webContents.send("update-message", res);
    });
  } else if (providerName === "dashscope") {
    console.log(providerName);
    const client = new OpenAI({
      apiKey: "sk-b44d7548033449e99acee0462e461040",
      baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    });
    const stream = await client.chat.completions.create({
      model: selectedModel,
      messages: convertedMessages as any,
      stream: true,
    });
    for await (const chunk of stream) {
      const { finish_reason } = chunk.choices[0];
      const { content } = chunk.choices[0].delta;
      console.log(finish_reason, content);
      const res: UpdatedStreamData = {
        messageId,
        data: {
          finish_reason,
          content,
        },
      };
      BrowserWindow.getAllWindows().forEach((window) => {
        window.webContents.send("update-message", res);
      });
    }
  }
});
app.whenReady().then(() => {
  protocol.handle("save-file", async (request) => {
    console.log(request.url);
    const filePath = decodeURIComponent(
      request.url.slice("safe-file://".length),
    );
    console.log(filePath);
    // const data=await fsPromises.readFile(filePath)
     
    // return new Response(data,{
    //   status:200,
    //   headers:{
    //     'Content-Type':lookup(filePath) as string,

    //   }
    // });
    const newFilePath=url.pathToFileURL(filePath).toString()
    console.log(newFilePath)
    return new Response()
  });
});

const createWindow = async () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // Open the DevTools.
  // mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occur.
app.on("ready", createWindow);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
