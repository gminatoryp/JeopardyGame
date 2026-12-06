// ─── CATEGORIES & CLUES ───────────────────────────────────────────────────────
// Each category has a title and exactly 5 clues with values 100–500.
// Edit, add, or remove categories here to customise the board.

const CATEGORIES = [
  {
    title: "1 Timothy",
    clues: [
      { value: 100, question: "The young pastor Paul wrote this letter to", answer: "Who is Timothy (1 Timothy 1:2, ESV)?" },
      { value: 200, question: "Paul calls himself the 'foremost' of these, whom Christ came to save", answer: "What are sinners (1 Timothy 1:15, ESV)?" },
      { value: 300, question: "There is one of these between God and men, the man Christ Jesus", answer: "What is a mediator (1 Timothy 2:5, ESV)?" },
      { value: 400, question: "Paul says the love of this is a root of all kinds of evils", answer: "What is money (1 Timothy 6:10, ESV)?" },
      { value: 500, question: "Paul tells Timothy, 'Let no one despise you for your ___'", answer: "What is youth (1 Timothy 4:12, ESV)?" },
    ],
  },
  {
    title: "Sports",
    clues: [
      { value: 100, question: "Number of players a baseball team has on the field on defense", answer: "What is 9?" },
      { value: 200, question: "The sport played at Wimbledon", answer: "What is tennis?" },
      { value: 300, question: "A score of three goals by one player in hockey or soccer", answer: "What is a hat trick?" },
      { value: 400, question: "The only major U.S. sports trophy named the Lombardi Trophy is awarded in this game", answer: "What is the Super Bowl?" },
      { value: 500, question: "Olympian Eric Liddell refused to run this event on a Sunday in 1924", answer: "What is the 100-meter dash?" },
    ],
  },
  {
    title: "Music",
    clues: [
      { value: 100, question: "Number of lines on a musical staff", answer: "What is 5?" },
      { value: 200, question: "Instrument with 88 keys", answer: "What is the piano?" },
      { value: 300, question: "Composer who wrote 'Messiah,' including the 'Hallelujah' chorus", answer: "Who is George Frideric Handel?" },
      { value: 400, question: "The former slave trader who wrote 'Amazing Grace'", answer: "Who is John Newton?" },
      { value: 500, question: "Musical term meaning to play gradually louder", answer: "What is crescendo?" },
    ],
  },
  {
    title: "World Geography",
    clues: [
      { value: 100, question: "The largest ocean on Earth", answer: "What is the Pacific Ocean?" },
      { value: 200, question: "The longest river in the world, flowing through Egypt", answer: "What is the Nile?" },
      { value: 300, question: "The continent with the most countries", answer: "What is Africa?" },
      { value: 400, question: "The capital city of Australia", answer: "What is Canberra?" },
      { value: 500, question: "The lowest point on land, bordering Israel and Jordan", answer: "What is the Dead Sea?" },
    ],
  },
  {
    title: "Animals",
    clues: [
      { value: 100, question: "The largest animal that has ever lived", answer: "What is the blue whale?" },
      { value: 200, question: "A group of lions is called this", answer: "What is a pride?" },
      { value: 300, question: "The only mammal capable of true flight", answer: "What is the bat?" },
      { value: 400, question: "The animal that spoke to Balaam", answer: "What is a donkey (Numbers 22:28, ESV)?" },
      { value: 500, question: "Number of hearts an octopus has", answer: "What is 3?" },
    ],
  },
];

export default CATEGORIES;
