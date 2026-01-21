import React, { useState } from 'react';
import Confetti from 'react-confetti';


const NewYearCard=()=> {
     const [formData, setFormData] = useState({ name: '', message: '',customMessage:'' });
     const [isCardOpen, setIsCardOpen] = useState(false);

     const wishes = [
  "May this year be your best one yet",
  "May the New Year bring you peace, joy, and happiness",
  "Cheers to a new year and another chance for us to get it right.",
  "May the 12 months of the New Year be full of new achievements for you.",
  "Wishing you success and happiness in the year ahead.",
  "Let's make 2026 the year of improved us. ",
  "May the closeness of your loved ones fill your heart with joy.",
  "Wishing you strength to pursue your goals and clarity to make the right choices.",
  "Let 2026 be the year you embrace change and chase your dreams fearlessly.",
  "May every challenge turn into an opportunity, and every joy be multiplied."
];

     const handleSubmit = (e) => {
    e.preventDefault();

    const finalMessage =
      formData.customMessage.trim() !== ''
        ? formData.customMessage
        : wishes[Math.floor(Math.random() * wishes.length)];

    setFormData({ ...formData, message: finalMessage });
    setIsCardOpen(true);
  };


 return (
    <>

    <div className="container">
    
      {isCardOpen && <Confetti  />}
      
      {!isCardOpen ? (
        <form className="greeting-form" onSubmit={handleSubmit}>
  
          <h1>When ideas take a nap, let’s wake them up by building a card for loved one 💕</h1>
          <input 
            type="text" 
            placeholder="Recipient's Name" 
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          /><br/><br/>
          <textarea
            placeholder="Write your own wish (optional)"
            rows="4"
            value={formData.customMessage}
            onChange={(e) =>
              setFormData({ ...formData, customMessage: e.target.value })
            }
          />

          <br /><br />

        
          <button type="submit">Show My Card</button>
        </form>
      ) : (
        <div>
          <div>
            <h2 className="year">2026</h2>
            <h3>Happy New Year, {formData.name || 'Friend'}!</h3>
            <p>{formData.message}</p>
           <button
  onClick={() => {
    setFormData({ name: '', message: '', customMessage: '' });
    setIsCardOpen(false);
  }}
>
  Create new one
</button>
          </div>
        </div>
      )}
    </div>
    </>
  );

};

export default NewYearCard;
