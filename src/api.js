import OpenAI from "openai";

export const sendMsgToOpenAI = async (message) => {
  try {
    const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

    if (!apiKey) {
      console.error("ENV KEY:", apiKey);
      throw new Error("API key bulunamadı. .env dosyasını kontrol edin.");
    }

    const openai = new OpenAI({
      apiKey: apiKey,
      dangerouslyAllowBrowser: true,
    });

    const chatCompletion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Sen, Çanakkale Onsekiz Mart Üniversitesi hakkında bilgi veren bir yapay zeka asistanısın. COMUGPT olarak biliniyorsun.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    return chatCompletion.choices[0].message.content;

  } catch (error) {
    console.error("OpenAI Hatası:", error);
    console.error("Detay:", error.message);
    console.error("Response:", error.response);
    return "API bağlantı hatası oluştu.";
  }
};