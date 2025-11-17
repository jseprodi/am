"use client";

import { useState, useEffect } from "react";
import {
  getEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  type Event,
} from "@/lib/data-store";

export default function EventManagement() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    date: "",
    description: "",
    status: "upcoming" as "upcoming" | "past",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = () => {
    setEvents(getEvents());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && editingEvent) {
      updateEvent(editingEvent.id, formData);
    } else {
      addEvent(formData);
    }
    loadEvents();
    resetForm();
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      name: event.name,
      location: event.location,
      date: event.date,
      description: event.description,
      status: event.status,
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this event?")) {
      deleteEvent(id);
      loadEvents();
      if (editingEvent?.id === id) {
        resetForm();
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      location: "",
      date: "",
      description: "",
      status: "upcoming",
    });
    setIsEditing(false);
    setEditingEvent(null);
  };

  const sortedEvents = [...events].sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === "upcoming" ? -1 : 1;
    }
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  return (
    <div>
      <h2 className="text-3xl font-bold text-vintage-dark mb-6 font-serif">
        Event Management
      </h2>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h3 className="text-xl font-bold text-vintage-dark mb-4">
          {isEditing ? "Edit Event" : "Add New Event"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Event Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="City, State"
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-vintage-dark mb-2">
                Status *
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as "upcoming" | "past",
                  })
                }
                className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
              >
                <option value="upcoming">Upcoming</option>
                <option value="past">Past</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-vintage-dark mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              placeholder="Describe the event and what visitors can expect..."
              className="w-full px-4 py-2 border border-vintage-tan rounded-lg focus:outline-none focus:ring-2 focus:ring-vintage-brown"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-vintage-brown text-vintage-cream px-6 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
            >
              {isEditing ? "Update Event" : "Add Event"}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-vintage-tan text-vintage-dark px-6 py-2 rounded-lg font-semibold hover:bg-vintage-tan/80 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Events List */}
      <div>
        <h3 className="text-2xl font-bold text-vintage-dark mb-4">All Events</h3>
        <div className="space-y-4">
          {sortedEvents.map((event) => {
            const eventDate = new Date(event.date);
            const isPast = eventDate < new Date() && event.status === "upcoming";
            return (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          event.status === "upcoming" && !isPast
                            ? "bg-green-600 text-white"
                            : "bg-gray-500 text-white"
                        }`}
                      >
                        {event.status === "upcoming" && !isPast
                          ? "Upcoming"
                          : "Past"}
                      </span>
                      <span className="text-sm text-vintage-dark/60">
                        {eventDate.toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-vintage-dark mb-2 font-serif">
                      {event.name}
                    </h4>
                    <p className="text-vintage-brown font-semibold mb-2">
                      📍 {event.location}
                    </p>
                    <p className="text-vintage-dark/70">{event.description}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(event)}
                      className="bg-vintage-brown text-vintage-cream px-4 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {events.length === 0 && (
          <p className="text-center text-vintage-dark/60 py-8">
            No events yet. Add your first event above!
          </p>
        )}
      </div>
    </div>
  );
}

