export interface WordData {
  id: string;
  term: string;
  definition: string; // English definition
  phonetic: string;
  exampleSentence: string; // "TV Show" style line
  exampleTranslation: string;
  contextParams: string; // e.g., "Monica to Chandler, Coffee Shop"
  usageNotes: string; // "Native speaker tip"
  roots: string; // Etymology help
  imagePrompt: string; // English prompt for image generation
}

export enum AppMode {
  DASHBOARD = 'DASHBOARD',
  LEARN = 'LEARN',
  REVIEW = 'REVIEW',
  SCENARIO = 'SCENARIO',
}

export interface MistakeRecord {
  wordId: string;
  timestamp: number;
  type: 'listening' | 'spelling';
}

export interface UserProgress {
  masteredIds: string[];
  mistakes: MistakeRecord[];
  lastReviewDate: string; // YYYY-MM-DD
}

// IELTS General Training B2 Core Vocabulary (Selected High-Frequency)
export const INITIAL_B2_WORDS = [
  // --- TOPIC: EMPLOYMENT & WORK (IELTS GT Task 1) ---
  "recruit", "vacancy", "occupation", "profession", "salary", "wage", "pension", "resign", "retire", "promotion",
  "colleague", "employer", "employee", "interview", "candidate", "applicant", "resume", "qualification", "reference",
  "shift", "overtime", "deadline", "schedule", "agenda", "meeting", "conference", "negotiate", "contract", "signature",
  "client", "customer", "consumer", "competitor", "rival", "strategy", "policy", "regulation", "requirement", "permission",
  "supervise", "manage", "organize", "coordinate", "assist", "collaborate", "contribute", "participate", "involve",
  "unemployed", "redundant", "dismiss", "fire", "hired", "permanent", "temporary", "part-time", "freelance", "internship",
  "ambition", "career", "skill", "training", "workshop", "seminar", "presentation", "proposal", "report", "feedback",
  "efficient", "productive", "stressful", "demanding", "rewarding", "satisfying", "challenging", "routine", "flexible",

  // --- TOPIC: ACCOMMODATION & HOUSING ---
  "accommodation", "residence", "property", "apartment", "flat", "studio", "cottage", "bungalow", "mansion", "landlord",
  "tenant", "lease", "rent", "deposit", "mortgage", "loan", "budget", "affordable", "expensive", "reasonable",
  "spacious", "cramped", "furnished", "renovate", "decorate", "refurbish", "repair", "maintenance", "utility", "bill",
  "electricity", "heating", "insulation", "balcony", "terrace", "garden", "garage", "neighborhood", "district", "suburb",
  "rural", "urban", "location", "facility", "amenity", "convenient", "secure", "alarm", "resident", "neighbor",

  // --- TOPIC: TRAVEL & TRANSPORTATION ---
  "itinerary", "reservation", "booking", "destination", "excursion", "expedition", "journey", "voyage", "commute", "departure",
  "arrival", "delay", "cancel", "postpone", "schedule", "timetable", "ticket", "fare", "luggage", "baggage",
  "customs", "immigration", "passport", "visa", "embassy", "border", "security", "passenger", "pedestrian", "vehicle",
  "fuel", "pollution", "traffic", "congestion", "divert", "route", "map", "location", "remote", "accessible",
  "tourist", "sightseeing", "souvenir", "monument", "landmark", "scenery", "landscape", "breathtaking", "picturesque",
  "accommodation", "hostel", "hotel", "resort", "motel", "camping", "backpacking", "cruise", "airline", "shuttle",

  // --- TOPIC: HEALTH & WELLBEING ---
  "symptom", "diagnosis", "prescription", "medication", "antibiotic", "vaccine", "infection", "virus", "disease", "illness",
  "injury", "wound", "bruise", "fracture", "recover", "heal", "treatment", "therapy", "operation", "surgery",
  "patient", "surgeon", "specialist", "dentist", "pharmacy", "appointment", "emergency", "ambulance", "insurance", "fitness",
  "exercise", "diet", "nutrition", "ingredient", "recipe", "allergy", "vegetarian", "obesity", "overweight", "underweight",
  "mental", "physical", "psychological", "emotional", "stress", "anxiety", "depression", "hygiene", "sanitation",

  // --- TOPIC: EDUCATION & LEARNING ---
  "curriculum", "syllabus", "subject", "discipline", "qualification", "degree", "diploma", "certificate", "graduate", "undergraduate",
  "enroll", "register", "tuition", "scholarship", "grant", "lecture", "tutorial", "seminar", "assignment", "essay",
  "thesis", "dissertation", "research", "experiment", "laboratory", "library", "campus", "faculty", "staff",
  "primary", "secondary", "tertiary", "vocational", "academic", "literacy", "numeracy", "revise", "memorize", "evaluate",

  // --- TOPIC: ENVIRONMENT & SOCIETY ---
  "environment", "pollution", "climate", "atmosphere", "temperature", "disaster", "flood", "drought", "hurricane", "earthquake",
  "recycle", "reuse", "waste", "rubbish", "garbage", "litter", "protect", "conserve", "preserve", "wildlife",
  "habitat", "species", "extinct", "endangered", "global", "warming", "energy", "resource", "fuel", "solar",
  "community", "society", "population", "inhabitant", "citizen", "immigrant", "culture", "tradition", "custom", "ceremony",
  "festival", "poverty", "wealth", "charity", "volunteer", "donation", "fundraising", "campaign", "politics", "government",

  // --- VERBS (B2 ACADEMIC/GENERAL) ---
  "abandon", "acknowledge", "acquire", "adapt", "adjust", "admire", "admit", "adopt", "advocate", "affect",
  "afford", "analyze", "anticipate", "appreciate", "approach", "approve", "argue", "arise", "arrange", "assess",
  "assist", "associate", "assume", "assure", "attach", "attempt", "attend", "attract", "attribute", "authorize",
  "avoid", "benefit", "betray", "boost", "calculate", "capture", "cease", "celebrate", "challenge", "characterize",
  "clarify", "classify", "collapse", "combine", "command", "commence", "commit", "communicate", "compare", "compete",
  "complain", "compliment", "compose", "comprise", "compromise", "compute", "concentrate", "conclude", "conduct", "confess",
  "confirm", "confuse", "congratulate", "connect", "conquer", "consent", "consider", "consist", "constitute", "construct",
  "consult", "consume", "contact", "contain", "contaminate", "contend", "contest", "continue", "contract", "contrast",
  "contribute", "control", "convert", "convince", "cooperate", "cope", "correspond", "criticize", "cultivate", "cure",
  "debate", "decline", "decorate", "decrease", "dedicate", "deduce", "defeat", "defend", "define", "delay",
  "deliver", "demonstrate", "deny", "depart", "depend", "depict", "deposit", "depress", "derive", "descend",
  "describe", "deserve", "design", "desire", "destroy", "detect", "deteriorate", "determine", "develop", "devise",
  "devote", "diagnose", "differ", "differentiate", "digest", "diminish", "direct", "disagree", "disappear", "disappoint",
  "discard", "discharge", "discipline", "disclose", "disconnect", "discount", "discourage", "discover", "discuss", "disguise",
  "disgust", "dismiss", "display", "dispose", "dispute", "disrupt", "dissolve", "distinguish", "distort", "distract",
  "distribute", "disturb", "divert", "divide", "divorce", "dominate", "donate", "doubt", "draft", "drag",
  "drain", "draw", "dream", "dress", "drift", "drink", "drive", "drop", "drown", "edit",
  "educate", "elect", "eliminate", "embarrass", "emerge", "emphasize", "employ", "enable", "enclose", "encounter",
  "encourage", "endure", "engage", "enhance", "enjoy", "enlarge", "enlighten", "enlist", "ensure", "entertain",
  "entitle", "equip", "erase", "erect", "erupt", "escape", "establish", "estimate", "evacuate", "evaluate",
  "evolve", "exaggerate", "examine", "exceed", "exchange", "exclude", "excuse", "execute", "exercise", "exhaust",
  "exhibit", "exist", "expand", "expect", "experience", "explain", "explode", "exploit", "explore", "export",
  "expose", "express", "extend", "extract", "face", "facilitate", "fade", "fail", "fancy", "fascinate",
  "favor", "fear", "feature", "feed", "feel", "fetch", "fight", "figure", "fill", "film",
  "filter", "finance", "find", "finish", "fire", "fix", "flash", "flee", "float", "flood",
  "flourish", "flow", "fly", "focus", "fold", "follow", "forbid", "force", "forecast", "forget",
  "forgive", "form", "formulate", "found", "frame", "freeze", "frighten", "fulfill", "function", "fund",
  "gain", "gamble", "gather", "gaze", "generate", "get", "give", "glance", "glare", "glide",
  "glorify", "glow", "glue", "go", "govern", "grab", "grade", "graduate", "grant", "grasp",
  "greet", "grin", "grip", "grow", "guarantee", "guard", "guess", "guide", "handle", "hang",
  "happen", "harm", "harvest", "hate", "haunt", "have", "heal", "hear", "heat", "help",
  "hesitate", "hide", "highlight", "hijack", "hinder", "hint", "hire", "hit", "hold", "honor",
  "hope", "host", "hunt", "hurry", "hurt", "identify", "ignore", "illuminate", "illustrate", "imagine",
  "imitate", "immerse", "impact", "impair", "implement", "imply", "import", "impose", "impress", "improve",
  "incline", "include", "incorporate", "increase", "indicate", "induce", "infect", "infer", "inflict", "inform",
  "inhabit", "inhale", "inherit", "initiate", "inject", "injure", "insert", "insist", "inspect", "inspire",
  "install", "instruct", "insult", "integrate", "intend", "interact", "interest", "interfere", "interpret", "interrupt",
  "intervene", "interview", "introduce", "invade", "invent", "invest", "investigate", "invite", "involve", "iron",
  "irritate", "isolate", "issue", "join", "joke", "judge", "jump", "justify", "keep", "kick",
  "kiss", "knock", "know", "label", "lack", "land", "last", "laugh", "launch", "lay",
  "lead", "lean", "leap", "learn", "leave", "lecture", "lend", "let", "level", "license",
  "lick", "lie", "lift", "light", "like", "limit", "link", "list", "listen", "live",
  "load", "loan", "locate", "lock", "log", "look", "lose", "love", "lower", "maintain",

  // --- ADJECTIVES (DESCRIPTIVE B2) ---
  "absolute", "abstract", "academic", "acceptable", "accessible", "accidental", "accurate", "accustomed", "active", "actual",
  "acute", "additional", "adequate", "adjacent", "administrative", "adorable", "advanced", "adverse", "aesthetic", "affectionate",
  "afraid", "aged", "aggressive", "agile", "agreeable", "aimless", "alarmed", "alarming", "alert", "alien",
  "alive", "alleged", "allied", "alternative", "amateur", "amazed", "amazing", "ambiguous", "ambitious", "american",
  "amused", "amusing", "ancient", "angry", "annoyed", "annoying", "annual", "anonymous", "anxious", "apparent",
  "appealing", "applicable", "appreciative", "appropriate", "approximate", "arbitrary", "architectural", "ardent", "arrogant", "artificial",
  "artistic", "ashamed", "asleep", "assertive", "assistant", "associated", "athletic", "atomic", "atrocious", "attached",
  "attentive", "attractive", "audible", "authentic", "automatic", "autonomous", "available", "average", "avid", "avoidable",
  "awake", "aware", "awful", "awkward", "back", "bad", "balanced", "bare", "basic", "beautiful",
  "beneficial", "benevolent", "best", "better", "bewildered", "big", "binding", "biological", "bitter", "bizarre",
  "black", "blank", "blind", "blonde", "bloody", "blue", "blunt", "blurred", "blushing", "bold",
  "bored", "boring", "bossy", "bothered", "bottom", "bound", "brave", "brief", "bright", "brilliant",
  "broad", "broken", "brown", "brutal", "busy", "calm", "capable", "capital", "careful", "careless",
  "caring", "casual", "cautious", "celebrated", "central", "certain", "challenging", "chance", "changeable", "characteristic",
  "charming", "cheap", "cheerful", "chemical", "chief", "childish", "chilly", "chronic", "circular", "civic",
  "civil", "classic", "classical", "clean", "clear", "clever", "clinical", "close", "closed", "clumsy",
  "coarse", "coastal", "coherent", "cold", "collaborative", "collective", "colonial", "colorful", "colossal", "combative",
  "comfortable", "comic", "commercial", "common", "communal", "compact", "comparable", "comparative", "compatible", "competent",
  "competitive", "complete", "complex", "complicated", "comprehensive", "compulsory", "conceited", "concentrated", "conceptual", "concerned",
  "concrete", "conditional", "confident", "confidential", "confinoed", "confirmed", "confused", "confusing", "congenial", "connected",
  "conscious", "consecutive", "conservative", "considerable", "considerate", "consistent", "constant", "constitutional", "constructive", "contemporary",
  "content", "continuous", "contrary", "controversial", "convenient", "conventional", "convinced", "convincing", "cool", "cooperative",
  "coordinated", "copious", "core", "corporate", "correct", "correspondent", "costly", "cozy", "crazy", "creative",
  "credible", "creepy", "criminal", "critical", "crowded", "crucial", "crude", "cruel", "cultural", "curious",
  "curly", "current", "curved", "customary", "cute", "cynical", "daily", "dainty", "damaged", "damp",
  "dangerous", "dark", "dated", "dead", "deadly", "deaf", "dear", "debatable", "decent", "decisive",
  "decorative", "deep", "defensive", "defiant", "definite", "definitive", "deliberate", "delicate", "delicious", "delighted",
  "delightful", "delinquent", "demanding", "democratic", "demographic", "dense", "dependent", "depressed", "depressing", "descriptive",
  "deserted", "desirable", "desolate", "desperate", "destined", "detailed", "determined", "devastating", "developed", "developing",
  "devoted", "different", "difficult", "digital", "dignified", "diligent", "dim", "diplomatic", "direct", "dirty",
  "disadvantaged", "disappointed", "disappointing", "disastrous", "disciplinary", "discontented", "discouraged", "discrete", "discriminatory", "disgusting",
  "dishonest", "disillusioned", "disinterested", "disloyal", "dismal", "disobedient", "disorderly", "disorganized", "displeased", "disposable",
  "distant", "distinct", "distinctive", "distinguished", "distorted", "distracted", "distraught", "distressed", "distressing", "disturbed",
  "disturbing", "diverse", "divine", "dizzy", "domestic", "dominant", "double", "doubtful", "drab", "dramatic",
  "dreadful", "dreamy", "dreary", "dressed", "dry", "dual", "dull", "dumb", "dusty", "dutiful",
  "dynamic", "eager", "early", "earnest", "earthy", "easy", "eccentric", "economic", "economical", "ecstatic",
  "edible", "educated", "educational", "effective", "efficient", "elaborate", "elderly", "electric", "electrical", "electronic",
  "elegant", "elementary", "eligible", "embarrassed", "embarrassing", "emotional", "empirical", "empty", "encouraging", "endless",
  "energetic", "engaged", "engaging", "enjoyable", "enormous", "entertaining", "enthusiastic", "entire", "envious", "environmental",
  "equal", "equivalent", "erotic", "erratic", "erroneous", "essential", "established", "esteemed", "eternal", "ethical",
  "ethnic", "eventual", "everlasting", "everyday", "evident", "evil", "evolutionary", "exact", "exaggerated", "excellent",
  "exceptional", "excess", "excessive", "excited", "exciting", "exclusive", "executive", "exemplary", "exhausted", "exhausting",
  "exotic", "expansive", "expectant", "expected", "expedient", "expensive", "experienced", "experimental", "expert", "explicit",
  "exploratory", "explosive", "exported", "exposed", "express", "expressive", "exquisite", "extended", "extensive", "external",
  "extinct", "extra", "extraordinary", "extravagant", "extreme", "fabulous", "facial", "factual", "faded", "faint",
  "fair", "faithful", "fake", "false", "familiar", "famous", "fanatical", "fanciful", "fancy", "fantastic",
  "far", "fascinating", "fashionable", "fast", "fat", "fatal", "fatherly", "fatigued", "faulty", "favorable",
  "favorite", "fearful", "fearless", "feasible", "federal", "feeble", "feminine", "fertile", "festive", "fictional",
  "fierce", "filthy", "final", "financial", "fine", "finished", "finite", "firm", "first", "fiscal",
  "fit", "fixed", "flamboyant", "flaming", "flat", "flattered", "flawless", "fleeting", "flexible", "flimsy",
  "flippant", "floral", "fluent", "fluffy", "fluid", "focused", "fond", "foolish", "forceful", "foreign",
  "formal", "former", "formidable", "fortunate", "forward", "fragile", "fragrant", "frail", "frank", "frantic",
  "fraudulent", "free", "freezing", "frequent", "fresh", "fretful", "friendly", "frightened", "frightening", "frigid",
  "frilly", "frivolous", "front", "frosty", "frozen", "frugal", "fruitful", "frustrated", "frustrating", "full",
  "fumbling", "functional", "fundamental", "funny", "furious", "furnished", "furry", "further", "furtive", "future",
  "fuzzy", "gallant", "game", "gaping", "garish", "garrulous", "gaseous", "general", "generous", "gentle",
  "genuine", "geographical", "ghastly", "ghostly", "giant", "giddy", "gifted", "gigantic", "giving", "glad",
  "glamorous", "glaring", "glass", "gleaming", "glib", "glistening", "glittering", "gloomy", "glorious", "glossy",
  "glowing", "gluey", "good", "gorgeous", "graceful", "gracious", "gradual", "grand", "grandiose", "granular",
  "grateful", "gratifying", "grave", "greasy", "great", "greedy", "green", "gregarious", "grey", "grieving",
  "grim", "grimy", "gripping", "grizzled", "gross", "grotesque", "grouchy", "grounded", "growing", "growling",
  "grown", "grubby", "gruesome", "grumpy", "guarded", "guiltless", "guilty", "gullible", "gummy", "gusty",
  "gutless", "habitual", "hairy", "half", "hallowed", "halting", "handsome", "handy", "hanging", "hapless",
  "happy", "hard", "hardy", "harmful", "harmless", "harmonious", "harsh", "hasty", "hateful", "haughty"
];