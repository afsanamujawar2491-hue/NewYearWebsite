import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import NewYearCard from "./NewYearCard";
import QuotesGenerator from "./QuotesGenerator";
import ResolutionTracker from "./ResolutionTracker";
import HappyNewYear from "./HappyNewYear";
import Footer from "./Footer";



function App() {
  return (
    <>
     
    
      <Navbar />
  
      <Routes>
        <Route path="/index" element={<HappyNewYear/>}/>
        <Route path="/card" element={<NewYearCard />} />
        <Route path="/quotes" element={<QuotesGenerator />} />
        <Route path="/resolutions" element={<ResolutionTracker />} />
      </Routes>
         <Footer/>
    </>
  );
}

export default App;
