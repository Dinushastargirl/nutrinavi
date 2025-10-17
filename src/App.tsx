import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Hi im creating my new react app this time im trying with GOD and I will have successs Im not a failure</h1>
      <WelcomeMessage name="John Doe" age={30} />
      <p>Im using new react components</p>
    </div>
  );
}

type WelcomeProps = {
  name: string;
  age: number;
};

const WelcomeMessage = (props: WelcomeProps) => {
  return (
    <div>
      <h2>Welcome, {props.name}!</h2>
      <p>Your age is {props.age}.</p>
    </div>
  );
}

export default App;
