export default function Display({ time }) {
  const formatTime = (time) => {
    const ms = time % 1000;
    const sec = Math.floor((time / 1000) % 60);
    const min = Math.floor((time / 60000) % 60);
    const hr = Math.floor(time / 3600000);

    return `${String(hr).padStart(2, "0")}:
            ${String(min).padStart(2, "0")}:
            ${String(sec).padStart(2, "0")}.
            ${String(ms).padStart(3, "0")}`;
  };

  return <h1>{formatTime(time)}</h1>;
}
