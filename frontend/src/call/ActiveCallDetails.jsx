import React from "react";

export default function ActiveCallDetails({
  assistantIsSpeaking,
  volumeLevel,
  endCallCallback,
}) {
  return (
    <div className="active-call">
      <h2>Call in Progress</h2>

      <div className="call-status">
        {assistantIsSpeaking ? (
          <p>Assistant is speaking…</p>
        ) : (
          <p>You may speak now</p>
        )}
      </div>

      <div className="volume-container">
        <div
          className="volume-indicator"
          style={{
            transform: `scale(${1 + volumeLevel * 0.5})`,
          }}
        />
      </div>

      <button
        className="end-call-button pulse"
        onClick={endCallCallback}
      >
        End Call
      </button>
    </div>
  );
}
