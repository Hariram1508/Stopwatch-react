export default function Controls({ isRunning, start, pause, reset, addLap }) {
  return (
    <div>
      {!isRunning ? (
        <button onClick={start}>Start</button>
      ) : (
        <button onClick={pause}>Pause</button>
      )}
      <button onClick={addLap}>Lap</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
