import React from "react";

function MergedEvents({ events }) {
  return (
    <div className="section-container merged-section">
      <h2 className="section-title">Merged Events Overview</h2>
      
      {events.length === 0 ? (
        <div className="empty-state">
          <p>No merged events found.</p>
        </div>
      ) : (
        <div className="event-grid">
          {events.map((event, idx) => (
            <div className="card event-card merged-card" key={idx}>
              <h3 className="event-title">{event.title}</h3>
              
              <div className="event-time merged-time">
                <span className="time-icon">⏳</span> 
                {event.startTime ? event.startTime.replace("T", " ") : ""} 
                <span className="time-separator"> to </span> 
                {event.endTime ? event.endTime.replace("T", " ") : ""}
              </div>
              
              {event.description && (
                <p className="event-desc">{event.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MergedEvents;
