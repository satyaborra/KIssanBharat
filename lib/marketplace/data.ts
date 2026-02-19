
import { Droplets, Hammer, ShoppingBag, Sprout, Wheat, Zap } from "lucide-react";
import { Language } from "@/lib/i18n/translations";

export interface Product {
    id: string;
    name: string;
    category: CategoryId;
    price: number;
    image: string; // URL or placeholder
    rating: number;
    reviews: number;
    description: string;
    safetyLevel: "safe" | "caution" | "danger";
    safetyNotes?: string;
    usageInstructions: string;
    certification?: string; // e.g., "Organic Certified", "ISI Mark"
    inStock: boolean;
}

export type CategoryId = "seeds" | "fertilizers" | "pesticides" | "tools" | "irrigation" | "organic";

export const CATEGORIES: { id: CategoryId; label: string; icon: any }[] = [
    { id: "seeds", label: "Seeds", icon: Sprout },
    { id: "fertilizers", label: "Fertilizers", icon: Zap },
    { id: "pesticides", label: "Protection", icon: ShoppingBag }, // broad term
    { id: "tools", label: "Tools", icon: Hammer },
    { id: "irrigation", label: "Irrigation", icon: Droplets },
    { id: "organic", label: "Organic", icon: Wheat },
];

export const PRODUCTS_BASE: Product[] = [
    // SEEDS
    {
        id: "s1",
        name: "Hybrid Tomato Seeds - High Yield",
        category: "seeds",
        price: 450,
        image: "/placeholder-tomato.jpg", // We'll use a generic placeholder in UI
        rating: 4.8,
        reviews: 124,
        description: "Disease-resistant hybrid tomato seeds. Suitable for all seasons. High yield guaranteed.",
        safetyLevel: "safe",
        usageInstructions: "Sow in seedling trays. Transplant after 25 days. Maintain 2ft gap.",
        certification: "Certified Seeds",
        inStock: true,
    },
    {
        id: "s2",
        name: "Wheat Seeds (Sharbati) - 10kg",
        category: "seeds",
        price: 850,
        image: "/placeholder-wheat.jpg",
        rating: 4.5,
        reviews: 89,
        description: "Premium Sharbati wheat seeds. Drought resistant variety.",
        safetyLevel: "safe",
        usageInstructions: "Prepare soil with compost. Sow in rows with 20cm spacing.",
        inStock: true,
    },
    // FERTILIZERS
    {
        id: "f1",
        name: "DAP Fertilizer (Di-ammonium Phosphate) - 50kg",
        category: "fertilizers",
        price: 1350,
        image: "/placeholder-dap.jpg",
        rating: 4.7,
        reviews: 312,
        description: "Standard DAP fertilizer for root development. High phosphorus content.",
        safetyLevel: "caution",
        safetyNotes: "Wear gloves while applying. Keep away from children.",
        usageInstructions: "Apply during sowing or first ploughing. Do not mix with zinc.",
        certification: "Govt. Approved",
        inStock: true,
    },
    {
        id: "f2",
        name: "Urea (Neem Coated) - 45kg",
        category: "fertilizers",
        price: 266,
        image: "/placeholder-urea.jpg",
        rating: 4.9,
        reviews: 1560,
        description: "Neem coated Urea for slow nitrogen release and better efficiency.",
        safetyLevel: "caution",
        safetyNotes: "Store in dry place. Avoid direct contact with skin.",
        usageInstructions: "Apply in split doses for best results.",
        certification: "Govt. Subsidized",
        inStock: true,
    },
    // PESTICIDES
    {
        id: "p1",
        name: "Neem Oil 10000ppm - 1L",
        category: "pesticides",
        price: 320,
        image: "/placeholder-neem.jpg",
        rating: 4.6,
        reviews: 210,
        description: "Organic pest repellent. Effective against aphids, whiteflies, and bollworms.",
        safetyLevel: "safe",
        usageInstructions: "Mix 5ml per liter of water. Spray every 10 days.",
        certification: "Organic Certified",
        inStock: true,
    },
    {
        id: "p2",
        name: "Broad Spectrum Fungicide - 500g",
        category: "pesticides",
        price: 580,
        image: "/placeholder-fungicide.jpg",
        rating: 4.4,
        reviews: 85,
        description: "Controls rust, blight, and mildew. Systemic action.",
        safetyLevel: "danger",
        safetyNotes: "DANGER: Toxic. Wear mask and gloves. Wash hands thoroughly after use.",
        usageInstructions: "Dissolve 2g per liter water. Spray on affected foliage.",
        inStock: true,
    },
    // TOOLS
    {
        id: "t1",
        name: "Hand Sprayer - 16L Tank",
        category: "tools",
        price: 1200,
        image: "/placeholder-sprayer.jpg",
        rating: 4.3,
        reviews: 150,
        description: "Manual knapsack sprayer with durable plastic tank and brass nozzle.",
        safetyLevel: "safe",
        usageInstructions: "Clean tank after every use. Grease pump washer monthly.",
        certification: "ISI Mark",
        inStock: true,
    },
    {
        id: "t2",
        name: "Heavy Duty Sickle",
        category: "tools",
        price: 180,
        image: "/placeholder-sickle.jpg",
        rating: 4.8,
        reviews: 500,
        description: "High carbon steel sickle for harvesting. Wooden handle.",
        safetyLevel: "caution",
        safetyNotes: "Sharp blade. Handle with care.",
        usageInstructions: "Keep dry to prevent rust. Sharpen regularly.",
        inStock: true,
    },
    // IRRIGATION
    {
        id: "i1",
        name: "Drip Irrigation Kit (1 Acre)",
        category: "irrigation",
        price: 15000,
        image: "/placeholder-drip.jpg",
        rating: 4.7,
        reviews: 45,
        description: "Complete drip kit for 1 acre. Includes lateral pipes, drippers, and connectors.",
        safetyLevel: "safe",
        usageInstructions: "Professional installation recommended. Clean filters weekly.",
        certification: "ISI Mark",
        inStock: true,
    },
    {
        id: "i2",
        name: "Sprinkler Nozzle (Brass)",
        category: "irrigation",
        price: 150,
        image: "/placeholder-nozzle.jpg",
        rating: 4.5,
        reviews: 110,
        description: "Rotating sprinkler head for uniform water distribution.",
        safetyLevel: "safe",
        usageInstructions: "Connect to riser pipe. Ensure 25 PSI water pressure.",
        inStock: true,
    },
    // ORGANIC
    {
        id: "o1",
        name: "Vermicompost - 50kg",
        category: "organic",
        price: 350,
        image: "/placeholder-vermi.jpg",
        rating: 4.8,
        reviews: 420,
        description: "Enriched vermicompost for improving soil health and structure.",
        safetyLevel: "safe",
        usageInstructions: "Mix with soil before sowing. Apply 2 tons per acre.",
        certification: "Organic Certified",
        inStock: true,
    }
];

const PRODUCT_TRANSLATIONS: Record<string, Partial<Record<string, Partial<Product>>>> = {
    te: {
        "s1": {
            name: "హైబ్రిడ్ టొమాటో విత్తనాలు - అధిక దిగుబడి",
            description: "వ్యాధి నిరోధక హైబ్రిడ్ టొమాటో విత్తనాలు. అన్ని సీజన్లకు అనుకూలం. అధిక దిగుబడి హామీ.",
            usageInstructions: "నారు పోసే ట్రేలలో విత్తండి. 25 రోజుల తర్వాత నాటండి."
        },
        "s2": {
            name: "గోధుమ విత్తనాలు (శర్బతి) - 10 కిలోలు",
            description: "ప్రీమియం శర్బతి గోధుమ విత్తనాలు. కరువును తట్టుకునే రకం.",
            usageInstructions: "కంపోస్ట్‌తో మట్టిని సిద్ధం చేయండి. 20 సెం.మీ ఎడంతో వరుసలలో విత్తండి."
        },
        "f1": {
            name: "డిఎపి ఎరువు (డి-అమ్మోనియం ఫాస్ఫేట్) - 50 కిలోలు",
            description: "వేరు అభివృద్ధి కోసం ప్రామాణిక డిఎపి ఎరువు. అధిక ఫాస్ఫరస్ కంటెంట్.",
            safetyNotes: "వాడేటప్పుడు గ్లౌజులు ధరించండి. పిల్లలకు దూరంగా ఉంచండి."
        },
        "f2": {
            name: "యూరియా (వేప పూత) - 45 కిలోలు",
            description: "నెమ్మదిగా నత్రజని విడుదల మరియు మెరుగైన సామర్థ్యం కోసం వేప పూత పూసిన యూరియా.",
            safetyNotes: "పొడి ప్రదేశంలో నిల్వ చేయండి. చర్మానికి నేరుగా తగలనివ్వవద్దు."
        },
        "p1": {
            name: "వేప నూనె 10000ppm - 1 లీటర్",
            description: "సేంద్రియ తెగులు నివారిణి. అఫిids, తెల్ల దోమలు మరియు బోల్ వార్మ్‌లపై సమర్థవంతంగా పనిచేస్తుంది.",
            usageInstructions: "లీటరు నీటికి 5 మి.లీ కలపండి. ప్రతి 10 రోజులకు పిచికారీ చేయండి."
        },
        "p2": {
            name: "బ్రాడ్ స్పెక్ట్రమ్ ఫంగైసైడ్ - 500 గ్రా",
            description: "తుప్పు, ఆకుమచ్చ మరియు బూజు తెగుళ్ళను నియంత్రిస్తుంది. దైహిక చర్య.",
            safetyNotes: "ప్రమాదం: విషపూరితం. మాస్క్ మరియు గ్లౌజులు ధరించండి."
        },
        "t1": {
            name: "హ్యాండ్ స్ప్రేయర్ - 16 లీటర్ల ట్యాంక్",
            description: "మన్నికైన ప్లాస్టిక్ ట్యాంక్ మరియు ఇత్తడి నాజిల్‌తో మాన్యువల్ నాప్‌సాక్ స్ప్రేయర్.",
            usageInstructions: "ప్రతి వినియోగం తర్వాత ట్యాంక్‌ను శుభ్రం చేయండి."
        },
        "t2": {
            name: "హెవీ డ్యూటీ కొడవలి",
            description: "పంట కోయడానికి హై కార్బన్ స్టీల్ కొడవలి. చెక్క పిడి.",
            safetyNotes: "పదునైన బ్లేడ్. జాగ్రత్తగా వాడండి."
        },
        "i1": {
            name: "డ్రిప్ ఇరిగేషన్ కిట్ (1 ఎకరం)",
            description: "1 ఎకరాకు పూర్తి డ్రిప్ కిట్. లేటరల్ పైపులు, డ్రిప్పర్లు మరియు కనెక్టర్లు ఉన్నాయి.",
            usageInstructions: "వృత్తిపరమైన ఇన్‌స్టాలేషన్ సిఫార్సు చేయబడింది. ఫిల్టర్లను వారానికి ఒకసారి శుభ్రం చేయండి."
        },
        "i2": {
            name: "స్ప్రింక్లర్ నాజిల్ (ఇత్తడి)",
            description: "సమంగా నీటిని పంపిణీ చేయడానికి తిరిగే స్ప్రింక్లర్ హెడ్.",
            usageInstructions: "రైజర్ పైపుకు కనెక్ట్ చేయండి. 25 PSI నీటి ఒత్తిడి ఉండేలా చూసుకోండ."
        },
        "o1": {
            name: "వర్మికంపోస్ట్ - 50 కిలోలు",
            description: "మట్టి ఆరోగ్యం మరియు ఆకృతిని మెరుగుపరచడానికి సమృద్ధిగా ఉన్న వర్మికంపోస్ట్.",
            usageInstructions: "విత్తే ముందు మట్టితో కలపండి. ఎకరానికి 2 టన్నులు వేయండి."
        }
    },
    hi: {
        "s1": {
            name: "हाइब्रिड टमाटर बीज - उच्च उपज",
            description: "रोग प्रतिरोधी हाइब्रिड टमाटर के बीज। सभी मौसमों के लिए उपयुक्त। उच्च उपज की गारंटी।",
            usageInstructions: "अंकुर ट्रे में बोएं। 25 दिनों के बाद रोपाई करें। 2 फीट का अंतर रखें।"
        },
        "s2": {
            name: "गेहूँ के बीज (शरबती) - 10 किग्रा",
            description: "प्रीमियम शरबती गेहूँ के बीज। सूखा प्रतिरोधी किस्म।",
            usageInstructions: "खाद के साथ मिट्टी तैयार करें। 20 सेमी की दूरी पर पंक्तियों में बोएं।"
        },
        "f1": {
            name: "डीएपी उर्वरक (डी-अमोनियम फॉस्फेट) - 50 किग्रा",
            description: "जड़ विकास के लिए मानक डीएपी उर्वरक। उच्च फास्फोरस सामग्री।",
            safetyNotes: "लगाते समय दस्ताने पहनें। बच्चों से दूर रखें।"
        },
        "f2": {
            name: "यूरिया (नीम लेपित) - 45 किग्रा",
            description: "धीमी नाइट्रोजन मुक्ति और बेहतर दक्षता के लिए नीम लेपित यूरिया।",
            safetyNotes: "सूखी जगह पर स्टोर करें। त्वचा के सीधे संपर्क से बचें।"
        },
        "p1": {
            name: "नीम का तेल 10000ppm - 1 लीटर",
            description: "जैविक कीट विकर्षक। एफिड्स, सफेद मक्खी और बॉलवर्म के खिलाफ प्रभावी।",
            usageInstructions: "प्रति लीटर पानी में 5 मिली मिलाएँ। हर 10 दिन में छिड़काव करें।"
        },
        "p2": {
            name: "ब्रॉड स्पेक्ट्रम कवकनाशी - 500 ग्राम",
            description: "रस्ट, ब्लाइट और फफूंदी को नियंत्रित करता है। सिस्टमिक क्रिया।",
            safetyNotes: "खतरा: जहरीला। मास्क और दस्ताने पहनें। उपयोग के बाद हाथ अच्छी तरह धोएं।"
        },
        "t1": {
            name: "हैंड स्प्रेयर - 16 लीटर टैंक",
            description: "टिकाऊ प्लास्टिक टैंक और पीतल नोजल के साथ मैनुअल नैपसैक स्प्रेयर।",
            usageInstructions: "हर उपयोग के बाद टैंक को साफ करें। पंप वॉशर को मासिक रूप से ग्रीस करें।"
        },
        "t2": {
            name: "हेवी ड्यूटी दरांती",
            description: "कटाई के लिए उच्च कार्बन स्टील दरांती। लकड़ी का हैंडल।",
            safetyNotes: "तेज ब्लेड। सावधानी से संभालें।"
        },
        "i1": {
            name: "ड्रिप सिंचाई किट (1 एकड़)",
            description: "1 एकड़ के लिए पूरा ड्रिप किट। इसमें लेटरल पाइप, ड्रिपर और कनेक्टर शामिल हैं।",
            usageInstructions: "पेशेवर स्थापना की सिफारिश की जाती है। फिल्टर को साप्ताहिक रूप से साफ करें।"
        },
        "i2": {
            name: "स्प्रिंकलर नोजल (पीतल)",
            description: "समान जल वितरण के लिए घूमने वाला स्प्रिंकलर हेड।",
            usageInstructions: "राइजर पाइप से कनेक्ट करें। 25 PSI पानी का दबाव सुनिश्चित करें।"
        },
        "o1": {
            name: "वर्मीकम्पोस्ट - 50 किग्रा",
            description: "मिट्टी के स्वास्थ्य और संरचना में सुधार के लिए समृद्ध वर्मीकम्पोस्ट।",
            usageInstructions: "बुवाई से पहले मिट्टी में मिलाएं। प्रति एकड़ 2 टन डालें।"
        }
    },
    ta: {
        "s1": {
            name: "கலப்பின தக்காளி விதைகள்",
            description: "நோய் எதிர்ப்பு சக்தி கொண்ட கலப்பின தக்காளி விதைகள். அனைத்து பருவ afங்களுக்கும் ஏற்றது.",
            usageInstructions: "நாற்று தட்டுகளில் விதைக்கவும். 25 நாட்களுக்குப் பிறகு நடவும்."
        },
        "s2": {
            name: "கோதுமை விதைகள் (ஷர்பதி) - 10 கிலோ",
            description: "பிரீமியம் ஷர்பதி கோதுமை விதைகள். வறட்சியைத் தாங்கும் ரகம்.",
            usageInstructions: "உரத்துடன் மண்ணைத் தயார் செய்யுங்கள். 20 செ.மீ இடைவெளியில் வரிசைகளில் விதைக்கவும்."
        },
        "f1": {
            name: "DAP உரம் - 50 கிலோ",
            description: "வேர் வளர்ச்சிக்கான நிலையான DAP உரம். அதிக பாஸ்பரஸ் சத்து.",
            safetyNotes: "பயன்படுத்தும் போது கையுறைகளை அணியுங்கள். குழந்தைகளிடமிருந்து விலக்கி வைக்கவும்."
        },
        "f2": {
            name: "யூரியா (வேம்பு பூசப்பட்டது) - 45 கிலோ",
            description: "மெதுவான நைட்ரஜன் வெளியீடு மற்றும் சிறந்த செயல்திறனுக்காக வேம்பு பூசப்பட்ட யூரியா.",
            safetyNotes: "உலர்ந்த இடத்தில் சேமிக்கவும். தோலுடன் நேரடி தொடர்பைத் தவிர்க்கவும்."
        },
        "p1": {
            name: "வேப்ப எண்ணெய் 10000ppm - 1 லிட்டர்",
            description: "இயற்கை பூச்சி விரட்டி. அசுவினி மற்றும் வெள்ளை ஈக்களுக்கு எதிராக பயனுள்ளது.",
            usageInstructions: "ஒரு லிட்டர் தண்ணீருக்கு 5 மில்லி கலக்கவும். ஒவ்வொரு 10 நாட்களுக்கும் தெளிக்கவும்."
        },
        "p2": {
            name: "பூஞ்சைக் கொல்லி - 500 கிராம்",
            description: "துரு மற்றும் வாடல் நோயைக் கட்டுப்படுத்துகிறது.",
            safetyNotes: "ஆபத்து: நச்சுத்தன்மை வாய்ந்தது. முகமூடி மற்றும் கையுறைகளை அணியுங்கள்."
        },
        "t1": {
            name: "கை தெளிப்பான் - 16 லிட்டர்",
            description: "நீடித்த பிளாஸ்டிக் தொட்டி மற்றும் பித்தளை முனை கொண்ட தெளிப்பான்.",
            usageInstructions: "ஒவ்வொரு பயன்பாட்டிற்கும் பிறகு தொட்டியை சுத்தம் செய்யவும்."
        },
        "t2": {
            name: "அறுவடை அரிவாள்",
            description: "அறுவடைக்கான உயர்தர எஃகு அரிவாள். மரக்கட்டை கைப்பிடி.",
            safetyNotes: "கூர்மையான கத்தி. கவனமாக கையாளவும்."
        },
        "i1": {
            name: "சொட்டு நீர் பாசன கருவி (1 ஏக்கர்)",
            description: "1 ஏக்கருக்கான முழுமையான சொட்டு நீர் கிட். குழாய்கள் மற்றும் இணைப்பிகள் அடங்கும்.",
            usageInstructions: "வாரம் ஒரு முறை வடிப்பான்களை சுத்தம் செய்யவும்."
        },
        "i2": {
            name: "தெளிப்பான் முனை (பித்தளை)",
            description: "சீரான நீர் விநியோகத்திற்கான சுழலும் தெளிப்பான் தலை.",
            usageInstructions: "25 PSI நீர் அழுத்தத்தை உறுதிப்படுத்தவும்."
        },
        "o1": {
            name: "மண்புழு உரம் - 50 கிலோ",
            description: "மண் ஆரோக்கியத்தை மேம்படுத்த செறிவூட்டப்பட்ட மண்புழு உரம்.",
            usageInstructions: "விதைப்பதற்கு முன் மண்ணுடன் கலக்கவும். ஏக்கருக்கு 2 டன்கள்."
        }
    },
    ml: {
        "s1": {
            name: "ഹൈബ്രിഡ് തക്കാളി വിത്തുകൾ",
            description: "രോഗപ്രതിരോധ ശേഷിയുള്ള ഹൈബ്രിഡ് തക്കാളി വിത്തുകൾ. എല്ലാ സീസണുകൾക്കും അനുയോജ്യം.",
            usageInstructions: "ട്രേകളിൽ വിതയ്ക്കുക. 25 ദിവസത്തിന് ശേഷം മാറ്റി നടുക."
        },
        "s2": {
            name: "ഗോതമ്പ് വിത്തുകൾ - 10 കിലോ",
            description: "പ്രീമിയം ഗോതമ്പ് വിത്തുകൾ. വരൾച്ചയെ പ്രതിരോധിക്കുന്ന ഇനം.",
            usageInstructions: "വളത്തോടുകൂടി മണ്ണ് തയ്യാറാക്കുക. 20 സെന്റീമീറ്റർ അകലത്തിൽ വരികളിൽ വിതയ്ക്കുക."
        },
        "f1": {
            name: "DAP വളം - 50 കിലോ",
            description: "വേരുകളുടെ വളർച്ചയ്ക്ക് ആവശ്യമായ DAP വളം. ഉയർന്ന ഫോസ്ഫറസ്.",
            safetyNotes: "ഉപയോഗിക്കുമ്പോൾ കയ്യുറകൾ ധരിക്കുക. കുട്ടികളിൽ നിന്ന് അകറ്റി നിർത്തുക."
        },
        "f2": {
            name: "യൂറിയ (വേപ്പ് പൂശിയത്) - 45 കിലോ",
            description: "നൈട്രജൻ സാവധാനം നൽകുന്നതിനായി വേപ്പ് പൂശിയ യൂറിയ.",
            safetyNotes: "ഉണങ്ങിയ സ്ഥലത്ത് സൂക്ഷിക്കുക. ചർമ്മവുമായി നേരിട്ട് സമ്പർക്കം ഒഴിവാക്കുക."
        },
        "p1": {
            name: "വേപ്പിലെണ്ണ 10000ppm - 1 ലിറ്റർ",
            description: "ജൈവ കീടനാശിനി. വെള്ളീച്ചകൾക്കെതിരെ ഫലപ്രദമാണ്.",
            usageInstructions: "ഒരു ലിറ്റർ വെള്ളത്തിൽ 5 മില്ലി ചേർക്കുക. 10 ദിവസം കൂടുമ്പോൾ തളിക്കുക."
        },
        "p2": {
            name: "കുമിൾനാശിനി - 500 ഗ്രാം",
            description: "കുമിൾ രോഗങ്ങളെ നിയന്ത്രിക്കുന്നു.",
            safetyNotes: "അപകടം: വിഷലിപ്തമായത്. മാസ്കും കയ്യുറകളും ധരിക്കുക."
        },
        "t1": {
            name: "ഹാൻഡ് സ്പ്രേയർ - 16 ലിറ്റർ",
            description: "നീണ്ടുനിൽക്കുന്ന പ്ലാസ്റ്റിക് ടാങ്കും ബ്രാസ് നോസിലുമുള്ള സ്പ്രേയർ.",
            usageInstructions: "ഓരോ ഉപയോഗത്തിനും ശേഷം ടാങ്ക് വൃത്തിയാക്കുക."
        },
        "t2": {
            name: "അരിവാൾ",
            description: "വിളവെടുപ്പിനുള്ള ഉയർന്ന നിലവാരമുള്ള അരിവാൾ.",
            safetyNotes: "മൂർച്ചയുള്ള ബ്ലേഡ്. ശ്രദ്ധാപൂർവ്വം കൈകാര്യം ചെയ്യുക."
        },
        "i1": {
            name: "ഡ്രിപ്പ് ഇറിഗേഷൻ കിറ്റ് (1 ഏക്കർ)",
            description: "1 ഏക്കറിനുള്ള പൂർണ്ണമായ ഡ്രിപ്പ് കിറ്റ്.",
            usageInstructions: "ആഴ്ചയിലൊരിക്കൽ ഫിൽട്ടറുകൾ വൃത്തിയാക്കുക."
        },
        "i2": {
            name: "സ്പ്രിങ്കളർ നോസൽ",
            description: "വെള്ളം തുല്യമായി വിതരണം ചെയ്യുന്നതിനുള്ള സ്പ്രിങ്കളർ ഹെഡ്.",
            usageInstructions: "റിസർ പൈപ്പുമായി ബന്ധിപ്പിക്കുക."
        },
        "o1": {
            name: "വർമ്മി കമ്പോസ്റ്റ് - 50 കിലോ",
            description: "മണ്ണിന്റെ ആരോഗ്യം മെച്ചപ്പെടുത്തുന്നതിനുള്ള കമ്പോസ്റ്റ്.",
            usageInstructions: "വിതയ്ക്കുന്നതിന് മുമ്പ് മണ്ണിൽ ചേർക്കുക. ഏക്കറിന് 2 ടൺ."
        }
    }
};

export const getProducts = (language: Language): Product[] => {
    const translations = PRODUCT_TRANSLATIONS[language];
    if (!translations) return PRODUCTS_BASE;

    return PRODUCTS_BASE.map(product => {
        const trans = translations[product.id];
        if (trans) {
            return { ...product, ...trans };
        }
        return product;
    });
};
