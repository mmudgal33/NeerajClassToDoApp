import { Component } from "react";
import "../App.css";   // file in outer folder
import ResumeBuilder from './ResumeBuilder';
//import ResumeComponentRebuild from './ResumeComponentRebuild';


class AppJS extends Component {
  render() {
    return (
      <div className="container">
        
        <ResumeBuilder />
        {/* <ResumeComponentRebuild />  */}
      </div>
    );
  }
}
export default AppJS;