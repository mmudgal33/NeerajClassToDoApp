import React from 'react';
//import ReactDOM from 'react-dom/client';
//import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';

import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/js/dist/modal";
import ReactDOM from "react-dom/client";

import "./index.css";

import AppJS from "./components_class_todoApp/Todos";
// import Todos from "./components_function_todoApp/Todos";
//import AppJS from "./components_function_todoApp/AppJS"
//import Calculator2 from "./liftingstateup/Calculator2"
//import Composition1 from "./composition/Composition1"
//import AppJS from './AppPropsDrilling/AppJS';
//import AppJS from './ContextApi/AppJS';
// import AppJS from './ResumeBuilder/AppJS';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <Todos/> */}
    <AppJS />
    {/* <Calculator2 /> */}
    {/* <Composition1 /> */}
    {/* <AppPropsDrilling/> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
