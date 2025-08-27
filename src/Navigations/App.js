// import "./App.css";
// import Content from "./Content";
// import Footer from "./Footer";
// import Header from "./Header";
// import Navbar from "./Navbar";
// import Sidebar from "./Sidebar";


// function App() {
//     return (
//         <div>
//             <Header />
//             <Navbar />
//             <div className='col'>
//                 <Content />
//                 <Sidebar />
//             </div>
//             <Footer />
//         </div>
//     );
// }

// export default App;




import "./App.css";

import { Routes, Route } from "react-router-dom"
import Home from "./Home"
import About from "./About"
import Contact from "./Contact"

function App() {
    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
            </Routes>
        </div>
    )
}

export default App






// import { Routes, Route } from "react-router-dom"
// import Home from "./Home"
// import About from "./About"
// import Contact from "./Contact"

// import "./App.css";
// import Content from "./Content";
// import Footer from "./Footer";
// import Header from "./Header";
// import Navbar from "./Navbar";
// import Sidebar from "./Sidebar";


// function App() {
//     return (
//         <div>
//             <Header />
//             <Navbar />
//             <div className='col'>
//                 <div className="App">
//                     <Routes>
//                         <Route path="/" element={<Home />} />
//                         <Route path="about" element={<About />} />
//                         <Route path="contact" element={<Contact />} />
//                     </Routes>
//                 </div>
//                 <Content />
//                 <Sidebar />
//             </div>
//             <Footer />
//         </div>
//     );
// }

// export default App;