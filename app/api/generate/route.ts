import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000",
    "X-Title": "Nano Banana Image Generator",
  },
});

export async function POST(req: NextRequest) {
  try {
    const { image, prompt } = await req.json();

    if (!image || !prompt) {
      return NextResponse.json(
        { error: "Image and prompt are required" },
        { status: 400 }
      );
    }

    console.log("Starting image generation with prompt:", prompt);

    // 调用 Gemini 2.5 Flash Image API
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.5-flash-image-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: {
                url: image,
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
      max_tokens: 1024,
      temperature: 0.7,
      // 关键：必须指定 modalities 参数来生成图片
      // @ts-ignore - OpenAI SDK 可能没有这个类型定义
      modalities: ["image", "text"],
    });

    console.log("Full API response:", JSON.stringify(completion, null, 2));

    // 从响应中提取内容
    const message = completion.choices[0]?.message;
    const messageContent = message?.content;

    // @ts-ignore - images 字段可能存在但类型未定义
    const generatedImages = message?.images || [];

    console.log("Message content:", messageContent);
    console.log("Generated images array:", generatedImages);

    // 提取图片 URL
    let imageUrl = null;
    if (generatedImages.length > 0) {
      // images 是一个数组，每个元素是 {type: "image_url", image_url: {url: "..."}}
      const firstImage = generatedImages[0];
      imageUrl = firstImage?.image_url?.url || firstImage?.url;
      console.log("Extracted image URL:", imageUrl?.substring(0, 100) + "...");
    }

    if (!imageUrl && !messageContent) {
      console.error("No content or images in API response");
      console.error("Full completion object:", completion);
      throw new Error("No response from API. Check server logs for details.");
    }

    // 优先返回图片 URL，如果没有就返回文本内容
    const result = imageUrl || messageContent;

    return NextResponse.json({
      success: true,
      result: result,
      generatedImage: result,
    });
  } catch (error: any) {
    console.error("Error generating image:", error);
    console.error("Error details:", error.response?.data || error.message);
    return NextResponse.json(
      {
        error: "Failed to generate image",
        details: error.message,
        debugInfo: error.response?.data || "No additional info"
      },
      { status: 500 }
    );
  }
}
