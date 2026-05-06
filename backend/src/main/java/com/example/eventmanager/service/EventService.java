package com.example.eventmanager.service;

import com.example.eventmanager.model.Event;
import com.example.eventmanager.repository.EventRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public void createEvent(Event event) {
        validateEvent(event);
        eventRepository.saveEvent(event);
    }

    public List<Event> getAllEvents() {
        return eventRepository.getAllEvents();
    }

    public Event getEventById(int id) {
        return eventRepository.getEventById(id);
    }

    public void updateEvent(int id, Event event) {
        validateEvent(event);
        eventRepository.updateEvent(id, event);
    }

    public void deleteEvent(int id) {
        eventRepository.deleteEvent(id);
    }

    private void validateEvent(Event event) {
        if (event.getTitle() == null || event.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Title cannot be empty");
        }
        if (event.getStartTime() == null || event.getEndTime() == null) {
            throw new IllegalArgumentException("Start time and end time must be provided");
        }
        // Since we are using ISO 8601 strings e.g. 'yyyy-MM-ddTHH:mm', lexicographical comparison works for chronology
        if (event.getStartTime().compareTo(event.getEndTime()) >= 0) {
            throw new IllegalArgumentException("Start time must be before end time");
        }
    }

    public List<Event> getMergedEvents() {
        List<Event> allEvents = eventRepository.getAllEvents();
        if (allEvents == null || allEvents.isEmpty()) {
            return new ArrayList<>();
        }

        // Sort by start time
        allEvents.sort(Comparator.comparing(Event::getStartTime));

        List<Event> mergedList = new ArrayList<>();
        
        // Use a working copy to respect Java object immutability principles
        Event current = new Event(
            allEvents.get(0).getId(),
            allEvents.get(0).getTitle(),
            allEvents.get(0).getStartTime(),
            allEvents.get(0).getEndTime(),
            allEvents.get(0).getDescription()
        );
        
        boolean wasMerged = false;

        for (int i = 1; i < allEvents.size(); i++) {
            Event next = allEvents.get(i);
            
            // Checks for overlapping intervals
            if (next.getStartTime().compareTo(current.getEndTime()) <= 0) {
                String mergedTitle = current.getTitle() + " & " + next.getTitle();
                String newEndTime = (next.getEndTime().compareTo(current.getEndTime()) > 0) 
                        ? next.getEndTime() : current.getEndTime();
                
                current.setEndTime(newEndTime);
                current.setTitle(mergedTitle);
                current.setDescription("Merged Event Range");
                
                // Flag that this working block has successfully combined with at least one target
                wasMerged = true;
            } else {
                // Time gap found! Only push prior cluster to list if it actually merged
                if (wasMerged) {
                    mergedList.add(current);
                }
                
                // Begin a fresh new tracking block
                current = new Event(
                    next.getId(),
                    next.getTitle(),
                    next.getStartTime(),
                    next.getEndTime(),
                    next.getDescription()
                );
                wasMerged = false;
            }
        }
        
        // Catch the final block if the loop gracefully exited on an active merge
        if (wasMerged) {
            mergedList.add(current);
        }

        return mergedList;
    }
}
