import { Language } from "@/lib/i18n/translations";

export interface Scheme {
    id: string;
    name: string;
    category: 'financial' | 'insurance' | 'equipment' | 'seeds' | 'soil' | 'loan';
    description: string;
    eligibility: string[];
    benefits: string[];
    documents: string[];
    process: string[];
    officialLink?: string;
    lastUpdated: string;
}

export const SCHEMES_BASE: Scheme[] = [
    {
        id: "pm-kisan",
        name: "PM-KISAN Samman Nidhi",
        category: "financial",
        description: "Get Rs. 6,000 per year as minimum income support. The amount is transferred directly to your bank account in 3 equal installments.",
        eligibility: [
            "All land-holding farmer families",
            "Must have a valid bank account and Aadhaar",
            "Not valid for institutional landholders",
            "Not valid if income tax payer"
        ],
        benefits: [
            "Rs. 6,000 per year per family",
            "Rs. 2,000 every 4 months",
            "Direct Bank Transfer (DBT)"
        ],
        documents: [
            "Aadhaar Card",
            "Land Ownership Documents (Khasra/Khatauni)",
            "Bank Account Passbook",
            "Mobile Number linked to Aadhaar"
        ],
        process: [
            "Register at local CSC or pmkisan.gov.in",
            "Verification by State Government",
            "Check status online using Aadhaar number"
        ],
        officialLink: "https://pmkisan.gov.in",
        lastUpdated: "2024-01-15"
    },
    {
        id: "pmfby",
        name: "Pradhan Mantri Fasal Bima Yojana",
        category: "insurance",
        description: "Crop insurance to protect against loss from natural calamities like floods, drought, and pests. Offers minimal premium rates.",
        eligibility: [
            "Farmers growing notified crops in notified areas",
            "Sharecroppers and tenant farmers are also eligible"
        ],
        benefits: [
            "Full insurance cover for crop loss",
            "Premium: 2% for Kharif, 1.5% for Rabi crops",
            "5% premium for commercial/horticulture crops"
        ],
        documents: [
            "Land Possession Certificate (LPC)",
            "Aadhaar Card",
            "Bank Account details",
            "Sowing Certificate"
        ],
        process: [
            "Apply at bank/CSC designated for your area",
            "Cut-off date is usually July 31 (Kharif) / Dec 31 (Rabi)",
            "Premium is deducted from bank account"
        ],
        officialLink: "https://pmfby.gov.in",
        lastUpdated: "2024-02-01"
    },
    {
        id: "shc",
        name: "Soil Health Card Scheme",
        category: "soil",
        description: "Get your soil tested for free. Receive a report card with nutrient recommendations to improve yield and save on fertilizers.",
        eligibility: [
            "Available to all farmers across India"
        ],
        benefits: [
            "Personalized fertilizer recommendations",
            "Identifies nutrient deficiencies",
            "Suggests steps to improve soil health",
            "Report updated every 2 years"
        ],
        documents: [
            "Aadhaar Card",
            "Mobile Number",
            "Land Details"
        ],
        process: [
            "Soil sample collected by state agriculture officials",
            "Tested in government labs",
            "Card delivered to your home or Panchayat",
            "Consult local agriculture officer"
        ],
        officialLink: "https://soilhealth.dac.gov.in",
        lastUpdated: "2023-12-10"
    },
    {
        id: "kcc",
        name: "Kisan Credit Card (KCC)",
        category: "loan",
        description: "Access short-term credit for cultivation expenses at low interest rates. Provides a flexible limit based on land holding.",
        eligibility: [
            "Owner cultivators",
            "Tenant farmers, oral lessees, sharecroppers",
            "SHGs of farmers"
        ],
        benefits: [
            "Interest subvention of 2% per annum",
            "Additional 3% incentive for prompt repayment",
            "ATM-enabled RuPay Debit Card",
            "Includes crop insurance coverage"
        ],
        documents: [
            "Application Form",
            "Land records",
            "Identity Proof (Aadhaar/Voter ID)",
            "Address Proof"
        ],
        process: [
            "Visit nearest branch of commercial/rural bank",
            "Fill application form",
            "Technical feasibility check by bank",
            "Card issued upon approval"
        ],
        lastUpdated: "2024-03-01"
    },
    {
        id: "midh",
        name: "Mission for Integrated Development of Horticulture",
        category: "seeds",
        description: "Support for holistic growth of horticulture sector ensuring forward and backward linkages.",
        eligibility: [
            "Farmers growing horticulture crops",
            "FPOs and SHGs"
        ],
        benefits: [
            "Subsidy on planting material",
            "Assistance for green houses/shade nets",
            "Post-harvest management support"
        ],
        documents: [
            "Aadhaar Card",
            "Land Records",
            "Project Proposal (for large units)"
        ],
        process: [
            "Submit proposal to State Horticulture Mission",
            "Verification and approval",
            "Release of funds"
        ],
        lastUpdated: "2023-11-20"
    },
    {
        id: "smam",
        name: "Sub-Mission on Agricultural Mechanization",
        category: "equipment",
        description: "Subsidy for purchasing farm equipment like tractors, power tillers, rotavators, and custom hiring centers.",
        eligibility: [
            "Small and marginal farmers favored",
            "SC/ST/Women farmers get higher subsidy"
        ],
        benefits: [
            "40-50% subsidy on equipment cost",
            "Establishment of Custom Hiring Centers (CHC)",
            "Training and demonstration"
        ],
        documents: [
            "Aadhaar Card",
            "Land Record (RoR)",
            "Bank Passbook",
            "Quotation of machine from authorized dealer"
        ],
        process: [
            "Apply online at agrimachinery.nic.in",
            "Select dealer and machine",
            "Departmental approval",
            "Buy machine and upload bill for subsidy"
        ],
        officialLink: "https://agrimachinery.nic.in",
        lastUpdated: "2024-01-25"
    }
];

const SCHEME_TRANSLATIONS: Record<string, Partial<Record<string, Partial<Scheme>>>> = {
    te: {
        "pm-kisan": {
            name: "PM-KISAN సమ్మాన్ నిధి",
            description: "కనీస ఆదాయ మద్దతుగా ఏడాదికి రూ. 6,000 పొందండి. ఈ మొత్తం 3 సమాన వాయిదాలలో నేరుగా మీ బ్యాంక్ ఖాతాకు బదిలీ చేయబడుతుంది.",
            benefits: [
                "కుటుంబానికి ఏడాదికి రూ. 6,000",
                "ప్రతి 4 నెలలకు రూ. 2,000",
                "డైరెక్ట్ బ్యాంక్ ట్రాన్స్‌ఫర్ (DBT)"
            ]
        },
        "pmfby": {
            name: "ప్రధాన్ మంత్రి ఫసల్ బీమా యోజన",
            description: "వరదలు, కరువు మరియు తెగుళ్లు వంటి ప్రకృతి వైపరీత్యాల వల్ల కలిగే నష్టం నుండి రక్షించడానికి పంటల బీమా.",
        }
    },
    hi: {
        "pm-kisan": {
            name: "पीएम-किसान सम्मान निधि",
            description: "न्यूनतम आय सहायता के रूप में प्रति वर्ष 6,000 रुपये प्राप्त करें। यह राशि 3 समान किस्तों में सीधे आपके बैंक खाते में स्थानांतरित की जाती है।",
            benefits: [
                "प्रति वर्ष 6,000 रुपये प्रति परिवार",
                "हर 4 महीने में 2,000 रुपये",
                "प्रत्यक्ष लाभ हस्तांतरण (DBT)"
            ]
        },
        "pmfby": {
            name: "प्रधानमंत्री फसल बीमा योजना",
            description: "बाढ़, सूखा और कीटों जैसी प्राकृतिक आपदाओं से होने वाले नुकसान से बचाने के लिए फसल बीमा।",
        }
    },
    ta: {
        "pm-kisan": {
            name: "பிஎம்-கிசான் சம்மான் நிதி",
            description: "குறைந்தபட்ச வருமான ஆதரவாக ஆண்டுக்கு ரூ. 6,000 பெறுங்கள்.",
        }
    },
    ml: {
        "pm-kisan": {
            name: "പിഎം-കിസാൻ സമ്മാൻ നിധി",
            description: "കുറഞ്ഞ വരുമാന പിന്തുണയായി പ്രതിവർഷം 6,000 രൂപ നേടുക.",
        }
    }
};

export const getSchemes = (language: Language): Scheme[] => {
    const translations = SCHEME_TRANSLATIONS[language];
    if (!translations) return SCHEMES_BASE;

    return SCHEMES_BASE.map(scheme => {
        const trans = translations[scheme.id];
        if (trans) {
            return { ...scheme, ...trans };
        }
        return scheme;
    });
};
