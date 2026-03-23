import { use } from "react";
import Show from "./Show";


const Weather = ({ dataPromis }) => {
    const newdata =use(dataPromis)
    const allData=newdata.data;
    // console.log(allData)
  return (
    <div className="grid grid-cols-3">
      {allData.map((weatherData) => (
        <Show key={weatherData.id} weatherData={weatherData}></Show>
      ))}
    </div>
  );
};

export default Weather;