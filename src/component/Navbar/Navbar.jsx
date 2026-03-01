// import React from 'react'
// import './Navbar.css'
// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav>
//       <Link to="/">Home</Link>
//       <Link to="/about">About</Link>
//       <Link to="/explore">Explore</Link>
//     </nav>
//   );
// }

// export default Navbar;


// const Navbar = () => {
//   return (

//     <nav>
//       <h1> POLLOROID</h1>

//       <div className="nav-buttons">
//         <button>Home</button>
//         <button>Explore</button>
//         <button>Poll</button>
//         <button>About Us</button>
//         <button>Reviews</button>
//       </div>

//     </nav>

//   )
// }

// export default Navbar


// import React from "react";
// import "./Navbar.css";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav>
//       <h1>POLLOROID</h1>

//       <div className="nav-buttons">
//         <Link to="/">
//           <button>Home</button>
//         </Link>

//         <Link to="/explore">
//           <button>Explore</button>
//         </Link>

//         <Link to="/poll">
//           <button>Poll</button>
//         </Link>

//         <Link to="/about">
//           <button>About Us</button>
//         </Link>

//         <Link to="/reviews">
//           <button>Reviews</button>
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import "./Navbar.css";

const Navbar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav>
      <h1>POLLOROID</h1>

      <div className="nav-buttons">
        <button onClick={() => scrollToSection("home")}>Home</button>
        <button onClick={() => scrollToSection("explore")}>Explore</button>
        <button onClick={() => scrollToSection("Poll")}>Poll</button>
        <button onClick={() => scrollToSection("about")}>About Us</button>
        <button onClick={() => scrollToSection("Reviews")}>Reviews</button>
      </div>
    </nav>
  );
};

export default Navbar;






