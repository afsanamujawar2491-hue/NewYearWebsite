import { Link } from "react-router-dom";

function Navbar() {
  

  return (
    <nav className="navbar">
   
     <Link to="/index"><img src="./images/newyear.webp" alt="Not found" className="logo"></img></Link>
      {/* <h2>🎉 Welcome 2026</h2> */}
      <div>
       
        <Link to="/card">New Year Card</Link>
        <Link to="/quotes">Quotes Generator</Link>
        <Link to="/resolutions">Resolutions</Link>
      </div>
    </nav>
  );
}

export default Navbar;
