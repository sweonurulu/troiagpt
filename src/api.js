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
  