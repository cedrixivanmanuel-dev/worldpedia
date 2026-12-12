/* =========================================================
   js/data.js - ALL THE CONTENT OF THE WEBSITE
   Load order: 1st of 10 (see the script tags at the bottom of index.html)
   Holds the data only: articles, infoFacts, flashcards, quizQuestions, didYouKnow, thoughts and events.
   To change WHAT the site says (new article, new quiz question, new fact), edit this file.
   Needs: nothing (it must load first)
   ========================================================= */

/* ---------- 1) DATA ---------- */
/* Philippine flag drawn as an image, because Windows shows the flag emoji as the letters "PH" */
/* A string that contains a ready-made <img> tag. The picture is an SVG drawing stored inside the src (a "data URI"),
   so no image file is needed. Because it is just a string, it can be used anywhere an emoji icon is used (articles, events). */
const PH_FLAG = `<img class="flag" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 60 30%22%3E%3Crect width=%2260%22 height=%2215%22 fill=%22%230038A8%22/%3E%3Crect y=%2215%22 width=%2260%22 height=%2215%22 fill=%22%23CE1126%22/%3E%3Cpolygon points=%220,0 26,15 0,30%22 fill=%22%23fff%22/%3E%3Ccircle cx=%228.6%22 cy=%2215%22 r=%223%22 fill=%22%23FCD116%22/%3E%3Cg stroke=%22%23FCD116%22 stroke-width=%220.8%22 stroke-linecap=%22round%22%3E%3Cline x1=%2212.50%22 y1=%2215.00%22 x2=%2214.30%22 y2=%2215.00%22/%3E%3Cline x1=%2211.36%22 y1=%2217.76%22 x2=%2212.63%22 y2=%2219.03%22/%3E%3Cline x1=%228.60%22 y1=%2218.90%22 x2=%228.60%22 y2=%2220.70%22/%3E%3Cline x1=%225.84%22 y1=%2217.76%22 x2=%224.57%22 y2=%2219.03%22/%3E%3Cline x1=%224.70%22 y1=%2215.00%22 x2=%222.90%22 y2=%2215.00%22/%3E%3Cline x1=%225.84%22 y1=%2212.24%22 x2=%224.57%22 y2=%2210.97%22/%3E%3Cline x1=%228.60%22 y1=%2211.10%22 x2=%228.60%22 y2=%229.30%22/%3E%3Cline x1=%2211.36%22 y1=%2212.24%22 x2=%2212.63%22 y2=%2210.97%22/%3E%3C/g%3E%3Cpolygon fill=%22%23FCD116%22 points=%223.20,2.50 3.70,3.91 5.20,3.95 4.01,4.86 4.43,6.30 3.20,5.45 1.97,6.30 2.39,4.86 1.20,3.95 2.70,3.91%22/%3E%3Cpolygon fill=%22%23FCD116%22 points=%223.20,23.30 3.70,24.71 5.20,24.75 4.01,25.66 4.43,27.10 3.20,26.25 1.97,27.10 2.39,25.66 1.20,24.75 2.70,24.71%22/%3E%3Cpolygon fill=%22%23FCD116%22 points=%2221.20,12.90 21.70,14.31 23.20,14.35 22.01,15.26 22.43,16.70 21.20,15.85 19.97,16.70 20.39,15.26 19.20,14.35 20.70,14.31%22/%3E%3C/svg%3E" alt="Philippine flag">`;
/* Added to the end of every reference so readers know these references are fake sample content. */
const SAMPLE_REF = "(Sample reference, not verified)";
/* The main data of the website: an array of article objects. Every page reads from here.
   Each article has: id (used in the URL, like #/article/computer), title, category, updated, icon (emoji or image),
   caption (infobox text), intro, sections, refs and related.
   sections is a list of { h: heading, p: [paragraphs], subs: [ optional sub-sections with the same h and p ] }.
   related is a list of other article ids. To add a new article, copy one object, change the values, and add it here. */
const articles = [
  { id: "artificial-intelligence", title: "Artificial Intelligence", category: "Technology", updated: "2026-10-12", icon: "🤖",
    caption: "AI systems learn patterns from data.",
    intro: "Artificial intelligence (AI) is the field of computer science that builds machines able to perform tasks that normally need human intelligence, such as understanding language, recognizing images, and making decisions.",
    sections: [
      { h: "History", p: ["The term was coined in 1956 at a workshop at Dartmouth College. Early programs could play checkers and prove simple theorems, but limited computing power slowed progress for decades."],
        subs: [{ h: "Modern era", p: ["Since the 2010s, larger datasets and faster processors have allowed neural networks to reach strong results in speech, vision, and language tasks."] }] },
      { h: "Main approaches", p: ["Machine learning lets a program improve by studying examples instead of following only fixed rules. Deep learning uses many-layered neural networks, loosely inspired by the brain. Symbolic AI uses explicit logic and rules."] },
      { h: "Applications", p: ["AI is used in search engines, translation, medical image analysis, recommendation systems, and virtual assistants. Because it affects real people, researchers also study fairness, privacy, and safety."] }
    ],
    refs: ["Russell, S. & Norvig, P. Artificial Intelligence: A Modern Approach. " + SAMPLE_REF, "McCarthy, J. et al. Dartmouth Workshop Proposal, 1955. " + SAMPLE_REF],
    related: ["computer", "human-brain", "internet"] },

  { id: "computer", title: "Computer", category: "Technology", updated: "2026-10-05", icon: "💻",
    caption: "A modern laptop computer.",
    intro: "A computer is an electronic device that accepts input, processes data according to instructions called programs, stores information, and produces output.",
    sections: [
      { h: "Parts of a computer", p: ["Hardware is the physical equipment. The central processing unit (CPU) carries out instructions, memory (RAM) holds data in use, and storage keeps files long term."],
        subs: [{ h: "Software", p: ["Software is the set of programs. The operating system manages hardware and runs applications such as browsers and word processors."] }] },
      { h: "History", p: ["Early mechanical designs such as Charles Babbage's Analytical Engine came before electronic machines like ENIAC in the 1940s. Transistors and later microchips made computers smaller, cheaper, and personal."] },
      { h: "Types", p: ["Common types include desktops, laptops, servers, smartphones, and embedded computers inside appliances and cars."] }
    ],
    refs: ["Ceruzzi, P. Computing: A Concise History. " + SAMPLE_REF, "Patterson, D. & Hennessy, J. Computer Organization and Design. " + SAMPLE_REF],
    related: ["internet", "artificial-intelligence", "renewable-energy"] },

  { id: "internet", title: "Internet", category: "Technology", updated: "2026-09-28", icon: "🌐",
    caption: "Networks connected around the world.",
    intro: "The Internet is a global system of connected computer networks that use standard communication rules, called protocols, to exchange information.",
    sections: [
      { h: "How it works", p: ["Data is split into small packets that travel across routers and are reassembled at the destination. The TCP/IP protocols make sure different networks can understand each other."],
        subs: [{ h: "The World Wide Web", p: ["The web is a service that runs on the Internet. It uses HTTP to deliver pages written in HTML, which browsers display."] }] },
      { h: "History", p: ["The Internet grew from ARPANET, a research network of the late 1960s. The web was proposed by Tim Berners-Lee in 1989 and opened to the public in the early 1990s."] },
      { h: "Impact", p: ["The Internet changed communication, education, commerce, and entertainment, while raising concerns about privacy, misinformation, and unequal access."] }
    ],
    refs: ["Leiner, B. et al. A Brief History of the Internet. " + SAMPLE_REF, "Berners-Lee, T. Weaving the Web. " + SAMPLE_REF],
    related: ["computer", "artificial-intelligence", "philippines"] },

  { id: "solar-system", title: "Solar System", category: "Science", updated: "2026-10-20", icon: "🪐",
    caption: "Planets orbit the Sun.",
    intro: "The Solar System is the Sun and all the objects bound to it by gravity, including eight planets, their moons, dwarf planets, asteroids, and comets.",
    sections: [
      { h: "The Sun", p: ["The Sun is a star that contains about 99.8 percent of the system's mass. Nuclear fusion in its core produces the light and heat that Earth receives."] },
      { h: "The planets", p: ["The four inner planets, Mercury, Venus, Earth, and Mars, are small and rocky. The outer planets, Jupiter, Saturn, Uranus, and Neptune, are much larger. Jupiter and Saturn are gas giants, while Uranus and Neptune are ice giants."],
        subs: [{ h: "Dwarf planets and small bodies", p: ["Pluto is a dwarf planet. Most asteroids lie between Mars and Jupiter, and comets are icy bodies that grow tails near the Sun."] }] },
      { h: "Formation", p: ["The Solar System formed about 4.6 billion years ago from a collapsing cloud of gas and dust."] }
    ],
    refs: ["Sample astronomy textbook, Chapter 1: Our Solar System. " + SAMPLE_REF, "Sample space agency fact sheet on planets. " + SAMPLE_REF],
    related: ["renewable-energy", "human-brain", "computer"] },

  { id: "philippines", title: "Philippines", category: "Geography", updated: "2026-10-02", icon: PH_FLAG,
    caption: "An archipelago in Southeast Asia.",
    intro: "The Philippines is an archipelagic country in Southeast Asia made up of more than 7,000 islands. Its capital is Manila, and its largest city by population is Quezon City.",
    sections: [
      { h: "Geography", p: ["The islands are grouped into Luzon, the Visayas, and Mindanao. The country lies on the Pacific Ring of Fire, so it has many volcanoes and experiences earthquakes and typhoons."] },
      { h: "History", p: ["Spain ruled the islands for over 300 years, followed by the United States. Independence was declared on June 12, 1898, and full independence was recognized in 1946."],
        subs: [{ h: "Language and culture", p: ["Filipino and English are the official languages, and many regional languages are spoken. Festivals, food, and family ties are important parts of the culture."] }] },
      { h: "Economy", p: ["Major sectors include services, business process outsourcing, agriculture, and remittances from overseas workers."] }
    ],
    refs: ["Sample national statistics office overview. " + SAMPLE_REF, "Sample history textbook, Philippine History. " + SAMPLE_REF],
    related: ["world-war-ii", "internet", "renewable-energy"] },

  { id: "world-war-ii", title: "World War II", category: "History", updated: "2026-09-30", icon: "🕊️",
    caption: "A global conflict from 1939 to 1945.",
    intro: "World War II was a global war that lasted from 1939 to 1945. It involved most of the world's nations, organized into two opposing alliances: the Allies and the Axis.",
    sections: [
      { h: "Causes", p: ["Economic hardship, unresolved issues from World War I, and the rise of aggressive nationalist governments led to the war. It began in Europe when Germany invaded Poland in 1939."] },
      { h: "Course of the war", p: ["The war spread to Africa, Asia, and the Pacific. Japan attacked Pearl Harbor in December 1941, which brought the United States into the war."],
        subs: [{ h: "The Philippines", p: ["Japan invaded the Philippines in 1941. The islands were liberated in 1944 and 1945."] }] },
      { h: "End and aftermath", p: ["Germany surrendered in May 1945 and Japan in September 1945. The war caused tens of millions of deaths, and the United Nations was founded in 1945 to help prevent future wars."] }
    ],
    refs: ["Sample world history textbook, Chapter on the 1940s. " + SAMPLE_REF, "Sample museum timeline of World War II. " + SAMPLE_REF],
    related: ["philippines", "computer", "internet"] },

  { id: "human-brain", title: "Human Brain", category: "Science", updated: "2026-10-18", icon: "🧠",
    caption: "The brain controls the body.",
    intro: "The human brain is the organ at the center of the nervous system. It processes information from the senses, controls movement, and supports thinking, memory, and emotion.",
    sections: [
      { h: "Structure", p: ["The brain has about 86 billion neurons. Its main parts are the cerebrum, the cerebellum, and the brainstem."],
        subs: [{ h: "Cerebral lobes", p: ["The cerebrum has four lobes: frontal, parietal, temporal, and occipital. Each is linked to different functions, such as planning, touch, hearing, and vision."] }] },
      { h: "Function", p: ["Neurons communicate using electrical signals and chemical messengers called neurotransmitters. Learning strengthens connections between neurons, a property known as plasticity."] },
      { h: "Brain health", p: ["Sleep, exercise, a balanced diet, and social activity all support healthy brain function."] }
    ],
    refs: ["Sample neuroscience textbook, Chapter 2. " + SAMPLE_REF, "Sample health organization brain fact sheet. " + SAMPLE_REF],
    related: ["artificial-intelligence", "solar-system", "computer"] },

  { id: "renewable-energy", title: "Renewable Energy", category: "Environment", updated: "2026-10-25", icon: "☀️",
    caption: "Solar panels turn sunlight into electricity.",
    intro: "Renewable energy comes from natural sources that are replenished constantly, such as sunlight, wind, water, and heat from the Earth.",
    sections: [
      { h: "Types", p: ["Solar power converts sunlight into electricity using photovoltaic panels. Wind turbines use moving air, hydropower uses flowing water, and geothermal energy uses heat from underground."],
        subs: [{ h: "Biomass", p: ["Biomass energy comes from burning or processing plant and animal waste."] }] },
      { h: "Benefits", p: ["Renewables produce little or no greenhouse gas emissions while operating, and they reduce dependence on imported fuels. Costs of solar and wind have fallen sharply."] },
      { h: "Challenges", p: ["Sunlight and wind vary, so energy storage and flexible power grids are needed. Building new infrastructure also requires investment."] }
    ],
    refs: ["Sample energy agency report on renewables. " + SAMPLE_REF, "Sample environmental science textbook, Chapter 7. " + SAMPLE_REF],
    related: ["solar-system", "philippines", "computer"] }
];

/* The featured article changes every time the website is opened.
   It never shows the same article twice in a row (the last one is saved in localStorage). */
function pickFeaturedId() {
  // last = the id that was featured the previous time the site was opened (saved in the browser).
  let last = null;
  try { last = localStorage.getItem("wikiknow-featured"); } catch (e) { /* storage not available */ }
  // Remove the previous article from the choices, pick a random one from the rest (Math.random gives 0 to 0.999),
  // then save it so next time it is skipped. The try/catch keeps the site working if the browser blocks localStorage.
  const choices = articles.filter(a => a.id !== last);
  const pick = choices[Math.floor(Math.random() * choices.length)];
  try { localStorage.setItem("wikiknow-featured", pick.id); } catch (e) { /* ignore */ }
  return pick.id;
}
const FEATURED_ID = pickFeaturedId(); // picked once per page load, so clicking Home keeps the same one

/* Easy to update: change these ids to change the homepage */
/* The home page turns these ids into article objects with POPULAR_IDS.map(getArticle). */
const POPULAR_IDS = ["artificial-intelligence", "computer", "internet", "philippines"];

/* Infobox facts shown beside each article: [label, value] */
/* Facts for the small table (the "infobox") on the right side of each article.
   The key is the article id and the value is a list of [label, value] pairs. showArticle() turns them into table rows. */
const infoFacts = {
  "artificial-intelligence": [["Field founded", "1956"], ["Key areas", "Machine learning, language, vision"], ["Founding event", "Dartmouth workshop"]],
  "computer": [["Main parts", "CPU, memory, storage"], ["Early electronic example", "ENIAC (1940s)"], ["Software", "Operating system and apps"]],
  "internet": [["Origin", "ARPANET (late 1960s)"], ["Web proposed", "1989"], ["Core protocols", "TCP/IP"]],
  "solar-system": [["Age", "About 4.6 billion years"], ["Planets", "8"], ["Central star", "The Sun"]],
  "philippines": [["Capital", "Manila"], ["Largest city", "Quezon City"], ["Islands", "More than 7,000"], ["Languages", "Filipino, English"]],
  "world-war-ii": [["Dates", "1939 to 1945"], ["Sides", "Allies and Axis"], ["Began", "Invasion of Poland"], ["Ended", "Japan's surrender, 1945"]],
  "human-brain": [["Neurons", "About 86 billion"], ["Main parts", "Cerebrum, cerebellum, brainstem"], ["Cerebral lobes", "4"]],
  "renewable-energy": [["Sources", "Solar, wind, hydro, geothermal, biomass"], ["Main benefit", "Low emissions"], ["Main challenge", "Variable supply"]]
};

/* Each flashcard has a question (q) for the front and an answer (a) for the back. Used by showFlashcards(). */
const flashcards = [
  { q: "What does AI stand for?", a: "Artificial Intelligence" },
  { q: "Which part of a computer carries out instructions?", a: "The CPU (central processing unit)" },
  { q: "What is ARPANET?", a: "A late-1960s research network that grew into the Internet" },
  { q: "Which planet is the largest in the Solar System?", a: "Jupiter" },
  { q: "How many islands make up the Philippines?", a: "More than 7,000" },
  { q: "In what year did World War II begin?", a: "1939" },
  { q: "What are the brain's cells called?", a: "Neurons" },
  { q: "What is plasticity?", a: "The brain's ability to strengthen or change connections by learning" },
  { q: "What device converts sunlight into electricity?", a: "A photovoltaic (solar) panel" },
  { q: "What protocol suite lets networks communicate on the Internet?", a: "TCP/IP" }
];

/* Used by the Mini Knowledge Test and by the Daily Discovery Challenge on the home page.
   q = the question, o = the list of 4 options, a = the INDEX of the correct option (counting starts at 0, so a: 1 means the second option),
   e = the explanation that is shown when the player answers wrong. Add e to every new question. */
const quizQuestions = [
  { q: "In what year was the term 'artificial intelligence' coined?", o: ["1956", "1936", "1984", "2001"], a: 0, e: "The term was coined in 1956 at the Dartmouth workshop, where researchers first formally launched AI as a field of study." },
  { q: "What does RAM do in a computer?", o: ["Stores files permanently", "Holds data currently in use", "Displays images", "Connects to the Internet"], a: 1, e: "RAM (Random Access Memory) is short-term memory that holds the data and programs currently in use. Files are stored permanently on a drive, not in RAM." },
  { q: "Data on the Internet travels in small units called what?", o: ["Packets", "Pixels", "Cells", "Frames of film"], a: 0, e: "Data is split into small units called packets, which travel separately across the network and are put back together at the destination." },
  { q: "Which of these is a gas giant?", o: ["Mars", "Mercury", "Saturn", "Earth"], a: 2, e: "Saturn is a gas giant made mostly of hydrogen and helium. Mars, Mercury, and Earth are rocky planets." },
  { q: "Which is the capital of the Philippines?", o: ["Cebu", "Manila", "Davao", "Baguio"], a: 1, e: "Manila is the capital of the Philippines. Cebu, Davao, and Baguio are major cities, but they are not the capital." },
  { q: "Which event brought the United States into World War II?", o: ["The Battle of Britain", "The invasion of Poland", "The attack on Pearl Harbor", "The fall of Berlin"], a: 2, e: "The attack on Pearl Harbor (December 7, 1941) led the United States to enter World War II. The Battle of Britain and the invasion of Poland involved other countries first, and the fall of Berlin came near the war's end." },
  { q: "About how many neurons does the human brain have?", o: ["86 million", "86 billion", "860 billion", "8.6 thousand"], a: 1, e: "The human brain has about 86 billion neurons, far more than millions or thousands." },
  { q: "Which is a renewable energy source?", o: ["Coal", "Natural gas", "Oil", "Wind"], a: 3, e: "Wind is renewable because it is naturally replenished. Coal, natural gas, and oil are fossil fuels that take millions of years to form and can run out." }
];

/* ---------- 5) NEW FEATURES: data ---------- */
/* Month names. Dates use numbers 1 to 12, so MONTHS[m - 1] turns a month number into its name. */
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
/* Short names for the event categories, so the events list below is shorter to write and has no spelling mistakes. */
const SCI = "Science", TECH = "Technology", WH = "World History", PH = "Philippine History", DI = "Discoveries and Inventions";

/* Facts for the Did You Know box. t = the text, art = optional id of an article to link to. */
const didYouKnow = [
  { t: "Octopuses have three hearts and blue blood." },
  { t: "The Philippines is made up of more than 7,000 islands.", art: "philippines" },
  { t: "The Sun holds about 99.8 percent of the mass of the Solar System.", art: "solar-system" },
  { t: "The human brain has about 86 billion neurons.", art: "human-brain" },
  { t: "The first ARPANET message in 1969 was just two letters: \"LO\".", art: "internet" },
  { t: "ENIAC, one of the first electronic computers, filled an entire room.", art: "computer" },
  { t: "Sunlight takes about eight minutes to reach Earth.", art: "solar-system" },
  { t: "The costs of solar and wind power have fallen sharply in recent years.", art: "renewable-energy" },
  { t: "The United Nations was founded in 1945, the same year World War II ended.", art: "world-war-ii" }
];

/* Quotes for Thought of the Day. */
const thoughts = [
  "Curiosity is the first step of every discovery.",
  "Every expert was once a beginner who kept asking questions.",
  "A good question is worth more than a quick answer.",
  "Learning something new today makes tomorrow a little brighter.",
  "Science begins when we wonder why.",
  "The more you explore, the more you find to explore."
];

/* [year, month, day, category, icon, title, description, article id]  (month/day = null if unknown) */
const events = [
  [1521,3,16,PH,"⛵","Magellan reaches the Philippines","Ferdinand Magellan's expedition arrives in the islands, starting lasting European contact.","philippines"],
  [1543,null,null,SCI,"🪐","Copernicus publishes his Sun-centered model","His book proposes that the planets orbit the Sun.","solar-system"],
  [1687,7,5,SCI,"🍎","Newton publishes the Principia","Isaac Newton presents the laws of motion and universal gravitation.",null],
  [1781,3,13,DI,"🔭","Uranus is discovered","William Herschel finds Uranus, the first planet discovered with a telescope.","solar-system"],
  [1839,null,null,SCI,"☀️","The photovoltaic effect is observed","Edmond Becquerel sees light create an electric current, the idea behind solar cells.","renewable-energy"],
  [1876,3,10,TECH,"📞","First telephone call","Alexander Graham Bell speaks to his assistant through his new telephone.",null],
  [1892,7,7,PH,"🔥","The Katipunan is founded","A revolutionary society is formed in Manila to seek independence from Spain.","philippines"],
  [1898,6,12,PH,PH_FLAG,"Philippine independence is declared","Independence is proclaimed in Kawit, Cavite.","philippines"],
  [1903,12,17,DI,"✈️","First powered airplane flight","Orville and Wilbur Wright fly at Kitty Hawk.",null],
  [1928,9,28,DI,"💊","Penicillin is discovered","Alexander Fleming notices a mold that kills bacteria, leading to antibiotics.",null],
  [1939,9,1,WH,"⚔️","World War II begins","Germany invades Poland.","world-war-ii"],
  [1941,12,7,WH,"🚢","Attack on Pearl Harbor","Japan's surprise attack brings the United States into the war.","world-war-ii"],
  [1945,9,2,WH,"🕊️","Formal end of World War II","Japan signs the surrender documents aboard the USS Missouri.","world-war-ii"],
  [1945,10,24,WH,"🌐","The United Nations comes into being","The UN Charter takes effect after enough countries approve it.",null],
  [1945,11,16,WH,"🏛️","UNESCO is founded","Its constitution is signed to promote education, science, and culture.",null],
  [1946,2,14,TECH,"💻","ENIAC is unveiled","One of the first general-purpose electronic computers is shown to the public.","computer"],
  [1946,7,4,PH,"🎉","Philippine independence is recognized","The United States recognizes the independent Republic of the Philippines.","philippines"],
  [1953,4,25,SCI,"🧬","The structure of DNA is published","Watson and Crick's double-helix model appears in the journal Nature.",null],
  [1956,null,null,TECH,"🤖","The term \"artificial intelligence\" is coined","Researchers meet at Dartmouth College for the workshop that names the field.","artificial-intelligence"],
  [1969,7,20,DI,"🌙","First Moon landing","Apollo 11 astronauts Neil Armstrong and Buzz Aldrin walk on the Moon.","solar-system"],
  [1969,10,29,TECH,"📡","First ARPANET message","Two computers exchange a message over ARPANET, a forerunner of the Internet.","internet"],
  [1986,2,25,PH,"✊","People Power Revolution","Mass peaceful protests end the Marcos government.","philippines"],
  [1989,3,12,TECH,"🕸️","The World Wide Web is proposed","Tim Berners-Lee writes a proposal for a linked information system.","internet"],
  [1990,4,24,DI,"🛰️","Hubble Space Telescope is launched","The telescope is carried into orbit by the space shuttle Discovery.","solar-system"]
/* Each event above is a short list in a fixed order. This map() turns every list into an object with names
   (y, m, d...) so the code can write e.y or e.title instead of e[0] or e[5]. This is called destructuring. */
].map(([y, m, d, cat, icon, title, desc, art]) => ({ y, m, d, cat, icon, title, desc, art }));
