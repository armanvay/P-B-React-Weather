
import axios, { Axios } from 'axios';
import './App.css'
import Weather from './Componons/Hero/Weather'
import Navber from './Componons/Navber/Navber'
import Rechart from './Componons/Rechart/Rechart';
import Arman from './Componons/Hi/Arman/Arman';

// 1 
// const dataPromis =fetch('Data.json')
// .then(res =>res.json())
//  2
const dataPromis=axios.get("Data.json")



function App() {


  return (
    <>
      <Navber></Navber>
      <Arman></Arman>
      <Weather dataPromis={dataPromis}></Weather>
      <Rechart></Rechart>
    </>
  );
}

export default App
