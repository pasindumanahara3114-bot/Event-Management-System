import React, { useState, useEffect } from "react";
import EventList from "./components/EventList";
import EventForm from "./components/EventForm";
import MergedEvents from "./components/MergedEvents";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showMerged, setShowMerged] = useState(false);
  const [mergedEvents, setMergedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  function fetchEvents() {
    setLoading(true);
    fetch("http://localhost:8080/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => {
        setEvents([]);
        setLoading(false);
      });
  }

  function handleCreate(event) {
    fetch("http://localhost:8080/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    }).then((res) => {
      if (res.ok) fetchEvents();
    });
  }

  function handleDelete(id) {
    fetch(`http://localhost:8080/events/${id}`, { method: "DELETE" }).then(
      (res) => {
        if (res.ok) fetchEvents();
      }
    );
  }

  function handleEdit(event) {
    setSelectedEvent(event);
  }

  function handleUpdate(id, event) {
    fetch(`http://localhost:8080/events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    }).then((res) => {
      if (res.ok) {
        setSelectedEvent(null);
        fetchEvents();
      }
    });
  }

  function handleShowMerged() {
    if (!showMerged) {
      setLoading(true);
      fetch("http://localhost:8080/events/merged")
        .then((res) => res.json())
        .then((data) => {
          setMergedEvents(data);
          setLoading(false);
        }).catch(() => setLoading(false));
    }
    setShowMerged(!showMerged);
  }

  return (
    <div className="app-container">
      <h1 className="app-header">Event Manager</h1>
      
      <EventForm
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        selectedEvent={selectedEvent}
        clearSelected={() => setSelectedEvent(null)}
      />

      {loading && !showMerged ? (
        <div className="loading-state">Loading events...</div>
      ) : (
        <EventList
          events={events}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}

      <button className="btn btn-merge" onClick={handleShowMerged}>
        {showMerged ? "Hide Merged Events" : "Show Merged Events"}
      </button>

      {showMerged && (
        loading ? <div className="loading-state">Loading merged events...</div> : <MergedEvents events={mergedEvents} />
      )}
    </div>
  );
}

export default App;
