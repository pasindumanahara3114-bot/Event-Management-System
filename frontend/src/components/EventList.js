import React from "react";

function EventList({ events, onDelete, onEdit }) {
  return (
    <div className="section-container">
      <h2 className="section-title">All Events</h2>
      
      {events.length === 0 ? (
        <div className="empty-state">
          <p>No events found. Add an event to get started.</p>
        </div>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <div className="card event-card" key={event.id}>
              <h3 className="event-title">{event.title}</h3>
              
              <div className="event-time">
                <span className="time-icon">🕒</span> 
                {event.startTime ? event.startTime.replace("T", " ") : ""} 
                <span className="time-separator"> to </span> 
                {event.endTime ? event.endTime.replace("T", " ") : ""}
              </div>
              
              {event.description && (
                <p className="event-desc">{event.description}</p>
              )}
              
              <div className="card-actions">
                <button className="btn btn-edit" onClick={() => onEdit(event)}>
                  Edit
                </button>
                <button className="btn btn-delete" onClick={() => onDelete(event.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EventList;
