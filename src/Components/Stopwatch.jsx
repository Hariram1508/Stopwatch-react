import { useState, useEffect } from "react";
import useStopwatch from "../hooks/useStopwatch";
import Display from "./Display";
import Controls from "./Controls";
import LapList from "./LapList";

export default function Stopwatch() {
  const { time, isRunning, start, pause, reset } = useStopwatch();

  const [laps, setLaps] = useState([]);
  const clickSound = new Audio(
  "https://www.soundjay.com/buttons/sounds/button-16.mp3"
);

  const formatTime = (time) => {
    const ms = time % 1000;
    const sec = Math.floor((time / 1000) % 60);
    const min = Math.floor((time / 60000) % 60);
    const hr = Math.floor(time / 3600000);

    return `${String(hr).padStart(2, "0")}:${String(min).padStart(
      2,
      "0"
    )}:${String(sec).padStart(2, "0")}.${String(ms).padStart(3, "0")}`;
  };

const addLap = () => {
  if (isRunning) {
    clickSound.play();
    setLaps((prev) => [...prev, formatTime(time)]);
  }
};

  const handleReset = () => {
  clickSound.play();
  reset();
  setLaps([]);
};
  // 🔥 Keyboard Shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        isRunning ? pause() : start();
      }

      if (e.key === "l") {
        addLap();
      }

      if (e.key === "r") {
        handleReset();
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [isRunning]);

  return (
    <div className="container">
      <Display time={time} />
      <Controls
        isRunning={isRunning}
        start={start}
        pause={pause}
        reset={handleReset}
        addLap={addLap}
      />
      <LapList laps={laps} />
    </div>
  );
}
