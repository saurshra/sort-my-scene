import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";
import { ArrowBigLeft } from "lucide-react";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [reservationId, setReservationId] = useState(null);
  const [reservedSeats, setReservedSeats] = useState([]);
  const [expiresAt, setExpiresAt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");

  const fetchEventDetails = async () => {
    try {
      const { data } = await api.get(`/events/${id}`);

      setEvent(data.event);
      setSeats(data.seats);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventDetails();
  }, []);

  useEffect(() => {
    if (!expiresAt) return;
    const interval = setInterval(() => {
      const now = new Date().getTime();

      const expiry = new Date(expiresAt).getTime();

      const difference = expiry - now;

      if (difference <= 0) {
        clearInterval(interval);

        setTimeLeft("Expired");

        return;
      }

      const minutes = Math.floor(difference / (1000 * 60));

      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft(
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
          2,
          "0",
        )}`,
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt]);

  useEffect(() => {
    const expiry = localStorage.getItem("reservationExpiry");
    const reservationId = localStorage.getItem("reservationId");
    const reservedSeats = localStorage.getItem("reservedSeats");

    if (!expiry || !reservationId) return;

    const remaining = new Date(expiry).getTime() - Date.now();

    if (remaining <= 0) {
      localStorage.removeItem("reservationExpiry");
      localStorage.removeItem("reservationId");
      return;
    }

    setExpiresAt(expiry);
    setReservationId(reservationId);
    setReservedSeats(reservedSeats.split(","));
  }, []);

  const handleSeatClick = (seat) => {
    if (seat.status !== "available") return;

    setSelectedSeats((prev) => {
      const exists = prev.includes(seat.seatNumber);

      if (exists) {
        return prev.filter((item) => item !== seat.seatNumber);
      }

      return [...prev, seat.seatNumber];
    });
  };

  const handleReserveSeats = async () => {
    try {
      setLoading(true);

      const { data } = await api.post("/reserve", {
        eventId: id,
        seatNumbers: selectedSeats,
      });
      //   console.log("reservation response", data);
      setReservationId(data.reservation._id);
      setReservedSeats(data.reservation.seatNumbers);

      setExpiresAt(data.reservation.expiresAt);
      localStorage.setItem("reservationExpiry", data.reservation.expiresAt);
      localStorage.setItem("reservationId", data.reservation._id);
      localStorage.setItem(
        "reservedSeats",
        data.reservation.seatNumbers.join(","),
      );
      localStorage.setItem("eventId", id);

      toast.success("Seats Reserved Successfully");
      setSelectedSeats([]);

      fetchEventDetails();
    } catch (error) {
      toast.error(error.response?.data?.message || "Reservation Failed");
      if (error.response.status === 401) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmBooking = async () => {
    try {
      const { data } = await api.post("/bookings", {
        reservationId,
      });

      toast.success("Booking Successful");

      setReservationId(null);
      setExpiresAt(null);
      localStorage.removeItem("reservationId");
      localStorage.removeItem("reservationExpiry");
      localStorage.removeItem("reservedSeats");
      localStorage.removeItem("eventId");

      fetchEventDetails();
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking Failed");
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <h1 className="text-white">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">{event.name}</h1>

          <p className="text-zinc-400 mt-2">{event.venue}</p>
        </div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-6 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded" />
              <span className="text-white">Available</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded" />
              <span className="text-white">Reserved</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded" />
              <span className="text-white">Booked</span>
            </div>
          </div>
          <div
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <ArrowBigLeft className="text-white" />
            <span className="text-white">Back</span>
          </div>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-4">
          {seats.map((seat) => {
            const isSelected = selectedSeats.includes(seat.seatNumber);

            let seatColor = "bg-green-500 hover:bg-green-600";

            if (seat.status === "reserved") {
              seatColor = "bg-yellow-500 cursor-not-allowed";
            }

            if (seat.status === "booked") {
              seatColor = "bg-red-500 cursor-not-allowed";
            }

            if (isSelected) {
              seatColor = "bg-white text-black";
            }

            return (
              <button
                key={seat._id}
                onClick={() => handleSeatClick(seat)}
                disabled={expiresAt && !isSelected}
                title={
                  expiresAt && !isSelected
                    ? "Reservation Active for An Event"
                    : ""
                }
                className={`
                  h-12
                  rounded-lg
                  font-semibold
                  transition
                 
                  ${seatColor}
                `}
              >
                {seat.seatNumber}
              </button>
            );
          })}
        </div>
        <div className="mt-10">
          <h2 className="text-white text-xl mb-2">
            Selected Seats{" "}
            {reservationId && (
              <div className="mt-6">
                <p className="text-green-500">Reservation Created</p>
              </div>
            )}
          </h2>

          <p className="text-zinc-400">
            {selectedSeats.length
              ? selectedSeats.join(", ")
              : "No seats selected"}
          </p>
        </div>
        <div className="mt-8">
          <button
            onClick={handleReserveSeats}
            disabled={!selectedSeats.length || loading}
            className="bg-white text-black px-8 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Reserving..." : "Reserve Seats"}
          </button>
          {id === localStorage.getItem("eventId") &&
            reservedSeats.length > 0 && (
              <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <h3 className="text-white text-xl font-semibold mb-2">
                  Reservation Active for Seat {reservedSeats.join(", ")}
                </h3>

                <p className="text-zinc-400 mb-4">
                  Complete your booking before the timer expires.
                </p>

                <div className="text-4xl font-bold text-green-500 mb-6">
                  {timeLeft}
                </div>

                <button
                  onClick={handleConfirmBooking}
                  disabled={timeLeft === "Expired"}
                  className="bg-white text-black px-8 py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  Confirm Booking
                </button>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
