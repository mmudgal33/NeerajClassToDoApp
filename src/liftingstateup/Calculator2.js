import { Component } from "react";
import SpeedMonitor from "./SpeedMonitor";
import SpeedInput from "./SpeedInput";


class Calculator2 extends Component {
    constructor(props) {
        super(props);
        this.handleKmphChange = this.handleKmphChange.bind(this);
        this.handleMiphChange = this.handleMiphChange.bind(this);
        this.state = { speed: '', scale: '' };

    }
    handleKmphChange(speed) {
        this.setState({ scale: 'km', speed });
    }
    handleMiphChange(speed) {
        this.setState({ scale: 'mi', speed });
    }

    toKmph(miph) {
        return (miph / 0.6213);
    }
    toMiph(kmph) {
        return (kmph * 0.6213);
    }

    tryConvert(speed, convert) {
        const input = parseFloat(speed);
        if (Number.isNaN(input)) {
            return '';
        }
        const output = convert(input);
        const rounded = Math.round(output * 1000) / 1000;
        return rounded.toString();
    }

    render() {
        const scale = this.state.scale;
        const speed = this.state.speed;
        const kmph = scale === 'mi' ? this.tryConvert(speed, this.toKmph) : speed;
        const miph = scale === 'km' ? this.tryConvert(speed, this.toMiph) : speed;
        return (
            <div>
                <SpeedInput
                    scale="km"
                    speed={kmph}
                    onSpeedChange={this.handleKmphChange} />
                <SpeedInput
                    scale="mi"
                    speed={miph}
                    onSpeedChange={this.handleMiphChange} />
                <SpeedMonitor
                    kmph={parseFloat(kmph)} />
            </div>
        );
    }

}

export default Calculator2;



// this.toKmph = this.toKmph.bind(this);
// this.toMiph = this.toMiph.bind(this);
// this.tryConvert = this.tryConvert.bind(this);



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











// After that, we'll make a component called Calculator. It creates an <input> element that allows you to
// enter the speed and saves its value in this.state.speed.
// In addition, the SpeedMonitor is rendered for the current input value.

// class Calculator extends Component {
//     constructor(props) {
//         super(props);
//         this.handleChange = this.handleChange.bind(this);
//         // binding function in class component
//         this.state = { speed: '' };
//     }
//     handleChange(e) {
//         //this.setState({ speed: e.target.value });
//         // Before: this.setState({speed: e.target.value});
//         this.props.onSpeedChange(e.target.value);
//     }
//     render() {
//         const speed = this.state.speed;
//         return (

//             <fieldset>
//                 <div>
//                     <SpeedInput scale="km" />
//                     <SpeedInput scale="mi" />
//                 </div>

//                 <legend>Enter speed in kilometer per hour:</legend>
//                 <input
//                     value={speed}
//                     onChange={this.handleChange} />
//                 <SpeedMonitor
//                     kmph={parseFloat(speed)} />
//             </fieldset>
//         );
//     }
// }