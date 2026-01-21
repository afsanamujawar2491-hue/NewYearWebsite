import { useState } from "react";

const quotes = [
    "2026 says: Eat more cake, worry less 🎂😜",
    "Your 2026 quote: Nap hard, laugh harder 😆💤",
    "In 2026: Dance like your socks are on fire! 🧦🔥",
    "2026 advice: Smile at strangers… or at least at your cat 😸",
    "Quote for 2026: Homework can wait, fun can’t 😎",
    "2026 tip: More giggles, less broccoli 🥦😂",
    "In 2026, calories don’t count on Fridays! 🍕😋",
    "Your 2026 motto: Be silly, be loud, be awesome 😜🎉",
    "2026 says: Adventures first, worries later 🏰😄",
    "Quote for 2026: Keep calm and eat cookies 🍪😆",
    "2026 reminder: Laugh at everything—even math problems! ➗😂",
    "Your 2026 advice: More friends, more fun, more ice cream 🍦😎",
    "2026 wisdom: If in doubt, dance it out 💃🤣",
    "Quote for 2026: Stay weird, stay awesome 😝✨",
    "2026 forecast: 100% chance of smiles and silly moments 😁🌈"
  ];
function QuotesGenerator() {
  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  };

  return (
     <div className="container quotes">
      <h1>🌟 New Year Quote for you</h1>
      <p className="quote-box">"{quote}"</p>
      <button onClick={generateQuote}>Generate Quote</button>
    </div>
  );
}

export default QuotesGenerator;
