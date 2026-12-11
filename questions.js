/* =====================================================================
   WAVE QUIZ - QUESTION SETS
   =====================================================================
   HOW TO ADD QUESTIONS
   --------------------
   Every question is one line in this format:

       ["Question text", "Correct answer", "Wrong answer 1", "Wrong answer 2", "Wrong answer 3"],

   - The FIRST item is the question, the SECOND is the correct answer.
   - Everything after that are wrong answers. You need at least ONE wrong answer;
     the game picks one of them at random for the other tunnel each time.
   - Keep answers short (they are written inside the tunnels).
   - Don't forget the comma at the end of each line.

   HOW TO ADD A NEW SUBJECT
   ------------------------
   Copy one whole block { id: ..., questions: [ ... ] }, paste it below the last set,
   and change id / name / icon / color / questions. It shows up in the menu automatically.

   MIXED SET
   ---------
   A set with  mixAll: true  automatically includes EVERY other set's questions
   (plus any questions you put in its own list).
   ===================================================================== */

window.QUESTION_SETS = [

  {
    id: "mixed",
    name: "Mixed General Knowledge",
    icon: "🌍",
    color: "#ffd166",
    mixAll: true,          // pulls in questions from every other set below
    questions: [
      // Extra questions that only appear in the Mixed set:
      ["How many continents are there?", "7", "5", "6", "8"],
      ["Which animal is known as the 'King of the Jungle'?", "Lion", "Tiger", "Elephant", "Gorilla"],
    ]
  },

  {
    id: "math",
    name: "Math",
    icon: "➗",
    color: "#4dd0ff",
    questions: [
      ["7 × 8 = ?", "56", "54", "48", "64"],
      ["144 ÷ 12 = ?", "12", "11", "14", "13"],
      ["What is 15% of 200?", "30", "20", "25", "35"],
      ["Solve: 2x + 6 = 14. What is x?", "4", "3", "5", "10"],
      ["Area of a rectangle that is 8 by 5?", "40", "13", "26", "45"],
      ["Perimeter of a square with side 6?", "24", "12", "36", "18"],
      ["What is 3² + 4²?", "25", "49", "14", "12"],
      ["Square root of 81?", "9", "8", "11", "7"],
      ["1/2 + 1/4 = ?", "3/4", "2/6", "1/6", "2/4"],
      ["Which of these is a prime number?", "17", "15", "21", "27"],
      ["The angles in a triangle add up to?", "180°", "90°", "360°", "270°"],
      ["0.75 written as a fraction?", "3/4", "7/5", "1/4", "2/3"],
      ["What comes next: 2, 4, 8, 16, ...?", "32", "24", "30", "18"],
      ["Mean (average) of 4, 8 and 12?", "8", "6", "10", "12"],
      ["A circle has radius 5. What is its diameter?", "10", "5", "15", "25"],
      ["−3 + (−5) = ?", "−8", "8", "−2", "2"],
      ["5³ = ?", "125", "15", "25", "75"],
      ["Greatest common factor of 12 and 18?", "6", "3", "9", "36"],
      ["20% written as a decimal?", "0.2", "0.02", "2", "0.12"],
      ["Interior angles of a rectangle add up to?", "360°", "180°", "270°", "90°"],
      ["9 × 6 = ?", "54", "56", "52", "45"],
      ["Solve: 3x = 27. What is x?", "9", "8", "10", "24"],
      ["How many degrees in a right angle?", "90°", "45°", "180°", "100°"],
      ["Median of 3, 7, 9, 12, 20?", "9", "7", "12", "10"],
      ["0.5 × 0.4 = ?", "0.2", "2", "0.02", "0.9"],
    ]
  },

  {
    id: "science",
    name: "Science",
    icon: "🔬",
    color: "#7cff9b",
    questions: [
      ["Which planet is closest to the Sun?", "Mercury", "Venus", "Mars", "Earth"],
      ["Which gas do plants absorb for photosynthesis?", "Carbon dioxide", "Oxygen", "Nitrogen", "Helium"],
      ["Chemical formula for water?", "H₂O", "CO₂", "NaCl", "O₂"],
      ["Which part of the cell is the 'powerhouse'?", "Mitochondria", "Nucleus", "Ribosome", "Chloroplast"],
      ["What force pulls objects toward Earth?", "Gravity", "Friction", "Magnetism", "Inertia"],
      ["What is the hardest natural substance?", "Diamond", "Gold", "Iron", "Quartz"],
      ["Water vapor is which state of matter?", "Gas", "Solid", "Liquid", "Plasma"],
      ["Which organ pumps blood around the body?", "Heart", "Lungs", "Liver", "Kidney"],
      ["Chemical symbol for gold?", "Au", "Ag", "Gd", "Go"],
      ["Which planet is the Red Planet?", "Mars", "Jupiter", "Venus", "Saturn"],
      ["What is the basic unit of life?", "Cell", "Atom", "Organ", "Tissue"],
      ["Which is the largest planet in our solar system?", "Jupiter", "Saturn", "Neptune", "Earth"],
      ["Animals that eat only plants are called?", "Herbivores", "Carnivores", "Omnivores", "Predators"],
      ["Most abundant gas in Earth's atmosphere?", "Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"],
      ["Water freezes at what temperature?", "0°C", "32°C", "100°C", "−10°C"],
      ["The layer of Earth we live on is the?", "Crust", "Mantle", "Core", "Magma"],
      ["Which vitamin do we get from sunlight?", "Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B"],
      ["How many bones does an adult human have?", "206", "106", "306", "256"],
      ["Liquid turning into gas is called?", "Evaporation", "Condensation", "Freezing", "Melting"],
      ["Which is a renewable energy source?", "Solar", "Coal", "Oil", "Natural gas"],
      ["What do bees collect to make honey?", "Nectar", "Sap", "Seeds", "Dew"],
      ["What is Earth's natural satellite?", "The Moon", "Venus", "A comet", "The Sun"],
      ["What gas do humans need to breathe in to live?", "Oxygen", "Helium", "Hydrogen", "Carbon dioxide"],
    ]
  },

  {
    id: "geography",
    name: "Geography",
    icon: "🗺️",
    color: "#ff9f5a",
    questions: [
      ["What is the capital of France?", "Paris", "Lyon", "Rome", "Madrid"],
      ["Which is the largest ocean?", "Pacific", "Atlantic", "Indian", "Arctic"],
      ["Which river runs through Egypt?", "Nile", "Congo", "Niger", "Amazon"],
      ["Egypt is on which continent?", "Africa", "Asia", "Europe", "South America"],
      ["What is the capital of Canada?", "Ottawa", "Toronto", "Vancouver", "Montreal"],
      ["Which is the largest country by area?", "Russia", "Canada", "China", "USA"],
      ["Mount Everest is in which mountain range?", "Himalayas", "Andes", "Alps", "Rockies"],
      ["What is the capital of Japan?", "Tokyo", "Kyoto", "Osaka", "Seoul"],
      ["Which country has the Great Barrier Reef?", "Australia", "Brazil", "Mexico", "Indonesia"],
      ["What is the capital of Australia?", "Canberra", "Sydney", "Melbourne", "Perth"],
      ["The Sahara Desert is located in?", "Africa", "Asia", "Australia", "South America"],
      ["Which country is shaped like a boot?", "Italy", "Spain", "Greece", "Chile"],
      ["Which river flows through London?", "Thames", "Seine", "Danube", "Rhine"],
      ["What is the capital of Brazil?", "Brasília", "Rio de Janeiro", "São Paulo", "Lima"],
      ["Which is the largest hot desert?", "Sahara", "Gobi", "Kalahari", "Arabian"],
      ["What is the capital of Italy?", "Rome", "Milan", "Venice", "Naples"],
      ["The Great Lakes are in which continent?", "North America", "Europe", "Asia", "Africa"],
      ["What is the capital of Egypt?", "Cairo", "Alexandria", "Giza", "Luxor"],
      ["Which ocean lies between Africa and Australia?", "Indian", "Atlantic", "Pacific", "Arctic"],
      ["What symbol is on Canada's flag?", "Maple leaf", "Beaver", "Moose", "Pine tree"],
      ["What is the capital of Spain?", "Madrid", "Barcelona", "Lisbon", "Seville"],
      ["The equator passes through which country?", "Ecuador", "Chile", "Mexico", "Argentina"],
    ]
  },

  {
    id: "history",
    name: "History",
    icon: "🏛️",
    color: "#e08cff",
    questions: [
      ["Who was the first President of the USA?", "George Washington", "Abraham Lincoln", "Thomas Jefferson", "John Adams"],
      ["Which people built the pyramids at Giza?", "Ancient Egyptians", "Romans", "Greeks", "Vikings"],
      ["In what year did World War II end?", "1945", "1918", "1939", "1950"],
      ["Who sailed across the Atlantic in 1492?", "Christopher Columbus", "Ferdinand Magellan", "Vasco da Gama", "James Cook"],
      ["Which country built the Great Wall?", "China", "Japan", "India", "Mongolia"],
      ["What language did the ancient Romans speak?", "Latin", "Greek", "Italian", "Etruscan"],
      ["In what year did the Titanic sink?", "1912", "1905", "1920", "1898"],
      ["Who was the main author of the Declaration of Independence?", "Thomas Jefferson", "Benjamin Franklin", "George Washington", "John Adams"],
      ["The Renaissance began in which country?", "Italy", "France", "England", "Spain"],
      ["In what year did the Berlin Wall fall?", "1989", "1961", "1975", "1991"],
      ["Who was the first person to walk on the Moon?", "Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"],
      ["Which ancient Greek city was famous for its warriors?", "Sparta", "Athens", "Corinth", "Troy"],
      ["Which people sailed from Scandinavia in longships?", "Vikings", "Romans", "Aztecs", "Persians"],
      ["The Magna Carta was signed in which year?", "1215", "1066", "1492", "1776"],
      ["Which boy pharaoh's tomb was found in 1922?", "Tutankhamun", "Ramses II", "Cleopatra", "Khufu"],
      ["Who was US President during the Civil War?", "Abraham Lincoln", "Ulysses Grant", "Andrew Jackson", "Thomas Jefferson"],
      ["The Industrial Revolution began in which country?", "Britain", "USA", "Germany", "Japan"],
      ["Who invented the printing press in Europe?", "Johannes Gutenberg", "Isaac Newton", "Galileo", "Leonardo da Vinci"],
      ["Which country gave the USA the Statue of Liberty?", "France", "England", "Spain", "Canada"],
      ["In what year did Canada become a country?", "1867", "1776", "1900", "1812"],
      ["Who led India's non-violent independence movement?", "Mahatma Gandhi", "Genghis Khan", "Napoleon", "Julius Caesar"],
      ["Who was the first female Prime Minister of the UK?", "Margaret Thatcher", "Theresa May", "Queen Victoria", "Jacinda Ardern"],
    ]
  },

  {
    id: "english",
    name: "English & Vocabulary",
    icon: "📚",
    color: "#ff6b8b",
    questions: [
      ["Which word means the same as 'happy'?", "Joyful", "Gloomy", "Angry", "Sleepy"],
      ["Opposite of 'ancient'?", "Modern", "Old", "Historic", "Aged"],
      ["Which of these is a verb?", "Jump", "Happy", "Window", "Slowly"],
      ["Plural of 'mouse' (the animal)?", "Mice", "Mouses", "Mices", "Mousen"],
      ["Which is a metaphor?", "Time is a thief", "As fast as a cheetah", "He ran like the wind", "She sang like a bird"],
      ["Which is a simile?", "As brave as a lion", "Life is a journey", "He is a rock", "The wind whispered"],
      ["Which spelling is correct?", "Necessary", "Neccessary", "Necesary", "Neccesary"],
      ["Fill in: '___ going to the park.'", "They're", "Their", "There", "Thier"],
      ["'Benevolent' means?", "Kind", "Cruel", "Lazy", "Loud"],
      ["'Abundant' means?", "Plentiful", "Rare", "Tiny", "Broken"],
      ["Past tense of 'go'?", "Went", "Goed", "Gone", "Going"],
      ["Who wrote 'Romeo and Juliet'?", "William Shakespeare", "Charles Dickens", "Mark Twain", "Jane Austen"],
      ["A word that describes a noun is called a(n)?", "Adjective", "Adverb", "Verb", "Pronoun"],
      ["Opposite of 'generous'?", "Stingy", "Kind", "Giving", "Gentle"],
      ["Which punctuation mark ends a question?", "Question mark", "Period", "Comma", "Colon"],
      ["'Reluctant' means?", "Unwilling", "Eager", "Excited", "Brave"],
      ["Which word is an adverb?", "Quickly", "Quick", "Quicker", "Quickness"],
      ["Exaggeration for effect is called?", "Hyperbole", "Simile", "Alliteration", "Irony"],
      ["Repeating the same starting sound in words is?", "Alliteration", "Metaphor", "Onomatopoeia", "Idiom"],
      ["A word like 'buzz' or 'splash' is an example of?", "Onomatopoeia", "Hyperbole", "Idiom", "Rhyme"],
      ["'It's raining cats and dogs' is a(n)?", "Idiom", "Simile", "Metaphor", "Proverb"],
      ["Which word means the same as 'big'?", "Enormous", "Tiny", "Narrow", "Short"],
      ["Words with the same meaning are called?", "Synonyms", "Antonyms", "Homonyms", "Acronyms"],
      ["Which is a complete sentence?", "The dog barked loudly.", "Running down the street.", "Because it was late.", "After the long game."],
    ]
  },

  {
    id: "trivia",
    name: "Fun Trivia",
    icon: "🎉",
    color: "#b4ff5a",
    questions: [
      ["How many players per team are on the field in soccer?", "11", "9", "10", "12"],
      ["How many colors are in a rainbow?", "7", "5", "6", "8"],
      ["What is the largest mammal?", "Blue whale", "Elephant", "Giraffe", "Hippo"],
      ["What is the fastest land animal?", "Cheetah", "Lion", "Horse", "Leopard"],
      ["How many days are in a leap year?", "366", "365", "364", "367"],
      ["Which instrument has 88 keys?", "Piano", "Guitar", "Violin", "Flute"],
      ["Which chess piece moves diagonally?", "Bishop", "Rook", "Knight", "Pawn"],
      ["How many sides does a hexagon have?", "6", "5", "8", "7"],
      ["What is the tallest animal?", "Giraffe", "Elephant", "Ostrich", "Camel"],
      ["What are the three primary colors of paint?", "Red, yellow, blue", "Red, green, orange", "Pink, black, white", "Green, purple, orange"],
      ["How many rings are on the Olympic flag?", "5", "4", "6", "7"],
      ["What is the currency of Japan?", "Yen", "Won", "Yuan", "Dollar"],
      ["What do giant pandas mostly eat?", "Bamboo", "Fish", "Berries", "Honey"],
      ["Which sport uses a shuttlecock?", "Badminton", "Tennis", "Squash", "Golf"],
      ["How many minutes are in one day?", "1,440", "1,240", "1,640", "2,400"],
      ["Which animal is a marsupial?", "Kangaroo", "Zebra", "Dolphin", "Camel"],
      ["Who painted the Mona Lisa?", "Leonardo da Vinci", "Michelangelo", "Van Gogh", "Picasso"],
      ["What language is mainly spoken in Brazil?", "Portuguese", "Spanish", "French", "English"],
      ["Which sea animal has eight arms?", "Octopus", "Crab", "Shark", "Dolphin"],
      ["How many strings does a standard guitar have?", "6", "4", "5", "8"],
      ["Which sport uses the term 'love' for a score of zero?", "Tennis", "Golf", "Hockey", "Rugby"],
      ["Where did the Olympic Games originate?", "Ancient Greece", "Ancient Rome", "Egypt", "China"],
      ["What does CPU stand for?", "Central Processing Unit", "Computer Personal Unit", "Core Program Utility", "Central Power Unit"],
    ]
  },

];
