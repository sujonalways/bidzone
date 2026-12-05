import { useEffect, useState } from "react";

function getSecondsRemaining(endTime) {
  const seconds = Math.floor((new Date(endTime).getTime() - Date.now()) / 1000);
  return Number.isFinite(seconds) ? Math.max(seconds, 0) : 0;
}

function AuctionTimer({ endTime }) {
  const [secondsRemaining, setSecondsRemaining] = useState(() =>
    getSecondsRemaining(endTime),
  );

  useEffect(() => {
    function updateCountdown() {
      setSecondsRemaining(getSecondsRemaining(endTime));
    }

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(intervalId);
  }, [endTime]);

  if (secondsRemaining <= 0) {
    return (
      <p className="rounded-lg bg-rose-50 px-4 py-3 text-center text-sm font-semibold text-rose-700">
        Auction Ended
      </p>
    );
  }

  const days = Math.floor(secondsRemaining / 86400);
  const hours = Math.floor((secondsRemaining % 86400) / 3600);
  const minutes = Math.floor((secondsRemaining % 3600) / 60);
  const seconds = secondsRemaining % 60;

  const timeUnits = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-2 rounded-xl bg-slate-900 p-3 text-center text-white"
      aria-label={`${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`}
    >
      {timeUnits.map(({ label, value }) => (
        <div key={label}>
          <p className="text-lg font-bold tabular-nums sm:text-xl">
            {String(value).padStart(2, "0")}
          </p>
          <p className="text-[10px] uppercase tracking-wide text-slate-300 sm:text-xs">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default AuctionTimer;
