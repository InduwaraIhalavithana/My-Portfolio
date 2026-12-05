import { mergeTracks, withToolbox } from "../merge";
import type { GuideText } from "../types";
import { aiText } from "./ai";
import { aiExtras } from "./extras-ai";
import { foundationsExtras } from "./extras-foundations";
import { fullstackExtras } from "./extras-fullstack";
import { foundationsText } from "./foundations";
import { fullstackText } from "./fullstack";
import { industryText } from "./industry";
import { qualityText } from "./quality";
import { basicsText } from "./basics";
import { lessonsExtras, lessonsText } from "./lessons";
import { proExtras, proText } from "./pro";
import { toolboxTa } from "./toolbox";

const merged = mergeTracks(
  [foundationsText, foundationsExtras],
  [fullstackText, fullstackExtras],
  [aiText, aiExtras],
  [proText, proExtras],
  [lessonsText, lessonsExtras],
  [industryText, { sections: {}, topics: {} }],
  [qualityText, { sections: {}, topics: {} }],
  [basicsText, { sections: {}, topics: {} }],
);

export const guideTa: GuideText = {
  meta: {
    title: "பொறியாளராவதற்கு: இலவச ஸ்லைடு தொகுப்புகள்",
    description:
      "Full-stack, AI, ML அல்லது deep learning பொறியாளராக நீங்கள் அறிய வேண்டிய அனைத்தும், அடிப்படைகள் முதல் கடினமான பகுதிகள் வரை, இலவச ஸ்லைடு தொகுப்புகளாக. படங்கள், வரைபடங்கள், உண்மையான சூழ்நிலைகள் மற்றும் வினாடி வினாக்களுடன்.",
  },
  ui: {
    eyebrow: "இலவச விளக்கக்காட்சித் தொடர்",
    title: "Full-stack அல்லது AI/ML பொறியாளராக நீங்கள் அறிய வேண்டியவை",
    intro:
      "அடிப்படைகள் முதல் கடினமான பகுதிகள் வரை உங்களை அழைத்துச் செல்லும் 31 குறுகிய ஸ்லைடு தொகுப்புகள். ஒவ்வொரு கருத்துக்கும் ஒரு படம், ஓர் உண்மையான சூழ்நிலை, அதை எப்போது பயன்படுத்த வேண்டும் என்ற விளக்கம் உண்டு. ஒவ்வொரு தொகுப்பும் ஒரு சுருக்கத்துடனும் சிறிய வினாடி வினாவுடனும் முடிவடைகிறது.",
    stats: { topics: "ஸ்லைடுகள்", tracks: "பாதைகள்", languages: "மொழிகள்" },
    tracks: { all: "அனைத்தும்", foundations: "அடிப்படைகள்", fullstack: "Full-stack", ai: "AI / ML / DL", pro: "பொறியாளராகப் பணியாற்றுதல்" },
    trackIntro: {
      foundations: "நீங்கள் எந்தப் பாதையைத் தேர்ந்தெடுத்தாலும், ஒவ்வொரு பொறியாளருக்கும் தேவையானவை.",
      fullstack: "Browser முதல் தரவுத்தளம் வரை, அது இயங்கும் server வரை.",
      ai: "அடியில் உள்ள கணிதம் முதல் model பயிற்றுவித்தல், LLM செயலிகள் உருவாக்குதல் வரை.",
      pro: "கொள்கைகள், குழுப்பணி, திட்டமிடல், ஆவணமாக்கல்: உண்மையான திட்டங்கள் எப்படி நிறைவேறுகின்றன.",
    },
    priority: { must: "கட்டாயம்", should: "அறிந்திருக்க வேண்டியது", good: "அறிந்திருப்பது நல்லது" },
    priorityHint: "வரிசைப்படி செல்லுங்கள்: ஒவ்வொரு தொகுப்பும் முந்தையவற்றின் மேல் கட்டப்பட்டது.",
    analogy: "எளிய உவமை",
    example: "உண்மையான சூழ்நிலை",
    useWhen: "எப்போது பயன்படுத்த வேண்டும்",
    backToPortfolio: "Portfolio க்குத் திரும்பவும்",
    browseTopics: "எல்லாத் தொகுப்புகளையும் பார்க்கவும்",
    decksTitle: "ஸ்லைடு தொகுப்புகள், வரிசைப்படி",
    decksIntro: "1 இலிருந்து தொடங்கி மேலே செல்லுங்கள். ஒவ்வொரு தொகுப்புக்கும் சுமார் 5 முதல் 10 நிமிடங்கள் ஆகும்.",
    slides: "{count} ஸ்லைடுகள்",
    start: "தொடங்கு",
    deck: "தொகுப்பு",
    slideOf: "ஸ்லைடு {n} / {total}",
    previous: "முந்தையது",
    next: "அடுத்தது",
    allDecks: "எல்லாத் தொகுப்புகளும்",
    outline: "இந்தத் தொகுப்பின் ஸ்லைடுகள்",
    meet: "உங்கள் வழிகாட்டி",
    youWillLearn: "இந்தத் தொகுப்பில் கற்பவை",
    recapTitle: "சுருக்கம்: இவற்றை நினைவில் வையுங்கள்",
    quizTitle: "அறிவுச் சோதனை",
    quizIntro: "சில சிறிய கேள்விகள். கட்டாயமில்லை, ஆனால் கருத்துகள் நினைவில் நிற்க உதவும்.",
    quizSkip: "வினாடி வினாவைத் தவிர்",
    check: "விடையைச் சரிபார்",
    correct: "சரி!",
    wrong: "சரியான விடை அல்ல.",
    retry: "மீண்டும் முயற்சி",
    nextDeck: "அடுத்த தொகுப்பு",
    finished: "தொகுப்பு முடிந்தது!",
    finishedIntro: "மிகவும் நன்று. இதே உற்சாகத்துடன் அடுத்த தொகுப்பைத் தொடருங்கள்.",
    keyboardHint: "குறிப்பு: ← → அம்புக்குறி விசைகளைப் பயன்படுத்துங்கள், அல்லது swipe செய்யுங்கள்.",
    toolboxTitle: "கருவிப் பெட்டி: இன்று மக்கள் பயன்படுத்துபவை",
    toolboxIntro: "இந்தத் தலைப்புக்கான பிரபலமான கருவிகள், ஒவ்வொன்றும் எப்போது சரியான தேர்வு என்ற விளக்கத்துடன்.",
    bestFor: "மிகப் பொருத்தமானது",
    pickWhen: "எப்போது தேர்ந்தெடுக்க வேண்டும்",
    howToChoose: "சரியான கருவியைத் தேர்ந்தெடுப்பது எப்படி",
  },
  paths: {
    eyebrow: "இங்கிருந்து தொடங்குங்கள்",
    title: "உங்கள் பாதையைத் தேர்ந்தெடுங்கள்",
    intro: "பொதுவான நான்கு பணிகள். ஒவ்வொன்றும் என்ன செய்கிறது என்று படித்து, அதன் கற்றல் வரிசையை இடமிருந்து வலமாகப் பின்பற்றுங்கள்.",
    roadmapTitle: "கற்றல் வரிசை",
    overlapTitle: "இந்தப் பணிகள் ஒன்றோடொன்று எவ்வாறு தொடர்புடையவை",
    overlap:
      "அவற்றுக்கு ஒரே அடித்தளம் உண்டு: Python, Git, தரவு, உங்கள் வேலையை deploy செய்தல். AI பொறியாளர் என்பவர் LLM களையும் அறிந்த full-stack பொறியாளருக்கு நெருக்கமானவர். ML, deep learning பொறியாளர்கள் model பயிற்றுவிப்பதில் இன்னும் ஆழமாகச் செல்கிறார்கள். சிறிய நிறுவனங்களில் பெரும்பாலும் ஒருவரே இவை அனைத்தையும் செய்கிறார்.",
    roles: {
      fullstack: {
        name: "Full-stack பொறியாளர்",
        does: "முழு இணையச் செயலியையும் உருவாக்குகிறார்: மக்கள் பயன்படுத்தும் திரைகள், அவற்றுக்குப் பின்னால் உள்ள API, அடியில் உள்ள தரவுத்தளம்.",
        builds: "கடைகள், முன்பதிவு அமைப்புகள், dashboard கள், சமூகச் செயலிகள்.",
        key: "React, ஒரு API framework, SQL, auth, Docker, CI/CD.",
      },
      ai: {
        name: "AI பொறியாளர்",
        does: "ஏற்கனவே உள்ள AI model களின் மேல் chatbot கள், உதவியாளர்கள், ஸ்மார்ட் தேடல் போன்ற தயாரிப்புகளை உருவாக்குகிறார்.",
        builds: "Chat உதவியாளர்கள், ஆவணக் கேள்வி-பதில், கருவிகளைப் பயன்படுத்தும் AI agent கள்.",
        key: "LLM API கள், prompting, RAG, vector தரவுத்தளங்கள், agent கள், evals.",
      },
      ml: {
        name: "ML பொறியாளர்",
        does: "உண்மையான தரவைக் கொண்டு machine-learning model களைப் பயிற்றுவித்து, சோதித்து, இயக்குகிறார். Production இல் அவை தொடர்ந்து சரியாக வேலை செய்வதையும் உறுதிசெய்கிறார்.",
        builds: "பரிந்துரை அமைப்புகள், மோசடி கண்டறிதல், தேவை முன்னறிவிப்பு, பயிர் கணிப்பு.",
        key: "scikit-learn, feature engineering, அளவீடுகள், PyTorch, MLOps.",
      },
      dl: {
        name: "Deep learning பொறியாளர்",
        does: "படங்கள், பேச்சு, உரை ஆகியவற்றுக்கான neural network களை வடிவமைத்துப் பயிற்றுவிக்கிறார். பெரும்பாலும் GPU களில்.",
        builds: "படங்களை அடையாளம் காணுதல், பேச்சை உரையாக மாற்றுதல், தனிப்பயன் மொழி model கள்.",
        key: "Neural network கணிதம், CNN கள், Transformer கள், fine-tuning, GPU கள்.",
      },
    },
    labels: { does: "அவர்கள் செய்வது", builds: "அவர்கள் உருவாக்குவது", key: "முக்கியத் திறன்கள்", steps: "கற்றல் வரிசை" },
  },
  practice: {
    eyebrow: "பயிற்சி",
    title: "உருவாக்கிக் கற்றுக்கொள்ளுங்கள்",
    intro: "படிப்பது முதல் படி மட்டுமே. ஒரு தலைப்பைக் கொண்டு எதையாவது உருவாக்கும்போதுதான் அதை உண்மையில் கற்றுக்கொள்கிறீர்கள். உங்கள் நிலைக்கு ஏற்ற திட்டத்தைத் தேர்ந்தெடுங்கள்.",
    levels: { beginner: "தொடக்க நிலை", intermediate: "இடைநிலை", advanced: "வேலைக்குத் தயார்" },
    projects: {
      foundations: {
        beginner: ["Python இல் command-line செய்ய வேண்டியவை பட்டியல்", "சோதனைகளுடன் கூடிய எண் ஊகிக்கும் விளையாட்டு"],
        intermediate: ["தலைப்பு வாரியாக எளிய LeetCode கணக்குகள் 50 ஐத் தீர்க்கவும்", "ஐந்து design pattern களை உங்கள் சொந்தச் சிறிய உதாரணங்களில் மீண்டும் உருவாக்கவும்"],
        advanced: ["கோப்புகளின் snapshot களைச் சேமிக்கும் சிறிய Git நகல்", "பல thread களைப் பயன்படுத்தும் கோப்புப் பதிவிறக்கி"],
      },
      fullstack: {
        beginner: ["HTML, CSS, dark mode உடன் தனிப்பட்ட இணையதளம்", "இலவச API ஒன்றை அழைக்கும் வானிலைப் பக்கம்"],
        intermediate: ["Login, REST API, PostgreSQL உடன் குறிப்புச் செயலி", "WebSockets உடன் chat அறை"],
        advanced: ["பயனர் பங்குகள், கொடுப்பனவுகள் (test mode), சோதனைகள், CI/CD உடன் சந்தை", "அதை Docker, HTTPS, சொந்த domain உடன் deploy செய்யவும்"],
      },
      ai: {
        beginner: ["Linear regression மூலம் வீட்டு விலைகளைக் கணிக்கவும்", "scikit-learn மூலம் பூக்களையோ இலக்கங்களையோ வகைப்படுத்தவும்"],
        intermediate: ["சரியான precision, recall உடன் spam வடிகட்டி", "முன்பயிற்சி பெற்ற CNN உடன் பட வகைப்படுத்தி"],
        advanced: ["உங்கள் பல்கலைக்கழகக் குறிப்புகளின் மேல் RAG chatbot", "கண்காணிப்புடன் API ஒன்றின் பின்னால் model ஐ இயக்கவும்"],
      },
    },
    resourcesTitle: "நான் பரிந்துரைக்கும் இலவச வளங்கள்",
    resourcesIntro: "அனைத்தும் இலவசம். ஐந்தைத் தொடங்குவதை விட, ஒரு தலைப்புக்கு ஒன்றைத் தேர்ந்தெடுத்து அதை முழுமையாக முடித்துவிடுங்கள்.",
    resources: {
      cs50: "பூஜ்ஜியத்திலிருந்து கணினி அறிவியலை அறிமுகப்படுத்தும் Harvard இன் புகழ்பெற்ற பாடநெறி.",
      "refactoring-guru": "ஒவ்வொரு design pattern உம் படங்களுடனும் code உடனும்.",
      "roadmap-sh": "ஒவ்வொரு developer பணிக்கும் படிப்படியான வழிவரைபடங்கள்.",
      mdn: "HTML, CSS, JavaScript க்கான முக்கிய குறிப்பு மூலம்.",
      "react-dev": "நேரடி உதாரணங்களுடன் கூடிய அதிகாரப்பூர்வ React பாடநெறி.",
      "full-stack-open": "இலவசப் பல்கலைக்கழகப் பாடநெறி: React, Node, தரவுத்தளங்கள், சோதனை.",
      "system-design-primer": "பெரிய அமைப்புகள் எவ்வாறு உருவாக்கப்படுகின்றன, நேர்காணல் கேள்விகளுடன்.",
      owasp: "இணையச் செயலிகளில் மிகப் பொதுவான பத்துப் பாதுகாப்பு அபாயங்கள்.",
      "google-ml": "Machine learning க்கான வேகமான, நடைமுறை அறிமுகம்.",
      "kaggle-learn": "இலவச notebook களுடனும் தரவுடனும் குறுகிய நடைமுறைப் பாடங்கள்.",
      "3b1b": "Neural network கள் எவ்வாறு கற்கின்றன என்பதைக் காட்டும் அழகான காணொளிகள்.",
      d2l: "Code உடன் கூடிய இலவச, ஊடாடும் deep learning புத்தகம்.",
      karpathy: "Neural network களையும் GPT ஒன்றையும் பூஜ்ஜியத்திலிருந்து, படிப்படியாக உருவாக்குங்கள்.",
      "hugging-face": "Transformer கள், LLM கள், AI agent கள் பற்றிய இலவசப் பாடநெறிகள்.",
      "made-with-ml": "ML ஐ notebook இலிருந்து production வரை கொண்டு செல்வது எப்படி.",
    },
    interviewTitle: "ஒரு நிமிடச் சோதனை",
    interview: [
      "“கட்டாயம்” தலைப்பு ஒன்றைத் தேர்ந்தெடுத்து, குறிப்புகள் இல்லாமல் ஒரு நிமிடத்தில் உரக்க விளக்குங்கள்.",
      "அது பயன்படுத்தப்படும் உண்மையான உதாரணம் ஒன்றைக் கூறுங்கள்.",
      "அதன் ஒரு பாதகத்தைக் கூறுங்கள்: எப்போது அதைப் பயன்படுத்த மாட்டீர்கள்?",
      "மறந்துவிட்டால், அந்த ஸ்லைடை மீண்டும் திறந்து பாருங்கள். அப்படித்தான் அது நினைவில் நிற்கும்.",
    ],
  },
  sections: withToolbox(merged.sections, toolboxTa),
  topics: merged.topics,
};
