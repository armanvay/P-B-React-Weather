import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';
const reschartsData = [
  {
    "id": 101,
    "name": "Abir Hasan",
    "physics": 85,
    "chemistry": 78,
    "math": 92,
    "total": 255,
    "status": "Pass"
  },
  {
    "id": 102,
    "name": "Nusrat Jahan",
    "physics": 72,
    "chemistry": 80,
    "math": 68,
    "total": 220,
    "status": "Pass"
  },
  {
    "id": 103,
    "name": "Rakib Hossain",
    "physics": 45,
    "chemistry": 50,
    "math": 40,
    "total": 135,
    "status": "Fail"
  },
  {
    "id": 104,
    "name": "Sadia Akter",
    "physics": 90,
    "chemistry": 88,
    "math": 95,
    "total": 273,
    "status": "Pass"
  },
  {
    "id": 105,
    "name": "Tanvir Ahmed",
    "physics": 60,
    "chemistry": 55,
    "math": 58,
    "total": 173,
    "status": "Pass"
  },
  {
    "id": 106,
    "name": "Mehedi Hasan",
    "physics": 35,
    "chemistry": 42,
    "math": 30,
    "total": 107,
    "status": "Fail"
  }
];

const Rechart = () => {



    return (
      <div>
        <div className='flex justify-center mt-10 font-bold mb-20'>
          <LineChart width={900} height={400} data={reschartsData}>
            <XAxis dataKey={"name"}></XAxis>
            <YAxis dataKey={"total"}></YAxis>
            <Line dataKey="math" stroke="green"></Line>
            <Line dataKey="chemistry" stroke="purple"></Line>
            <Line dataKey="physics"></Line>
          </LineChart>
        </div>
        <div>
            
        </div>
      </div>
    );
};

export default Rechart;