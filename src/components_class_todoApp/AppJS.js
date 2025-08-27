import React, { Component } from 'react';
import './App.css';
import Todos from './components_class_todoApp/Todos';

class AppJS extends Component {
    render() {
      return (
        <div className="container">
          <h1 className="text-center">ToDo App in ReactJS</h1>
          <Todos />
        </div>
      );
    }
  }
  export default AppJS;
  






// index.js

// import React from 'react';
// //import ReactDOM from 'react-dom/client';
// //import './index.css';
// //import App from './App';
// import reportWebVitals from './reportWebVitals';

// import "bootstrap/dist/css/bootstrap.css";
// import "bootstrap/js/dist/modal";
// import ReactDOM from "react-dom/client";
// //import App from "./App";
// import AppJS from "./components_function_todoApp/Todos";
// import "./index.css";

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <AppJS />
//   </React.StrictMode>
// );