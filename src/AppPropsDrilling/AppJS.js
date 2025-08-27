import { Component } from "react";
import "../App.css";   // file in outer folder
import AppPropsDrilling from './AppPropsDrilling';


class AppJS extends Component {
  render() {
    return (
      <div className="container">
        <h1 className="text-center">ToDo App in ReactJS</h1>
        <AppPropsDrilling />
      </div>
    );
  }
}
export default AppJS;