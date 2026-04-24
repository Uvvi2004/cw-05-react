import React, { Component } from 'react';
import './App.css';
import HelloWorld from './components/HelloWorld';
import Counter from './components/Counter';

class App extends Component {
    render() {
        return (
            <div className="App">
                <HelloWorld />
                <Counter />
            </div>
        );
    }
}

export default App;
