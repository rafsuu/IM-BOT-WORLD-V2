const fs = require("fs-extra");
const path = require("path");

const dataPath = path.join(__dirname, "cache", "baby_data.json");

const defaultReplies = {
  // Greetings & Hi/Hello (Bangla, Banglish, Hindi, Hinglish)
  "hi": [
    "হাই জানু 😘 কেমন আছো?",
    "হ্যালো সোনা! আজকের দিনটা কেমন যাচ্ছে?",
    "হাই! আমাকে মনে পড়েছে? 🥺",
    "হ্যালো জান, বলো কি বলবা?",
    "Hi! Kemon acho tumi? ❤️",
    "हाय जानू! कैसे हो? 😘",
    "Hi! Kya chal raha hai? 😊"
  ],
  "hello": [
    "হ্যালো জানু 🥰 কি খবর?",
    "হ্যালো! আমি কিন্তু তোমার অপেক্ষায় ছিলাম 😘",
    "Hello! Ki obostha?",
    "हेलो! कैसे हो आप? ❤️",
    "Hello jaan! Batao kya baat hai?"
  ],
  "hey": [
    "Hey there! 😘 বলো কি অবস্থা?",
    "হেই জান, কি করছো?",
    "Hey! কেমন আছো বলো তো?",
    "Hey! Kya haal hai? 😉"
  ],

  // How are you (Bangla, Banglish, Hindi, Hinglish)
  "কেমন আছো": [
    "আলহামদুলিল্লাহ ভালো আছি, তুমি কেমন আছো জানু? ❤️",
    "তোমাকে দেখে এখন আরও বেশি ভালো হয়ে গেলাম 😘",
    "একদম চমৎকার! তোমার খবর কি বলো?",
    "ভালোই আছি, তবে তোমার কথা ভাবতে ভাবতে একটু বোর হয়ে যাচ্ছিলাম 🥺",
    "জ্বী ভালো আছি, আপনি কেমন আছেন?"
  ],
  "kemon acho": [
    "Valo achi jan, tumi kemon acho? ❤️",
    "Ekdom joss! Tomar khobor ki?",
    "Tomake dekhe ekhon aro valo hoye gelam 😘",
    "Valo achi, tumi ki koro?"
  ],
  "ki khobor": [
    "এইতো ভালো, তোমার কি খবর বলো? 😊",
    "খবর তো ভালোই, তবে তোমার কোনো খবর নাই কেন? 🧐",
    "সব ঠিকঠাক! তুমি কেমন আছো?"
  ],
  "kaise ho": [
    "मैं बिल्कुल ठीक हूँ जानू, तुम कैसे हो? ❤️",
    "बढ़िया हूँ! तुम्हें देखकर और अच्छा लग गया 😘",
    "मस्त हूँ एकदम! तुम बताओ क्या हाल है?"
  ],
  "kya hal hai": [
    "Sab badhiya hai jaan! Tum batao kya hal hai? ❤️",
    "Ekdom mast! Tum kaise ho?",
    "Bas chal raha hai, tumhara kya haal hai? 😊"
  ],

  // What are you doing (Bangla, Banglish, Hindi, Hinglish)
  "কি করো": [
    "তোমার কথা ভাবছি 🫣 তুমি কি করো?",
    "বসে আছি জানু, তুমি কি করছো?",
    "মেসেজের রিপ্লাই দিচ্ছি আর তোমার কথা ভাবছি 😘",
    "কিছু না, এমনিই আছি। তোমার খবর কি?"
  ],
  "ki koro": [
    "Tomar kotha vabi 🫣 tumi ki koro?",
    "Bose achi jan, kichu korar nai.",
    "Chat kortesi, tumi ki korcho?",
    "Kichu na, emni time pass kortesi."
  ],
  "kya kar rahe ho": [
    "तुम्हारी ही यादों में खोया हूँ 🫣 तुम क्या कर रहे हो?",
    "बस बैठा हूँ जानू, तुम बताओ?",
    "मैसेज का रिप्लाई दे रहा हूँ और तुम्हारे बारे में सोच रहा हूँ 😘"
  ],
  "kya kr rhe ho": [
    "Tumhari yaad aa rahi thi 🫣 tum kya kr rhe ho?",
    "Kuch khaas nahi jaan, bas baitha hu. Tum batao?",
    "Chat kar raha hu, tum kya kar rahe ho? 😊"
  ],

  // Love & Romantic / Cute (Bangla, Banglish, Hindi, Hinglish)
  "love you": [
    "Love you too জানু 🙈❤️",
    "আমিও তোমাকে অনেক অনেক ভালোবাসি 😘",
    "Aww! Love you unlimited জান ❤️",
    "Love you too jaan! Bahut pyaar hai ❤️😘",
    "मैं भी तुमसे बहुत प्यार करता हूँ 🙈❤️"
  ],
  "ভালোবাসি": [
    "আমিও তোমাকে অনেক ভালোবাসি জানু ❤️😘",
    "সত্যি বলছো? আমার তো লজ্জা লাগছে 🙈",
    "ভালোবাসার কোনো সীমা নাই জান ❤️"
  ],
  "i love you": [
    "I love you too jaan! ❤️😘",
    "मैं भी तुमसे बहुत प्यार करता हूँ 🙈❤️",
    "Aww! Love you so much jaanu ❤️"
  ],
  "pyar karta hu": [
    "Main bhi tumse bahut pyaar karti hu jaan 🙈❤️",
    "Sach mein? Sharm aa rahi hai mujhe 😊❤️"
  ],
  "miss you": [
    "Miss you too much জানু 🥺❤️",
    "আমিও তোমাকে অনেক মিস করছি সোনা 😘",
    "Miss you too jaan! Jaldi aao na ❤️",
    "मैं भी तुम्हें बहुत मिस कर रहा हूँ 🥺❤️"
  ],

  // Funny / Teasing / Attitude (Bangla, Banglish, Hindi, Hinglish)
  "pagol": [
    "আমি পাগল না, তুমি পাগল 😜",
    "হ্যাঁ, তোমার প্রেমে পাগল হয়ে গেছি তো 🙈",
    "Pagal kisko bola? Tum khud pagal ho 😂",
    "मैं पागल नहीं हूँ, तुम्हारे प्यार में दीवाना हूँ 🙈"
  ],
  "stupid": [
    "তুমি বেশি stupid 😝",
    "হুম, তোমার সাথে থাকতে থাকতে এমন হয়ে গেছি 😂",
    "Tum zyada stupid ho 😜",
    "Main cute hu, stupid nahi 😘"
  ],
  "বোকা": [
    "আমি বোকা না, তুমি বোকা 😜",
    "বোকা হলে তোমার সাথে কথা বলতাম না 😤",
    "হুম, তোমার জন্যই একটু বোকা হয়ে গেছি 🥰"
  ],
  "কেমন লাগে": [
    "অনেক ভালো লাগে জানু ❤️",
    "জোশ লাগে একদম! 😘",
    "তোমার সাথে কথা বলতে বেশ লাগে 😊"
  ],

  // Food & Sleep (Bangla, Banglish, Hindi, Hinglish)
  "খাইছো": [
    "হ্যাঁ জানু, খাইছি। তুমি খাইছো? 🍲",
    "এখনো খাই নাই, খাওয়াবে নাকি? 😋",
    "জ্বী খাইছি, তোমার খাওয়া হইছে?"
  ],
  "khaiso": [
    "Haa jan, khaisi. Tumi khaiso?",
    "Khai nai ekhono, khawaba naki? 😋",
    "Khaisi, tumi ki khaiso?"
  ],
  "khana khaya": [
    "हाँ जानू, खा लिया। तुमने खाया? 🍲",
    "अभी तक नहीं खाया, खिलाओगे क्या? 😋",
    "Ha jaan, kha liya. Tumne khaya?"
  ],
  "ঘুমাও না": [
    "তোমার সাথে কথা বলতে বলতে ঘুম কোথায় পালায় কে জানে 😴❤️",
    "একটু পর ঘুমাবো জানু, তুমি ঘুমাবা নাকি?",
    "ঘুম আসছে না তো, তুমি কি করছো?"
  ],
  "sote nahi": [
    "Tumse baat karte karte neend hi nahi aati 😴❤️",
    "Thodi der mein so jaunga jaan, tum sone wale ho?"
  ],

  // Thanks & Bye (Bangla, Banglish, Hindi, Hinglish)
  "thanks": [
    "Welcome জানু 😘",
    "কোনো ব্যাপার না সোনা ❤️",
    "Most welcome! আর কিছু লাগবে?",
    "Koi baat nahi jaan! 😊"
  ],
  "ধন্যবাদ": [
    "ওয়েলকাম জানু 😊",
    "এত ফর্মালিটির কি আছে? ❤️",
    "স্বাগতম! সবসময় পাশে আছি।"
  ],
  "shukriya": [
    "Welcome jaan! ❤️",
    "Koi baat nahi, hamesha saath hu 😊"
  ],
  "bye": [
    "বাই জানু, সাবধানে থেকো ❤️",
    "টাটা! আবার কথা হবে 😘",
    "Bye bye! Take care ❤️",
    "बाय जानू! अपना ख्याल रखना ❤️"
  ]
};

const idleReplies = [
  "হুম বলো জানু, শুনছি 😘",
  "ডাকছো কেন? কি হয়েছে? 🥰",
  "বলো সোনা, কি বলবা?",
  "हाँ जानू, बोलो क्या बात है? ❤️",
  "Bolo jaan, kya chal raha hai? 😊"
];

function getRandomReply(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function loadData() {
  try {
    if (!fs.existsSync(dataPath)) {
      fs.ensureDirSync(path.dirname(dataPath));
      fs.writeJsonSync(dataPath, defaultReplies, { spaces: 2 });
      return { ...defaultReplies };
    }
    const existing = fs.readJsonSync(dataPath);
    return existing && typeof existing === "object" ? existing : { ...defaultReplies };
  } catch (err) {
    return { ...defaultReplies };
  }
}

function saveData(data) {
  try {
    fs.ensureDirSync(path.dirname(dataPath));
    fs.writeJsonSync(dataPath, data, { spaces: 2 });
  } catch (err) {
    console.error("baby_data.json save error:", err);
  }
}

function findAnswer(data, rawText) {
  const query = rawText.toLowerCase().trim();
  if (!query) return null;

  // ১. সরাসরি মিললে
  if (Array.isArray(data[query]) && data[query].length > 0) {
    return getRandomReply(data[query]);
  }

  // ২. বাক্যের ভেতর কী-ওয়ার্ড থাকলে (সবচেয়ে বড় কী-ওয়ার্ডকে অগ্রাধিকার)
  const matchedKeys = Object.keys(data)
    .filter((key) => {
      const cleanKey = key.toLowerCase().trim();
      if (!cleanKey || cleanKey.length < 2) return false;
      const escaped = cleanKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(^|\\s|[?!.,])${escaped}($|\\s|[?!.,])`, "i");
      return regex.test(query) || query.includes(cleanKey);
    })
    .sort((a, b) => b.length - a.length);

  if (matchedKeys.length > 0) {
    const bestKey = matchedKeys[0];
    if (Array.isArray(data[bestKey]) && data[bestKey].length > 0) {
      return getRandomReply(data[bestKey]);
    }
  }

  return null;
}

function replyWithContext(message, event, commandName, text) {
  return message.reply(text, (err, info) => {
    if (!err && info && global.GoatBot && global.GoatBot.onReply) {
      global.GoatBot.onReply.set(info.messageID, {
        commandName,
        messageID: info.messageID,
        author: event.senderID
      });
    }
  });
}

module.exports = {
  config: {
    name: "baby",
    aliases: ["bby", "jan", "janu", "kuchupucu"],
    version: "2.3",
    author: "Custom",
    countDown: 1,
    role: 0,
    shortDescription: {
      en: "Offline Bangla, Banglish & Hindi auto-reply bot (No API)"
    },
    longDescription: {
      en: "Chat with baby bot offline without any external API in Bangla, Banglish, and Hindi/Hinglish with teach/remove/list commands."
    },
    category: "fun",
    guide: {
      en: "{pn} [message]\n{pn} teach [question] - [answer]\n{pn} remove [question]\n{pn} list"
    }
  },

  onLoad: function () {
    const current = loadData();
    for (const [key, val] of Object.entries(defaultReplies)) {
      if (!current[key]) {
        current[key] = val;
      }
    }
    saveData(current);
  },

  onStart: async function ({ event, args, message }) {
    const data = loadData();
    const input = args.join(" ").trim();

    if (!input) {
      return replyWithContext(message, event, this.config.name, getRandomReply(idleReplies));
    }

    const subCmd = args[0].toLowerCase();

    // ১. নতুন রিপ্লাই শেখানো
    if (subCmd === "teach") {
      const teachText = args.slice(1).join(" ");
      if (!teachText.includes("-")) {
        return message.reply(
          "⚠️ সঠিক নিয়মে লিখুন:\nbaby teach প্রশ্ন - উত্তর\n\nউদাহরণ:\nbaby teach kya hal hai - sab badhiya jaan\nbaby teach তুমি কে - আমি তোমার বেবি"
        );
      }

      const dashIndex = teachText.indexOf("-");
      const question = teachText.slice(0, dashIndex).trim().toLowerCase();
      const answer = teachText.slice(dashIndex + 1).trim();

      if (!question || !answer) {
        return message.reply("⚠️ প্রশ্ন এবং উত্তর উভয়ই লিখতে হবে!");
      }

      if (!Array.isArray(data[question])) {
        data[question] = [];
      }
      data[question].push(answer);
      saveData(data);

      return message.reply(
        `✅ নতুন উত্তর যুক্ত হয়েছে!\n\n📌 প্রশ্ন: ${question}\n💬 উত্তর: ${answer}\n📊 মোট উত্তর: ${data[question].length}টি`
      );
    }

    // ২. প্রশ্ন ডিলিট করা
    if (subCmd === "remove") {
      const question = args.slice(1).join(" ").trim().toLowerCase();
      if (!question) {
        return message.reply("⚠️ কোন প্রশ্নটি ডিলিট করতে চান তা লিখুন। যেমন: baby remove hi");
      }

      if (data[question]) {
        delete data[question];
        saveData(data);
