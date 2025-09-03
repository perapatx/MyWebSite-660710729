
import React, { useEffect, useState } from "react";



const Clock = () => {
   const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // คำนวณมุมการหมุนของเข็ม
  const seconds = time.getSeconds() * 6; // 360/60
  const minutes = time.getMinutes() * 6 + time.getSeconds() * 0.1; // 360/60
  const hours = (time.getHours() % 12) * 30 + time.getMinutes() * 0.5; // 360/12

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
      {/* นาฬิกาแบบวงกลม */}
      <div className="relative w-64 h-64 rounded-full border-4 border-green-500 flex items-center justify-center">
        {/* จุดกลาง */}
        <div className="absolute w-4 h-4 bg-green-500 rounded-full z-50"></div>

        {/* เข็มชั่วโมง */}
        <div
          className="absolute w-2 h-16 bg-green-400 origin-bottom"
          style={{ transform: `rotate(${hours}deg)` }}
        ></div>

        {/* เข็มนาที */}
        <div
          className="absolute w-1.5 h-24 bg-green-300 origin-bottom"
          style={{ transform: `rotate(${minutes}deg)` }}
        ></div>

        {/* เข็มวินาที */}
        <div
          className="absolute w-1 h-28 bg-red-500 origin-bottom"
          style={{ transform: `rotate(${seconds}deg)` }}
        ></div>
      </div>

      {/* นาฬิกาดิจิทัล */}
      <div className="mt-6 text-4xl font-mono">
        {time.toLocaleTimeString("en-GB")} {/* HH:MM:SS */}
      </div>
    </div>
  );
};

export default Clock;