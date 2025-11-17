"use client";

import { useState, useEffect } from "react";
import { getEvents, type Event } from "@/lib/data-store";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getDaysUntil(dateString: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(dateString);
  eventDate.setHours(0, 0, 0, 0);
  const diffTime = eventDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    setEvents(getEvents());
  }, []);

  const upcomingEvents = events.filter((e) => {
    const eventDate = new Date(e.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return e.status === "upcoming" && eventDate >= today;
  });

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-vintage-dark mb-4 font-serif">
          Upcoming Events
        </h1>
        <p className="text-center text-lg text-vintage-dark/70 mb-12 max-w-2xl mx-auto">
          Find us at historical reenactment events across the country. Come visit our tent
          for authentic coffee, tea, and handmade goods.
        </p>

        <div className="space-y-8">
          {upcomingEvents.map((event) => {
            const daysUntil = getDaysUntil(event.date);
            return (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 bg-vintage-brown text-vintage-cream p-8 flex flex-col justify-center items-center text-center">
                    <div className="text-4xl font-bold mb-2">
                      {new Date(event.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div className="text-xl mb-4">
                      {new Date(event.date).toLocaleDateString("en-US", {
                        year: "numeric",
                      })}
                    </div>
                    {daysUntil >= 0 && (
                      <div className="text-sm bg-vintage-dark px-4 py-2 rounded-full">
                        {daysUntil === 0
                          ? "Today!"
                          : daysUntil === 1
                          ? "Tomorrow"
                          : `${daysUntil} days away`}
                      </div>
                    )}
                  </div>
                  <div className="md:w-2/3 p-8">
                    <h2 className="text-2xl font-bold text-vintage-dark mb-2 font-serif">
                      {event.name}
                    </h2>
                    <p className="text-vintage-brown font-semibold mb-4 text-lg">
                      📍 {event.location}
                    </p>
                    <p className="text-vintage-dark/70 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {upcomingEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-vintage-dark/70">
              No upcoming events scheduled. Check back soon!
            </p>
          </div>
        )}

        {/* Calendar View Note */}
        <div className="mt-12 bg-vintage-cream rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-vintage-dark mb-4 font-serif">
            Stay Updated
          </h2>
          <p className="text-vintage-dark/70 mb-4">
            Want to know when we'll be in your area? Follow our blog for updates and
            behind-the-scenes stories from our travels.
          </p>
          <a
            href="/blog"
            className="inline-block bg-vintage-brown text-vintage-cream px-6 py-2 rounded-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
          >
            Visit Our Blog
          </a>
        </div>
      </div>
    </div>
  );
}

