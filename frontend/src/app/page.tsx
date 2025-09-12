import EventCard, { Event } from "./components/EventCard";
import FilterButton from "./components/FilterButton";

export const events: Event[] = [
  {
    id: "badminton-2025-08-29",
    title: "Badminton Tournament",
    date: "29 Aug 2025",
    location: "MSAC Stadium",
    blurb: "WE ARE BACK! Our annual badminton tournament is happening soon!",
    imageUrl:
    "/badminton.png",
    link: "/events/badminton-2025-08-29",
  },
  {
    id: "basketball-weekly-2025-09-03",
    title: "Weekly Basketball Tournament",
    date: "3 September 2025",
    location: "MSAC Stadium",
    blurb: "Our weekly basketball tournament is happening as usual!",
    imageUrl: "/basketball.webp",

    link: "/events/basketball-weekly-2025-09-03",
  },
  {
    id: "icecream-social-2025-11-30",
    title: "ICE-CREAM Social event",
    date: "30 November 2025",
    location: "Melbourne City",
    blurb:
      "Join us for an ice-cream Social Event where you can enjoy good food and make friends!",
    imageUrl:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1000&auto=format&fit=crop",
    link: "/events/icecream-social-2025-11-30",
  },
];

export default function HomePage() {
  return (
    <div className="container">
      <div className="sectionHeader">
        <h2>Recommended for you</h2>
        <FilterButton />
      </div>

      <div className="grid">
        {events.map((e) => (
          <EventCard key={e.id} e={e} />
        ))}
      </div>
    </div>
  );
}

