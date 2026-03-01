// import React from 'react'
// import Navbar from './component/Navbar/Navbar'
// import Hero from './component/Hero/Hero'
// import Explore from'./component/explore/explore'
// import About from'./component/About/about'

// const App = () => {
//   return (
//     <div>
//       <Navbar/>
//       <Hero/>
//       <Explore/>
//       <About/>
//     </div>
//   )
// }

// export default App
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./component/Navbar/Navbar";
// import Hero from "./component/Hero/Hero";
// import About from "./component/About/about";
// import Explore from "./component/explore/explore";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Hero />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/explore" element={<Explore />} />
//       </Routes>
//     </>
//   );
// }

// export default App;
// import { Routes, Route } from "react-router-dom";

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<h1>Home Working</h1>} />
//     </Routes>
//   );
// }

// export default App;


// import { Routes, Route } from "react-router-dom";

// import Navbar from "./component/Navbar/Navbar";
// import Hero from "./component/Hero/Hero";
// import About from "./component/About/about";
// import Explore from "./component/explore/explore";

// function App() {
//   return (
//     <>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Hero />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/explore" element={<Explore />} />

//         {/* Temporary pages (placeholder) */}
//         <Route path="/poll" element={<h1>Poll Page Coming Soon</h1>} />
//         <Route path="/reviews" element={<h1>Reviews Page Coming Soon</h1>} />
//       </Routes>
//     </>
//   );
// }

// export default App;


import Navbar from "./component/Navbar/Navbar";
import Hero from "./component/Hero/Hero";
import Explore from "./component/explore/explore";
import About from "./component/About/about";
import Poll from "./component/Poll/Poll";
import Reviews from "./component/Reviews/Reviews"

function App() {
  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="explore">
        <Explore />
      </section>

      <section id="Poll">
        <Poll/>
      </section>

      <section id="about">
        <About />
      </section>
      
      <section id="Reviews">
        <Reviews/>
      </section>
    </>
  );
}

export default App;

