import React, { useState, useEffect } from "react";

function EventForm({ onCreate, onUpdate, selectedEvent, clearSelected }) {
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (selectedEvent) {
      setTitle(selectedEvent.title || "");
      setStartTime(selectedEvent.startTime ? selectedEvent.startTime.slice(0, 16) : "");
      setEndTime(selectedEvent.endTime ? selectedEvent.endTime.slice(0, 16) : "");
      setDescription(selectedEvent.description || "");
    } else {
      setTitle("");
      setStartTime("");
      setEndTime("");
      setDescription("");
    }
  }, [selectedEvent]);

  function handleSubmit(e) {
    e.preventDefault();
    const event = {
      title,
      startTime,
      endTime,
      description,
    };
    if (selectedEvent) {
      onUpdate(selectedEvent.id, event);
    } else {
      onCreate(event);
    }
    clearSelected();
  }

  return (
    <div className="card form-container">
      <h2>{selectedEvent ? "Edit Event" : "Create New Event"}</h2>
      <form onSubmit={handleSubmit} className="event-form">
        
        <div className="form-group">
          <label>Event Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="E.g., Team Meeting, Annual Conference..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group half-width">
            <label>Start Time</label>
            <input
              type="datetime-local"
              className="form-control"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </div>

          <div className="form-group half-width">
            <label>End Time</label>
            <input
              type="datetime-local"
              className="form-control"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Description (Optional)</label>
          <textarea
            className="form-control textarea"
            placeholder="Add some details about the event..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-add">
            {selectedEvent ? "Update Event" : "+ Add Event"}
          </button>
          
          {selectedEvent && (
            <button type="button" className="btn btn-cancel" onClick={clearSelected}>
              Cancel
            </button>
          )}
        </div>
        
      </form>
    </div>
  );
}

export default EventForm;
