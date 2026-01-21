import { useState } from "react";

function ResolutionTracker() {

      const funnyResolutions = [
    "Eat more snacks than last year 🍿",
    "Go to bed on time… maybe 😴",
    "Laugh at my own jokes even louder 😂",
    "Do homework before the last minute (try!)",
    "Be extra kind and extra silly 😜",
    "Learn something cool and show everyone 😎",
    "Keep my room clean… for at least one day 🧹",
    "Drink more water and less drama 💧",
    "Play outside more (unless it’s too cold 🥶)",
    "Smile every single day 😁"
  ];

  const [resolution, setResolution] = useState(funnyResolutions[0]);

  const generateResolution = () => {
    const randomIndex = Math.floor(Math.random() * funnyResolutions.length);
    setResolution(funnyResolutions[randomIndex]);
  };
    


  return (
    
<div className="container quotes">
      <h1>🎯Sit back, relax, and let the resolution app work its magic! ✨😄</h1>
      <p className="quote-box">"{resolution}"</p>
      <button onClick={generateResolution}>Generate Resolution</button>
    </div>
   
  );
}

export default ResolutionTracker;
