// After that, we'll make a component called Calculator. It creates an <input> element that allows you to
// enter the speed and saves its value in this.state.speed.
// In addition, the SpeedMonitor is rendered for the current input value.

import { Component } from "react";
import SpeedMonitor from "./SpeedMonitor";

class Calculator extends Component {
    constructor(props) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        // binding function in class component
        this.state = { speed: '' };
    }
    handleChange(e) {
        this.setState({ speed: e.target.value });
    }
    render() {
        const speed = this.state.speed;
        return (

            <fieldset>
                <legend>Enter speed in kilometer per hour:</legend>
                <input
                    value={speed}
                    onChange={this.handleChange} />
                <SpeedMonitor
                    kmph={parseFloat(speed)} />
            </fieldset>
        );
    }
}

export default Calculator;


// function toKmph(miph) {
//     return (miph / 0.6213);
// }
// function toMiph(kmph) {
//     return (kmph * 0.6213);
// }

// function tryConvert(speed, convert) {
//     const input = parseFloat(speed);
//     if (Number.isNaN(input)) {
//         return '';
//     }
//     const output = convert(input);
//     const rounded = Math.round(output * 1000) / 1000;
//     return rounded.toString();
// }