import { SupportedLanguage } from "@/types/i18n";

export interface ExplainerResponse {
  term: string;
  simpleExplanation: string;
  culturalContext: string;
  examples: string[];
  isAIGenerated: boolean;
}

const TERMINOLOGY_KNOWLEDGE_BASE: Record<string, Record<SupportedLanguage, ExplainerResponse>> = {
  pucca: {
    en: {
      term: "Pucca House",
      simpleExplanation: "A permanent house built with durable, long-lasting materials such as concrete, burnt bricks, stone blocks, cement, or steel.",
      culturalContext: "In national statistics, a Pucca house indicates stable, weather-proof shelter capable of withstanding rain and extreme heat.",
      examples: ["Apartment in a multi-story building", "Brick house with a reinforced concrete (RCC) roof", "Stone masonry home with tile roofing"],
      isAIGenerated: false,
    },
    hi: {
      term: "पक्का मकान (Pucca House)",
      simpleExplanation: "एक स्थायी मकान जो मजबूत और टिकाऊ सामग्री जैसे कंक्रीट, पक्की ईंट, पत्थर, सीमेंट या लोहे से बना होता है।",
      culturalContext: "जनगणना में पक्का मकान मौसम-रोधी और सुरक्षित आवास का प्रतीक माना जाता है।",
      examples: ["कंक्रीट (RCC) की छत वाला ईंट का मकान", "बहुमंजिला इमारत में फ्लैट", "पत्थर और सीमेंट से बना पक्का घर"],
      isAIGenerated: false,
    },
    mr: {
      term: "पक्के घर (Pucca House)",
      simpleExplanation: "काँक्रीट, भाजलेल्या विटा, दगड, सिमेंट किंवा लोखंड यांसारख्या टिकाऊ साहित्यापासून बांधलेले कायमस्वरूपी घर.",
      culturalContext: "जनगणनेमध्ये पक्के घर हे हवामान-प्रतिरोधक आणि सुरक्षित निवाऱ्याचे लक्षण मानले जाते.",
      examples: ["आरसीसी (RCC) स्लॅब असलेले विटांचे घर", "बहुमजली इमारतीमधील सदनिका", "दगड आणि सिमेंटने बांधलेले पक्के घर"],
      isAIGenerated: false,
    },
  },
  kutcha: {
    en: {
      term: "Kutcha House",
      simpleExplanation: "A dwelling constructed using temporary or natural materials such as mud, unburnt bricks, thatch, straw, bamboo, or plastic sheets.",
      culturalContext: "Tracking Kutcha dwellings helps government welfare schemes (like rural housing subsidies) reach families needing safe shelter.",
      examples: ["Mud wall house with thatch/straw roof", "Bamboo frame shelter with tin/tarpaulin cover"],
      isAIGenerated: false,
    },
    hi: {
      term: "कच्चा मकान (Kutcha House)",
      simpleExplanation: "एक आवास जो अस्थायी या प्राकृतिक सामग्री जैसे मिट्टी, कच्ची ईंट, घास-फूस, बांस या प्लास्टिक शीट से बना होता है।",
      culturalContext: "कच्चे मकानों का डेटा सरकारी आवास योजनाओं (जैसे पीएम आवास योजना) को जरूरतमंदों तक पहुंचाने में मदद करता है।",
      examples: ["मिट्टी की दीवारों और घास-फूस की छत वाला घर", "बांस और तिरपाल से बना अस्थायी आश्रय"],
      isAIGenerated: false,
    },
    mr: {
      term: "कच्चे घर (Kutcha House)",
      simpleExplanation: "माती, कच्च्या विटा, गवत, बांबू किंवा ताडपत्री यांसारख्या तात्पुरत्या किंवा नैसर्गिक साहित्यापासून बांधलेले घर.",
      culturalContext: "कच्च्या घरांची आकडेवारी शासकीय गृहनिर्माण योजना गरजू कुटुंबांपर्यंत पोहोचवण्यासाठी उपयुक्त ठरते.",
      examples: ["मातीच्या भिंती व गवताचे छप्पर असलेले घर", "बांबू व पत्र्याचे तात्पुरते घर"],
      isAIGenerated: false,
    },
  },
  head_of_household: {
    en: {
      term: "Head of Household",
      simpleExplanation: "The person acknowledged as the primary decision-maker and family representative by the members living together in the residence.",
      culturalContext: "Can be male or female of any adult age (18+). Does not require property ownership.",
      examples: ["Eldest earning member", "Parent or grandparent who manages family affairs", "Single adult living independently"],
      isAIGenerated: false,
    },
    hi: {
      term: "परिवार का मुखिया (Head of Household)",
      simpleExplanation: "वह व्यक्ति जिसे घर के सभी सदस्य परिवार के मुख्य निर्णयकर्ता और प्रतिनिधि के रूप में स्वीकार करते हैं।",
      culturalContext: "मुखिया पुरुष या महिला कोई भी वयस्क (18+) हो सकता है। इसके लिए संपत्ति का मालिकाना हक होना आवश्यक नहीं है।",
      examples: ["घर के सबसे बड़े कमाने वाले सदस्य", "माता-पिता या दादा-दादी जो पारिवारिक मामलों का प्रबंधन करते हैं", "अकेले रहने वाले वयस्क व्यक्ति"],
      isAIGenerated: false,
    },
    mr: {
      term: "कुटुंब प्रमुख (Head of Household)",
      simpleExplanation: "घरातील सर्व सदस्यांनी मुख्य निर्णय घेणारी व्यक्ती म्हणून मान्य केलेली कुटुंबाची प्रमुख व्यक्ती.",
      culturalContext: "कुटुंब प्रमुख १८ वर्षांपेक्षा जास्त वयाची कोणतीही स्त्री किंवा पुरुष असू शकते. यासाठी मालमत्तेची मालकी आवश्यक नाही.",
      examples: ["कुटुंबातील मुख्य कमावती व्यक्ती", "घरचे व्यवस्थापन सांभाळणारे आई-वडील किंवा आजी-आजोबा", "स्वतंत्र राहणारी प्रौढ व्यक्ती"],
      isAIGenerated: false,
    },
  },
  primary_occupation: {
    en: {
      term: "Primary Economic Activity / Occupation",
      simpleExplanation: "The main work or trade in which a person spent the major part of the preceding year (at least 6 months / 183 days).",
      culturalContext: "Captures formal and informal employment, farming, self-employment, and household business.",
      examples: ["Cultivator / Agricultural laborer", "Teacher, Shopkeeper, or Software Engineer", "Driver, Artisan, or Construction Worker"],
      isAIGenerated: false,
    },
    hi: {
      term: "मुख्य आर्थिक कार्य / व्यवसाय (Primary Occupation)",
      simpleExplanation: "वह मुख्य कार्य या पेशा जिसमें व्यक्ति ने पिछले वर्ष के अधिकांश समय (कम से कम 6 महीने / 183 दिन) कार्य किया हो।",
      culturalContext: "इसमें औपचारिक और अनौपचारिक रोजगार, खेती, स्वरोजगार और पारिवारिक व्यवसाय शामिल हैं।",
      examples: ["किसान / खेतिहर मजदूर", "शिक्षक, दुकानदार या सॉफ्टवेयर इंजीनियर", "कारीगर, ड्राइवर या निर्माण श्रमिक"],
      isAIGenerated: false,
    },
    mr: {
      term: "मुख्य व्यवसाय / आर्थिक कार्य (Primary Occupation)",
      simpleExplanation: "गेल्या वर्षभरात व्यक्तीने बहुतांश काळ (किमान ६ महिने / १८३ दिवस) केलेले मुख्य काम किंवा व्यवसाय.",
      culturalContext: "यामध्ये नोकरी, शेती, स्वयंरोजगार, व्यवसाय आणि असंघटित क्षेत्रातील कामाचा समावेश होतो.",
      examples: ["शेतकरी / शेतमजूर", "शिक्षक, दुकानदार किंवा अभियंता", "कारागीर, चालक किंवा बांधकाम कामगार"],
      isAIGenerated: false,
    },
  },
};

export function explainTerminology(query: string, lang: SupportedLanguage = "en"): ExplainerResponse {
  const normalized = query.toLowerCase().trim();

  for (const [key, langMap] of Object.entries(TERMINOLOGY_KNOWLEDGE_BASE)) {
    if (
      normalized.includes(key) ||
      (key === "pucca" && (normalized.includes("pukka") || normalized.includes("पक्का") || normalized.includes("पक्के"))) ||
      (key === "kutcha" && (normalized.includes("kacha") || normalized.includes("कच्चा") || normalized.includes("कच्चे"))) ||
      (key === "head_of_household" && (normalized.includes("head") || normalized.includes("मुखिया") || normalized.includes("प्रमुख"))) ||
      (key === "primary_occupation" && (normalized.includes("occupation") || normalized.includes("job") || normalized.includes("व्यवसाय") || normalized.includes("काम")))
    ) {
      return langMap[lang] || langMap.en;
    }
  }

  // General helpful fallback
  const fallbackMap: Record<SupportedLanguage, ExplainerResponse> = {
    en: {
      term: query || "Census Question Guidance",
      simpleExplanation: "Census questions collect demographic data to help plan public healthcare, education, transport, and community infrastructure.",
      culturalContext: "All entered information is strictly confidential and protected by national statistical secrecy laws.",
      examples: ["Select the option that most accurately reflects your everyday living condition."],
      isAIGenerated: false,
    },
    hi: {
      term: query || "जनगणना प्रश्न मार्गदर्शन",
      simpleExplanation: "जनगणना के प्रश्न स्वास्थ्य, शिक्षा, परिवहन और सामुदायिक बुनियादी ढांचे की योजना बनाने के लिए जनसांख्यिकीय डेटा एकत्र करते हैं।",
      culturalContext: "आपकी दर्ज की गई सभी जानकारी पूरी तरह से गोपनीय और सुरक्षित रहती है।",
      examples: ["वह विकल्प चुनें जो आपकी सामान्य दैनिक स्थिति को सबसे सही दर्शाता है।"],
      isAIGenerated: false,
    },
    mr: {
      term: query || "जनगणना प्रश्न मार्गदर्शन",
      simpleExplanation: "जनगणनेचे प्रश्न आरोग्य, शिक्षण, वाहतूक आणि पायाभूत सुविधांच्या नियोजनासाठी माहिती गोळा करतात.",
      culturalContext: "आपली भरलेली सर्व माहिती पूर्णपणे गोपनीय आणि सुरक्षित ठेवली जाते.",
      examples: ["आपल्या दैनंदिन परिस्थितीशी सर्वात जास्त जुळणारा पर्याय निवडा."],
      isAIGenerated: false,
    },
  };

  return fallbackMap[lang] || fallbackMap.en;
}
