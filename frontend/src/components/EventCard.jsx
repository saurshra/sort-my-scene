import { CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  const formattedDate = new Date(event.dateTime).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-white transition-all duration-300">
      <h2 className="text-2xl font-bold text-white mb-4">{event.name}</h2>
      <div className="flex items-center gap-2 text-zinc-400 mb-3">
        <MapPin size={18} />
        <span>{event.venue}</span>
      </div>
      <div className="flex items-center gap-2 text-zinc-400 mb-6">
        <CalendarDays size={18} />
        <span>{formattedDate}</span>
      </div>
      <div className="mb-6">
        <span className="text-sm text-zinc-500">Total Seats</span>

        <p className="text-white text-lg font-semibold">{event.totalSeats}</p>
      </div>
      <Link
        to={`/events/${event._id}`}
        className="block w-full text-center bg-white text-black font-semibold py-3 rounded-xl hover:bg-zinc-200 transition"
      >
        View Seats
      </Link>
    </div>
  );
};

export default EventCard;
