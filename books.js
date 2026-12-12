const CATEGORIES = [
  "Business, Entrepreneurship & Economics",
  "Computer & Technology",
  "Fiction",
  "Filmmaking",
  "Graphic Design, Colour Theory & Visual Communication",
  "History & Civilisation",
  "Islam",
  "Philosophy & Critical Thinking",
  "Psychology & Human Behaviour",
  "Science",
  "Self Help",
  "Writing"
];

const BOOKS = [
  {
    "id": "book-1",
    "title": "Basic Economics: A Citizen's Guide to the Economy",
    "author": "Thomas Sowell",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/Sowell Basic Economics A Citizen's Guide to the Economy.pdf"
  },
  {
    "id": "book-2",
    "title": "The Almanack of Naval Ravikant",
    "author": "Eric Jorgenson",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/THE ALMANACK OF NAVAL RAVIKANT.pdf"
  },
  {
    "id": "book-3",
    "title": "The E-Myth Revisited",
    "author": "Michael E. Gerber",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/The E-Myth Revisited - Michael E. Gerber.pdf"
  },
  {
    "id": "book-4",
    "title": "The Lean Startup",
    "author": "Eric Ries",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/The Lean Startup - Erick Ries.pdf"
  },
  {
    "id": "book-5",
    "title": "The Mom Test",
    "author": "Rob Fitzpatrick",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/The-Mom-Test.pdf"
  },
  {
    "id": "book-6",
    "title": "The Personal MBA",
    "author": "Josh Kaufman",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/the-personal-mba.pdf"
  },
  {
    "id": "book-7",
    "title": "Security Engineering",
    "author": "Ross Anderson",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/4900-14-security-engineering.pdf"
  },
  {
    "id": "book-8",
    "title": "Code: The Hidden Language of Computer Hardware and Software",
    "author": "Charles Petzold",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/Charles Petzold - Code_ The Hidden Language of Computer Hardware and Software-Microsoft Press (2000)_text.pdf"
  },
  {
    "id": "book-9",
    "title": "The Web Application Hacker's Handbook",
    "author": "Dafydd Stuttard & Marcus Pinto",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/The Web Application Hacker'S Handbook PDF.pdf"
  },
  {
    "id": "book-10",
    "title": "Computer Networking: A Top-Down Approach",
    "author": "James F. Kurose & Keith W. Ross",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/computernetworki0000jame_y6m8.pdf"
  },
  {
    "id": "book-11",
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/The_Alchemist_by_Paulo_Coelho.pdf"
  },
  {
    "id": "book-12",
    "title": "The Stranger",
    "author": "Albert Camus",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/The_Stranger_-_Albert_Camus.pdf"
  },
  {
    "id": "book-13",
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/ToKillaMockingbird-FullText.pdf"
  },
  {
    "id": "book-14",
    "title": "Crime and Punishment",
    "author": "Fyodor Dostoevsky",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/crimepunishment00dostuoft.pdf"
  },
  {
    "id": "book-15",
    "title": "Nineteen Eighty-Four",
    "author": "George Orwell",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/orwell1984.pdf"
  },
  {
    "id": "book-16",
    "title": "Ways of Seeing",
    "author": "John Berger",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/John Berger - Ways of Seeing_text.pdf"
  },
  {
    "id": "book-17",
    "title": "On Directing Film",
    "author": "David Mamet",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/On Directing Film PDF.pdf"
  },
  {
    "id": "book-18",
    "title": "The Visual Story",
    "author": "Bruce Block",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/The visual Story.pdf"
  },
  {
    "id": "book-19",
    "title": "In the Blink of an Eye",
    "author": "Walter Murch",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/Walter Murch - In the Blink of an Eye Revised 2nd Edition (2001, Silman-James Pr).pdf"
  },
  {
    "id": "book-20",
    "title": "Cinematography Theory",
    "author": "Blain Brown",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/cinematography theory by blain brown.pdf"
  },
  {
    "id": "book-21",
    "title": "Interaction of Color",
    "author": "Josef Albers",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/9780300179354.pdf"
  },
  {
    "id": "book-22",
    "title": "The Design of Everyday Things",
    "author": "Don Norman",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/The Design of Everyday Things by Don Norman.pdf"
  },
  {
    "id": "book-23",
    "title": "Thinking with Type",
    "author": "Ellen Lupton",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/Thinking_with_Type.pdf"
  },
  {
    "id": "book-24",
    "title": "The Visual Display of Quantitative Information",
    "author": "Edward R. Tufte",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/tufte_visual_display_of_quantitative_information_low-res_text.pdf"
  },
  {
    "id": "book-25",
    "title": "A Little History of the World",
    "author": "E. H. Gombrich",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/Gombrich - A Little History of the World.pdf"
  },
  {
    "id": "book-26",
    "title": "India After Gandhi",
    "author": "Ramachandra Guha",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/India After Gandhi by Ramchandra Guha.pdf"
  },
  {
    "id": "book-27",
    "title": "Prisoners of Geography",
    "author": "Tim Marshall",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/Prisoners of Geography - Tim Marshall.pdf"
  },
  {
    "id": "book-28",
    "title": "The Silk Roads",
    "author": "Peter Frankopan",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/READ 722PG PDF BOOK The Silk Roads -- Peter Frankopan.pdf"
  },
  {
    "id": "book-29",
    "title": "Sapiens: A Brief History of Humankind",
    "author": "Yuval Noah Harari",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/Sapiens- A Brief History of Humankind.pdf"
  },
  {
    "id": "book-30",
    "title": "The Muqaddimah",
    "author": "Ibn Khaldun",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/The Muqaddimah PDF.pdf"
  },
  {
    "id": "book-31",
    "title": "The Voice of Human Justice",
    "author": "George Jordac",
    "category": "Islam",
    "pdfPath": "pdfs/islam/GeorgeJordac-TheVoiceOfHumanJustice.pdf"
  },
  {
    "id": "book-32",
    "title": "Nahjul Balagha",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/Nahjul-Balagha .pdf"
  },
  {
    "id": "book-33",
    "title": "The Study Quran",
    "author": "Seyyed Hossein Nasr (Ed.)",
    "category": "Islam",
    "pdfPath": "pdfs/islam/The Study Quran.pdf"
  },
  {
    "id": "book-34",
    "title": "The Succession to Muhammad",
    "author": "Wilferd Madelung",
    "category": "Islam",
    "pdfPath": "pdfs/islam/kupdf.net_the-succession-to-muhammad.pdf"
  },
  {
    "id": "book-35",
    "title": "The Clear Quran: A Thematic English Translation",
    "author": "Dr. Mustafa Khattab",
    "category": "Islam",
    "pdfPath": "pdfs/islam/the-clear-quran-a-thematic-english-translation.pdf"
  },
  {
    "id": "book-36",
    "title": "Justice: What's the Right Thing to Do?",
    "author": "Michael J. Sandel",
    "category": "Philosophy & Critical Thinking",
    "pdfPath": "pdfs/philosophy/BJGPbookreviewJusticebySandel.pdf"
  },
  {
    "id": "book-37",
    "title": "Sophie's World",
    "author": "Jostein Gaarder",
    "category": "Philosophy & Critical Thinking",
    "pdfPath": "pdfs/philosophy/Sophie's World ( PDFDrive ).pdf"
  },
  {
    "id": "book-38",
    "title": "Meditations",
    "author": "Marcus Aurelius",
    "category": "Philosophy & Critical Thinking",
    "pdfPath": "pdfs/philosophy/meditationsofmar00marc.pdf"
  },
  {
    "id": "book-39",
    "title": "Man's Search for Meaning",
    "author": "Viktor E. Frankl",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/632ecf70b27a5-man-s-search-for-meaning.pdf"
  },
  {
    "id": "book-40",
    "title": "Behave",
    "author": "Robert M. Sapolsky",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/Behave PDF.pdf"
  },
  {
    "id": "book-41",
    "title": "Thinking, Fast and Slow",
    "author": "Daniel Kahneman",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/Daniel Kahneman-Thinking, Fast and Slow.pdf"
  },
  {
    "id": "book-42",
    "title": "The Man Who Mistook His Wife for a Hat",
    "author": "Oliver Sacks",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/Sacks, Oliver - Man Who Mistook His Wife for a Hat (Simon Schuster, 1985).pdf"
  },
  {
    "id": "book-43",
    "title": "The Happiness Hypothesis",
    "author": "Jonathan Haidt",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/The Happiness Hypothesis PDF.pdf"
  },
  {
    "id": "book-44",
    "title": "Astrophysics for People in a Hurry",
    "author": "Neil deGrasse Tyson",
    "category": "Science",
    "pdfPath": "pdfs/science/Astrophysics for People in a H - Neil de Grasse Tyson_413.pdf"
  },
  {
    "id": "book-45",
    "title": "Cosmos",
    "author": "Carl Sagan",
    "category": "Science",
    "pdfPath": "pdfs/science/Carl Sagan - Cosmos (2011).pdf"
  },
  {
    "id": "book-46",
    "title": "The Selfish Gene",
    "author": "Richard Dawkins",
    "category": "Science",
    "pdfPath": "pdfs/science/The Selfish Gene.pdf"
  },
  {
    "id": "book-47",
    "title": "Atomic Habits",
    "author": "James Clear",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/Atomic Habits.pdf"
  },
  {
    "id": "book-48",
    "title": "Psycho- Cybernetics",
    "author": "",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/Psycho- Cybernetics.pdf"
  },
  {
    "id": "book-49",
    "title": "Rework",
    "author": "Jason Fried & David Heinemeier Hansson",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/Rework.pdf"
  },
  {
    "id": "book-50",
    "title": "Rich Dad Poor Dad",
    "author": "Robert T. Kiyosaki",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/Rich Dad Poor Dad.pdf"
  },
  {
    "id": "book-51",
    "title": "The Book of Happiness",
    "author": "",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/The Book of Happiness.pdf"
  },
  {
    "id": "book-52",
    "title": "The Psychology of Money",
    "author": "Morgan Housel",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/The Psychology of Money.pdf"
  },
  {
    "id": "book-53",
    "title": "Zero to One",
    "author": "Peter Thiel & Blake Masters",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/Zero to One.pdf"
  },
  {
    "id": "book-54",
    "title": "Writing",
    "author": "Stephen King",
    "category": "Writing",
    "pdfPath": "pdfs/writing/Writing by Stephen King.pdf"
  },
  {
    "id": "book-55",
    "title": "Bird by Bird",
    "author": "Anne Lamott",
    "category": "Writing",
    "pdfPath": "pdfs/writing/bird-by-bird-pdf.pdf"
  }
];
