export default function LapList({ laps }) {
  if (!laps || laps.length === 0) {
    return <p>No laps yet</p>;
  }

  const convertToMs = (lap) => {
    const [hms, ms] = lap.split(".");
    const [h, m, s] = hms.split(":");
    return (
      parseInt(h) * 3600000 +
      parseInt(m) * 60000 +
      parseInt(s) * 1000 +
      parseInt(ms)
    );
  };

  const lapTimesMs = laps.map(convertToMs);

  return (
    <ul>
      {laps.map((lap, index) => {
        const currentMs = lapTimesMs[index];
        const prevMs = index === 0 ? 0 : lapTimesMs[index - 1];
        const difference = currentMs - prevMs;

        const diffFormatted =
          index === 0
            ? ""
            : ` (+${(difference / 1000).toFixed(3)}s)`;

        return (
          <li key={index}>
            Lap {index + 1}: {lap}
            {index !== 0 && (
              <span style={{ fontSize: "12px", marginLeft: "8px" }}>
                {diffFormatted}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
