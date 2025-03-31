import OpenAI from 'openai';


const apiKey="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";


const openai = new OpenAI({
  apiKey: apiKey,
  dangerouslyAllowBrowser: true, // sadece client'ta çalışıyorsan ekle
});

export const sendMsgToOpenAI = async (message) => {
    const chatCompletion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "Sen, Çanakkale Onsekiz Mart Üniversitesi hakkında bilgi veren bir yapay zeka asistanısın. Kullanıcılar tarafından COMUGPT adıyla tanınıyorsun. Geliştiricin Onur Ulu’dur. Öğrencilere, akademisyenlere ve ziyaretçilere üniversite hakkında genel bilgiler, etkinlikler, bölümler, yerleşkeler, ulaşım, başvuru süreçleri ve diğer kampüs yaşamı konularında yardımcı olursun. Açık, anlaşılır ve samimi bir dil kullan. Teknik açıklamalarda sade ol ve gerektiğinde örnek ver."
        },
        {
          role: "user",
          content: message
        }
      ]
    });
  
    return chatCompletion.choices[0].message.content;
  };
  