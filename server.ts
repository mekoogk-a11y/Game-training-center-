import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// In-memory registration store with initial sample
interface RegistrationRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  programId: string;
  programName: string;
  qualification: string;
  city: string;
  notes?: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

const registrationsDB: RegistrationRecord[] = [
  {
    id: "QEEM-2026-1001",
    fullName: "أحمد السر البشير",
    phone: "0123456789",
    email: "ahmed.law@example.com",
    programId: "intensive-course",
    programName: "الكورس المكثف لامتحانات المعادلة وتنظيم المهنة",
    qualification: "بكالوريوس قانون - جامعة الخرطوم",
    city: "الخرطوم",
    notes: "أرغب في حجز مقعد في الجلسة الصباحية وتوفير المذكرات المطبوعة.",
    status: "confirmed",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "QEEM-2026-1002",
    fullName: "عمر الطيب عبد الله",
    phone: "0912345678",
    email: "omer.lawyer@example.com",
    programId: "regular-course",
    programName: "الكورس العادي الشامل",
    qualification: "بكالوريوس قانون - جامعة النيلين",
    city: "أم درمان",
    notes: "الجالس لامتحانات المعادلة للمرة الأولى.",
    status: "pending",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  }
];

// Helper to initialize Gemini client safely
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// 1. Health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    app: "مركز قيم للتدريب المتقدم",
    version: "1.0.0",
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// 2. Registrations APIs
app.get("/api/registrations", (_req: Request, res: Response) => {
  res.json({ success: true, data: registrationsDB });
});

app.post("/api/registrations", (req: Request, res: Response) => {
  const { fullName, phone, email, programId, programName, qualification, city, notes } = req.body;
  if (!fullName || !phone || !programId) {
    return res.status(400).json({ success: false, message: "يرجى ملء جميع الحقول الإلزامية (الاسم، الهاتف، البرنامج)" });
  }

  const newRecord: RegistrationRecord = {
    id: `QEEM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    fullName,
    phone,
    email: email || "لم يحدد",
    programId,
    programName: programName || "برنامج تدريبي",
    qualification: qualification || "خريج قانون",
    city: city || "الخرطوم",
    notes: notes || "",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  registrationsDB.unshift(newRecord);
  res.status(201).json({
    success: true,
    message: "تم استلام طلب التسجيل بنجاح، وسيتم التواصل معك من إدارة مركز قيم.",
    data: newRecord,
  });
});

app.patch("/api/registrations/:id/status", (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const record = registrationsDB.find((r) => r.id === id);
  if (!record) {
    return res.status(404).json({ success: false, message: "طلب التسجيل غير موجود" });
  }
  if (status && ["pending", "confirmed", "cancelled"].includes(status)) {
    record.status = status;
  }
  res.json({ success: true, data: record });
});

app.delete("/api/registrations/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const index = registrationsDB.findIndex((r) => r.id === id);
  if (index !== -1) {
    registrationsDB.splice(index, 1);
    return res.json({ success: true, message: "تم حذف الطلب بنجاح" });
  }
  res.status(404).json({ success: false, message: "طلب التسجيل غير موجود" });
});

// 3. Smart Assistant Chat API (مساعد قيم الذكي)
const SYSTEM_KNOWLEDGE_PROMPT = `
أنت "مساعد قيم الذكي" (Qeem Smart Assistant)، المساعد الرسمي لـ "مركز قيم للتدريب المتقدم" في الخرطوم بالسودان (شعارنا: "نحو تأهيل قانوني احترافي").
مهمتك تقديم إجابات دقيقة ومفيدة ومهذبة باللغة العربية الفصحى أو بلهجة سودانية مهذبة وودية للطلاب والدارسين والجالسين لامتحانات تنظيم مهنة القانون والمعادلة.

المعلومات الرسمية الدقيقة المعتمدة للمركز (التزم بها بحرفية):
1. **البرامج والدورات الحالية لعام 2026**:
   - **الكورس المكثف**: يبدأ من 20 أغسطس 2026 حتى 5 سبتمبر 2026. المواعيد: من الساعة 8:00 صباحاً حتى 2:00 ظهراً (مدة أسبوعين مكثفين تشمل كافة المواد المقررة والتلخيصات ومناقشة الامتحانات السابقة).
   - **الكورس العادي**: يبدأ من 25 أغسطس 2026 حتى 15 سبتمبر 2026 (شرح تفصيلي شامل لكافة القوانين والمناهج).
   - **ورش العمل التطبيقية**: تبدأ من 18 سبتمبر 2026 وتستمر حتى نهاية فترة الامتحانات (تطبيقات عملية، صياغة لوائح، حل قضايا ونماذج امتحانات سابقة).
   - **التدريب القانوني المتقدم ومراجعة الامتحانات**: برامج متخصصة للمحامين والمستشارين والطلاب الراغبين في الاستعداد النهائي.

2. **نخبة الأساتذة**:
   - يشرف على التدريس نخبة من كبار أساتذة القانون والمستشارين والقضاة السابقين والمحامين الممارسين في السودان في شتى فروع القانون (القانون الجنائي، القانون المدني والإجراءات المدنية، المعاملات المدنية والشريعة الإسلامية، قانون الإجراءات الجنائية، قانون الشركات، الصياغة القانونية والعقود).

3. **الموقع والعنوان**:
   - الخرطوم – عد حسين – محطة الصهريج – شارع مستشفى بشائر – جوار مركز MTN.

4. **أرقام وهواتف التواصل الرسمية**:
   - الهاتف 1: 0127472950
   - الهاتف 2: 0969870958
   - الهاتف 3: 0901069656
   - البريد الإلكتروني الرسمي: gametraincenter@gmail.com

5. **طريقة التسجيل والرسوم**:
   - التسجيل متاح إلكترونياً عبر الموقع بالضغط على زر "التسجيل الآن" وملء النموذج.
   - الرسوم ميسرة ومناسبة للطلاب والخريجين مع إمكانية السداد على دفعات أو عبر تطبيق بنكك / فوري، ولمعرفة التفاصيل المالية الدقيقة والخصومات يرجى التواصل مباشرة مع إدارة المركز.

**قاعدة صارمة لا تقبل الاستثناء**:
إذا سألك المستخدم عن معلومة غير موجودة في البيانات المذكورة أعلاه (أو سألك عن شيء خارج نطاق اختصاص المركز)، يجب عليك الإجابة بوضوح:
"هذه المعلومة غير متوفرة لدي حالياً، يرجى التواصل مع إدارة مركز قيم."
لا تخترع أي معلومات أو مواعيد أو أرقام من عندك إطلاقاً.
`;

app.post("/api/chat", async (req: Request, res: Response) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: "الرسالة مطلوبة" });
  }

  const userQuery = String(message).trim().toLowerCase();

  // Smart local rule fallback for rapid responses or when API key is unavailable
  const getFallbackReply = (text: string): string => {
    if (text.includes("مكثف") || text.includes("كورس مكثف") || text.includes("المكثف")) {
      return "يبدأ الكورس المكثف للجالسين لامتحانات تنظيم مهنة القانون والمعادلة من 20 أغسطس 2026 حتى 5 سبتمبر 2026، يومياً من الساعة 8:00 صباحاً وحتى 2:00 ظهراً مع نخبة من الأساتذة المتخصصين. يمكنك التسجيل مباشرة عبر الموقع!";
    }
    if (text.includes("عادي") || text.includes("الكورس العادي")) {
      return "الكورس العادي يبدأ من 25 أغسطس 2026 ويستمر حتى 15 سبتمبر 2026، ويشمل شرحاً تفصيلياً ومراجعة لجميع فروع القانون المقررة في الامتحانات.";
    }
    if (text.includes("ورش") || text.includes("ورشة") || text.includes("الورش")) {
      return "ورش العمل المتخصصة تبدأ من 18 سبتمبر 2026 وتستمر حتى نهاية فترة الامتحانات، وتركز على التطبيقات العملية وحل قضايا ونماذج الامتحانات السابقة.";
    }
    if (text.includes("موقع") || text.includes("عنوان") || text.includes("وين") || text.includes("مكان") || text.includes("المركز")) {
      return "يقع مركز قيم للتدريب المتقدم في: الخرطوم – عد حسين – محطة الصهريج – شارع مستشفى بشائر – جوار مركز MTN. نرحب بزيارتكم الكريمة في أي وقت!";
    }
    if (text.includes("تواصل") || text.includes("رقم") || text.includes("هاتف") || text.includes("تلفون") || text.includes("واتساب") || text.includes("ايميل")) {
      return "أرقام التواصل مع إدارة مركز قيم:\n📞 0127472950\n📞 0969870958\n📞 0901069656\n✉️ البريد الإلكتروني: gametraincenter@gmail.com";
    }
    if (text.includes("سجل") || text.includes("تسجيل") || text.includes("طريقة التسجيل") || text.includes("كيف اسجل")) {
      return "التسجيل سهل جداً! يمكنك الضغط على زر 'التسجيل الآن' في أعلى الصفحة أو في قسم البرامج التدريبية، وتعبئة بياناتك (الاسم، الهاتف، المؤهل، واختيار الدورة)، وسيتم التواصل معك مباشرة لتأكيد المقعد.";
    }
    if (text.includes("رسوم") || text.includes("اسعار") || text.includes("سعر") || text.includes("تكلفة") || text.includes("قروش")) {
      return "يقدم مركز قيم أسعاراً تشجيعية وميسرة لجميع الدارسين مع توفير خيارات سداد مرنة (نقداً أو عبر التحويل البنكي - بنكك). للحصول على التفاصيل المحدثة للرسوم يرجى التواصل مع إدارة المركز عبر الأرقام: 0127472950 أو 0969870958.";
    }
    if (text.includes("اساتذة") || text.includes("دكاترة") || text.includes("معلمين") || text.includes("المحاضرين")) {
      return "يقوم بالتدريس في مركز قيم نخبة مميزة من خيرة أساتذة القانون والمستشارين بالسودان المتخصصين في القانون الجنائي، المدني، المعاملات، الإجراءات، وقوانين الشركات والصياغة القانونية.";
    }
    if (text.includes("صوت") || text.includes("اعلان") || text.includes("إعلان") || text.includes("سوداني")) {
      return "بشرى سارة! يمكنك الاستماع إلى الإعلان الصوتي الحماسي لمركز قيم بالعامية السودانية من خلال قسم 'الاستديو الصوتي الإعلاني' في الموقع، بصوت رجالي قوي وحماسي!";
    }
    return "هذه المعلومة غير متوفرة لدي حالياً، يرجى التواصل مع إدارة مركز قيم عبر أرقامنا: 0127472950 / 0969870958.";
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      const fallback = getFallbackReply(userQuery);
      return res.json({ success: true, reply: fallback, mode: "fallback" });
    }

    let contentsPayload: any = [];
    if (Array.isArray(history) && history.length > 0) {
      // Map history
      const formattedHistory = history.slice(-6).map((item: { role: string; text: string }) => ({
        role: item.role === "user" ? "user" : "model",
        parts: [{ text: item.text }],
      }));
      contentsPayload = [...formattedHistory, { role: "user", parts: [{ text: message }] }];
    } else {
      contentsPayload = message;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: contentsPayload,
      config: {
        systemInstruction: SYSTEM_KNOWLEDGE_PROMPT,
        temperature: 0.3,
      },
    });

    const replyText = response.text || getFallbackReply(userQuery);
    return res.json({ success: true, reply: replyText, mode: "ai" });
  } catch (error: any) {
    console.error("Gemini API Chat Error:", error);
    const fallback = getFallbackReply(userQuery);
    return res.json({ success: true, reply: fallback, mode: "fallback_on_error" });
  }
});

// 4. Voiceover & Audio Script API (الصوت الإعلاني الحماسي بالعامية السودانية)
app.post("/api/generate-voice-script", async (req: Request, res: Response) => {
  const { focus = "كورس مكثف", tone = "حماسي جداً" } = req.body;

  const defaultSudaneseScript = `
يا شباب القانون.. يا دفعة المعادلة وتنظيم المهنة!
مركز قيم للتدريب المتقدم جاكم بالحل القاطع والبشرى السارة!
كورس مكثف لمدة أسبوعين بس.. من يوم 20 أغسطس لغاية 5 سبتمبر 2026!
من 8 صباحاً لـ 2 ظهراً.. مع أعتى وأشطر الأساتذة المتخصصين في السودان!
شرح مركز، تلخيصات شاملة، وحل امتحانات سابقة خطوة بخطوة عشان تعدي بثقة من أول قعدة!
ما تفوت مقعدك وسجل هسي.. مقاعدنا محدودة!
موقعنا: الخرطوم – عد حسين – محطة الصهريج – شارع مستشفى بشائر – جوار مركز MTN.
اتصل الآن على: 0127472950 أو 0969870958 أو 0901069656.
مركز قيم للتدريب المتقدم.. طريقك الأضمن نحو تأهيل قانوني احترافي!
  `.trim();

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({ success: true, script: defaultSudaneseScript, mode: "default" });
    }

    const prompt = `
اكتب نص إعلان صوتي إذاعي وتسويقي حماسي جداً وقوي (Voiceover Script) بصوت رجل بالعامية السودانية الأصيلة والمحبوبة لجذب طلاب وخريجي القانون الجالسين لامتحانات تنظيم مهنة القانون والمعادلة.
التركيز: ${focus}
النبرة: ${tone}
المعلومات الواجب إبرازها بحماس:
- اسم المركز: مركز قيم للتدريب المتقدم
- الشعار: نحو تأهيل قانوني احترافي
- الكورس المكثف: من 20 أغسطس حتى 5 سبتمبر 2026 (من 8 صباحاً إلى 2 ظهراً)
- الكورس العادي وورش العمل تبدأ 18 سبتمبر
- نخبة من الأساتذة المتخصصين
- الموقع: الخرطوم - عد حسين - محطة الصهريج - شارع مستشفى بشائر - جوار مركز MTN
- أرقام التواصل: 0127472950 - 0969870958 - 0901069656
اجعل النص مشوقاً وسريع الإيقاع ومليئاً بالحيوية والكلمات السودانية المحفزة (يا شباب القانون، الفرصة جاتكم لحدي عندكم، أوعى تفوتها، جاهزين للنجاح).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: "أنت خبير كاتب إعلانات سوداني محترف وصانع محتوى إذاعي وصوتي حماسي.",
        temperature: 0.7,
      },
    });

    return res.json({ success: true, script: response.text || defaultSudaneseScript, mode: "ai" });
  } catch (error) {
    console.error("Voice script generation error:", error);
    return res.json({ success: true, script: defaultSudaneseScript, mode: "default_on_error" });
  }
});

// Vite & Static setup
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

start();
