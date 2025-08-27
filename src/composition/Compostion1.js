import React from "react";

const Button = ({ onClick, children }) => (
    <button onClick={onClick}>{children}</button>
);
const Composition1 = () => {
    const onClick = () => alert('Hey');
    return (
        <div>
            <Button onClick={onClick}>Click me!</Button>
         </div>
        
    );
};

export default Composition1;


// import "../App.css";   // file in outer folder
// import Todos from "./Todos";
// const AppJS = () => {
//     return (
//         <div className='container'>
            
//         </div>
//     );
// };


