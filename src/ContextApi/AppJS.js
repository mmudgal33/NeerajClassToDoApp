import { Component } from "react";
import "../App.css";   // file in outer folder
import ContextApiApp from './ContextApiApp';


class AppJS extends Component {
  render() {
    return (
      <div className="container">
        <h1 className="text-center">ToDo App in ReactJS</h1>
        <ContextApiApp />
      </div>
    );
  }
}
export default AppJS;