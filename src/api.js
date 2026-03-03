import OpenAI from "openai";

export const sendMsgToTroiaGPT = async (message) => {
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
      model: "gpt-4o-mini", // Kendi TroiaGPT modelin varsa burayı değiştir
      messages: [
        {
          role: "system",
          content:
            "Sen TroiaGPT olarak görev yapan, Türkçe sorulara yanıt veren bir yapay zeka asistanısın.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    return chatCompletion.choices[0].message.content;

  } catch (error) {
    console.error("TroiaGPT Hatası:", error);
    console.error("Detay:", error.message);
    console.error("Response:", error.response);
    return "TroiaGPT ile bağlantı hatası oluştu.";
  }
};