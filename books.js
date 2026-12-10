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
    "title": "Sowell Basic Economics A Citizen's Guide to the Economy",
    "author": "",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/Sowell Basic Economics A Citizen's Guide to the Economy.pdf"
  },
  {
    "id": "book-2",
    "title": "THE ALMANACK OF NAVAL RAVIKANT",
    "author": "",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/THE ALMANACK OF NAVAL RAVIKANT.pdf"
  },
  {
    "id": "book-3",
    "title": "The E Myth Revisited   Michael E. Gerber",
    "author": "",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/The E-Myth Revisited - Michael E. Gerber.pdf"
  },
  {
    "id": "book-4",
    "title": "The Lean Startup   Erick Ries",
    "author": "",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/The Lean Startup - Erick Ries.pdf"
  },
  {
    "id": "book-5",
    "title": "The Mom Test",
    "author": "",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/The-Mom-Test.pdf"
  },
  {
    "id": "book-6",
    "title": "the personal mba",
    "author": "",
    "category": "Business, Entrepreneurship & Economics",
    "pdfPath": "pdfs/business/the-personal-mba.pdf"
  },
  {
    "id": "book-7",
    "title": "4900 14 security engineering",
    "author": "",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/4900-14-security-engineering.pdf"
  },
  {
    "id": "book-8",
    "title": "Charles Petzold   Code  The Hidden Language of Computer Hardware and Software Microsoft Press (2000) text",
    "author": "",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/Charles Petzold - Code_ The Hidden Language of Computer Hardware and Software-Microsoft Press (2000)_text.pdf"
  },
  {
    "id": "book-9",
    "title": "computernetworki0000jame y6m8",
    "author": "",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/computernetworki0000jame_y6m8.pdf"
  },
  {
    "id": "book-10",
    "title": "grokking documentation readthedocs io en latest",
    "author": "",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/grokking-documentation-readthedocs-io-en-latest.pdf"
  },
  {
    "id": "book-11",
    "title": "The Web Application Hacker'S Handbook",
    "author": "",
    "category": "Computer & Technology",
    "pdfPath": "pdfs/computer-tech/The Web Application Hacker'S Handbook PDF.pdf"
  },
  {
    "id": "book-12",
    "title": "crimepunishment00dostuoft",
    "author": "",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/crimepunishment00dostuoft.pdf"
  },
  {
    "id": "book-13",
    "title": "Harry Potter and the Sorcerer'   J. K. Rowling 79",
    "author": "",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/Harry Potter and the Sorcerer' - J. K. Rowling_79.pdf"
  },
  {
    "id": "book-14",
    "title": "orwell1984",
    "author": "",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/orwell1984.pdf"
  },
  {
    "id": "book-15",
    "title": "The Alchemist by Paulo Coelho",
    "author": "",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/The_Alchemist_by_Paulo_Coelho.pdf"
  },
  {
    "id": "book-16",
    "title": "The Stranger Albert Camus",
    "author": "",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/The_Stranger_-_Albert_Camus.pdf"
  },
  {
    "id": "book-17",
    "title": "ToKillaMockingbird FullText",
    "author": "",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/ToKillaMockingbird-FullText.pdf"
  },
  {
    "id": "book-18",
    "title": "OceanofPDF.com The Alchemist",
    "author": "",
    "category": "Fiction",
    "pdfPath": "pdfs/fiction/_OceanofPDF.com_The_Alchemist.pdf"
  },
  {
    "id": "book-19",
    "title": "John Berger   Ways of Seeing text",
    "author": "",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/John Berger - Ways of Seeing_text.pdf"
  },
  {
    "id": "book-20",
    "title": "On Directing Film",
    "author": "",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/On Directing Film PDF.pdf"
  },
  {
    "id": "book-21",
    "title": "preview 9781000433692 A41593664",
    "author": "",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/preview-9781000433692_A41593664.pdf"
  },
  {
    "id": "book-22",
    "title": "The visual Story",
    "author": "",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/The visual Story.pdf"
  },
  {
    "id": "book-23",
    "title": "Walter Murch   In the Blink of an Eye Revised 2nd Edition (2001, Silman James Pr)",
    "author": "",
    "category": "Filmmaking",
    "pdfPath": "pdfs/filmmaking/Walter Murch - In the Blink of an Eye Revised 2nd Edition (2001, Silman-James Pr).pdf"
  },
  {
    "id": "book-24",
    "title": "9780300179354",
    "author": "",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/9780300179354.pdf"
  },
  {
    "id": "book-25",
    "title": "The Design of Everyday Things by Don Norman",
    "author": "",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/The Design of Everyday Things by Don Norman.pdf"
  },
  {
    "id": "book-26",
    "title": "Thinking with Type",
    "author": "",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/Thinking_with_Type.pdf"
  },
  {
    "id": "book-27",
    "title": "tufte visual display of quantitative information low res text",
    "author": "",
    "category": "Graphic Design, Colour Theory & Visual Communication",
    "pdfPath": "pdfs/graphic-design/tufte_visual_display_of_quantitative_information_low-res_text.pdf"
  },
  {
    "id": "book-28",
    "title": "Gombrich   A Little History of the World",
    "author": "",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/Gombrich - A Little History of the World.pdf"
  },
  {
    "id": "book-29",
    "title": "India After Gandhi by Ramchandra Guha",
    "author": "",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/India After Gandhi by Ramchandra Guha.pdf"
  },
  {
    "id": "book-30",
    "title": "Prisoners of Geography   Tim Marshall",
    "author": "",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/Prisoners of Geography - Tim Marshall.pdf"
  },
  {
    "id": "book-31",
    "title": "READ 722PG PDF BOOK The Silk Roads   Peter Frankopan",
    "author": "",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/READ 722PG PDF BOOK The Silk Roads -- Peter Frankopan.pdf"
  },
  {
    "id": "book-32",
    "title": "Sapiens  A Brief History of Humankind",
    "author": "",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/Sapiens- A Brief History of Humankind.pdf"
  },
  {
    "id": "book-33",
    "title": "The Crusades The authoritative history of the war for the Holy Land text",
    "author": "",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/The Crusades The authoritative history of the war for the Holy Land_text.pdf"
  },
  {
    "id": "book-34",
    "title": "The Muqaddimah",
    "author": "",
    "category": "History & Civilisation",
    "pdfPath": "pdfs/history/The Muqaddimah PDF.pdf"
  },
  {
    "id": "book-35",
    "title": "GeorgeJordac TheVoiceOfHumanJustice",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/GeorgeJordac-TheVoiceOfHumanJustice.pdf"
  },
  {
    "id": "book-36",
    "title": "kupdf.net the succession to muhammad",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/kupdf.net_the-succession-to-muhammad.pdf"
  },
  {
    "id": "book-37",
    "title": "The Study Quran",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/The Study Quran.pdf"
  },
  {
    "id": "book-38",
    "title": "the clear quran a thematic english translation",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/the-clear-quran-a-thematic-english-translation.pdf"
  },
  {
    "id": "book-39",
    "title": "Urdu  Kids  Imamia Deeniyat Vol 1   by Tanzeemul Makatib",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/Urdu- Kids- Imamia Deeniyat Vol 1 - by Tanzeemul Makatib.pdf"
  },
  {
    "id": "book-40",
    "title": "Urdu  Kids  Imamia Deeniyat Vol 2   by Tanzeemul Makatib",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/Urdu- Kids- Imamia Deeniyat Vol 2 - by Tanzeemul Makatib.pdf"
  },
  {
    "id": "book-41",
    "title": "Urdu  Kids  Imamia Deeniyat Vol 3   by Tanzeemul Makatib",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/Urdu- Kids- Imamia Deeniyat Vol 3 - by Tanzeemul Makatib.pdf"
  },
  {
    "id": "book-42",
    "title": "Urdu  Kids  Imamia Deeniyat Vol 4   by Tanzeemul Makatib",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/Urdu- Kids- Imamia Deeniyat Vol 4 - by Tanzeemul Makatib.pdf"
  },
  {
    "id": "book-43",
    "title": "Urdu  Kids  Imamia Deeniyat Vol 5   by Tanzeemul Makatib",
    "author": "",
    "category": "Islam",
    "pdfPath": "pdfs/islam/Urdu- Kids- Imamia Deeniyat Vol 5 - by Tanzeemul Makatib.pdf"
  },
  {
    "id": "book-44",
    "title": "BJGPbookreviewJusticebySandel",
    "author": "",
    "category": "Philosophy & Critical Thinking",
    "pdfPath": "pdfs/philosophy/BJGPbookreviewJusticebySandel.pdf"
  },
  {
    "id": "book-45",
    "title": "meditationsofmar00marc",
    "author": "",
    "category": "Philosophy & Critical Thinking",
    "pdfPath": "pdfs/philosophy/meditationsofmar00marc.pdf"
  },
  {
    "id": "book-46",
    "title": "Sophie's World ( PDFDrive )",
    "author": "",
    "category": "Philosophy & Critical Thinking",
    "pdfPath": "pdfs/philosophy/Sophie's World ( PDFDrive ).pdf"
  },
  {
    "id": "book-47",
    "title": "man s search for meaning",
    "author": "",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/632ecf70b27a5-man-s-search-for-meaning.pdf"
  },
  {
    "id": "book-48",
    "title": "Behave",
    "author": "",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/Behave PDF.pdf"
  },
  {
    "id": "book-49",
    "title": "Daniel Kahneman Thinking, Fast and Slow",
    "author": "",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/Daniel Kahneman-Thinking, Fast and Slow.pdf"
  },
  {
    "id": "book-50",
    "title": "Sacks, Oliver   Man Who Mistook His Wife for a Hat (Simon Schuster, 1985)",
    "author": "",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/Sacks, Oliver - Man Who Mistook His Wife for a Hat (Simon Schuster, 1985).pdf"
  },
  {
    "id": "book-51",
    "title": "The Happiness Hypothesis",
    "author": "",
    "category": "Psychology & Human Behaviour",
    "pdfPath": "pdfs/psychology/The Happiness Hypothesis PDF.pdf"
  },
  {
    "id": "book-52",
    "title": "Astrophysics for People in a H   Neil de Grasse Tyson 413",
    "author": "",
    "category": "Science",
    "pdfPath": "pdfs/science/Astrophysics for People in a H - Neil de Grasse Tyson_413.pdf"
  },
  {
    "id": "book-53",
    "title": "Carl Sagan   Cosmos (2011)",
    "author": "",
    "category": "Science",
    "pdfPath": "pdfs/science/Carl Sagan - Cosmos (2011).pdf"
  },
  {
    "id": "book-54",
    "title": "Islam and Science text",
    "author": "",
    "category": "Science",
    "pdfPath": "pdfs/science/Islam and Science_text.pdf"
  },
  {
    "id": "book-55",
    "title": "The Selfish Gene",
    "author": "",
    "category": "Science",
    "pdfPath": "pdfs/science/The Selfish Gene.pdf"
  },
  {
    "id": "book-56",
    "title": "L 0000602269",
    "author": "",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/L-0000602269-pdf.pdf"
  },
  {
    "id": "book-57",
    "title": "Maxwell Maltz PsychoCybernetics",
    "author": "",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/Maxwell-Maltz-PsychoCybernetics.pdf"
  },
  {
    "id": "book-58",
    "title": "Zero to One   Peter Thiel and Blake Masters",
    "author": "",
    "category": "Self Help",
    "pdfPath": "pdfs/self-help/Zero to One - Peter Thiel and Blake Masters.pdf"
  },
  {
    "id": "book-59",
    "title": "2000 On Writing by Stephen King",
    "author": "",
    "category": "Writing",
    "pdfPath": "pdfs/writing/2000 On Writing by Stephen King.pdf"
  },
  {
    "id": "book-60",
    "title": "bird by bird",
    "author": "",
    "category": "Writing",
    "pdfPath": "pdfs/writing/bird-by-bird-pdf.pdf"
  },
  {
    "id": "book-61",
    "title": "cu31924014450716",
    "author": "",
    "category": "Writing",
    "pdfPath": "pdfs/writing/cu31924014450716.pdf"
  }
];
