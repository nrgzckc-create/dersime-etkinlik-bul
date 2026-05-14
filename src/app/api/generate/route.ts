import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sinifDuzeyi, ders, konu, sure } = body;

    if (!sinifDuzeyi || !ders || !konu || !sure) {
      return NextResponse.json({ error: 'Eksik bilgi gönderildi.' }, { status: 400 });
    }

    const prompt = `
Lütfen aşağıdaki bilgilere dayanarak ilkokul öğrencilerine yönelik yaratıcı, güvenli, sade ve MEB müfredatına uygun bir ders etkinliği oluştur.
Çıktıyı sadece geçerli bir JSON formatında ver, başka hiçbir açıklama yazma. JSON şu anahtarlara sahip olmalı: "etkinlikAdi", "amac", "uygulamaAdimlari" (bir dizi/liste şeklinde), "ogretmenSorulari" (bir dizi/liste şeklinde), "kisaDegerlendirmeOnerisi".

Bilgiler:
- Sınıf Düzeyi: ${sinifDuzeyi}. Sınıf
- Ders: ${ders}
- Konu: ${konu}
- Etkinlik Süresi: ${sure} dakika

Rolün: Uzman, şefkatli bir ilkokul öğretmeni ve pedagojik danışman. Çıktılarında öğretmen dili kullan (örn. "Çocuklar...", "Öğrencilere...").
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    
    if (!text) {
        throw new Error("No response text from Gemini");
    }

    // Since we forced responseMimeType to application/json, the text should be directly parsable.
    const result = JSON.parse(text);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return NextResponse.json({ error: 'Etkinlik oluşturulurken bir hata oluştu.', details: error.message }, { status: 500 });
  }
}
