import { Video, Phone, CalendarDays, ClipboardList } from "lucide-react";
import DashboardHeader from "./DashboardHeader";
import StatsCard from "./StatsCard";
import BookingRequestCard from "./BookinRequestCard";
import UpcomingCallRow from "./UpcomingCallRow";
import NextCallCard from "./NextCallCard";
import AIAgentCard from "./AIAgentCard";
import FanDetailsPanel from "./FanDetailsPanel";
import { ChevronRight } from "lucide-react";
import DeclineBookingModal from "../modals/DeclineBookingModal";
import SavedToast from "../Toasts/Savedtoast";
import { useState, useEffect } from "react";
const stats = [
  { title: "Total live streams", value: "1,000", change: "+12", icon: Video },
  { title: "Total video calls", value: "1,000", change: "+12", icon: Video },
  { title: "Total audio calls", value: "1,000", change: "+12", icon: Phone },
  {
    title: "Total bookings",
    value: "1,000",
    change: "+12",
    icon: CalendarDays,
  },
];

const requests = [
  {
    name: "Priya Sharma",
    username: "priya.wellness",
    type: "Video",
    duration: "30 min",
    description: "First-time booking",
    price: "₹1,500",
    respondIn: "2 hrs",
    date: "Thu, Oct 8 · 4:00 – 4:30 PM",
  },
  {
    name: "Rohan Mehta",
    username: "rohan.fits",
    type: "Video",
    duration: "15 min",
    description: "Booked 2 calls before",
    price: "₹800",
    respondIn: "4 hrs",
    date: "Fri, Oct 9 · 11:00 – 11:15 AM",
  },
];

const calls = [
  {
    name: "Kabir Singh",
    day: "Today",
    date: "5",
    time: "4:00 – 4:30 PM",
    type: "Video",
    duration: "30 min",
    price: "₹1,500",
    today: true,
    status: "Starts in 8 min",
  },
  {
    name: "Ananya Rao",
    day: "Wed",
    date: "7",
    time: "6:00 – 6:15 PM",
    type: "Voice",
    duration: "15 min",
    price: "₹800",
  },
  {
    name: "Meera Iyer",
    day: "Fri",
    date: "10",
    time: "12:00 – 12:30 PM",
    type: "Video",
    duration: "30 min",
    price: "₹1,500",
  },
];
const nextCall = {
  name: "Kabir Singh",
  time: "4:00 – 4:30 PM",
  type: "Video",
  duration: "30 min",
  countdown: "In 8 min",
  live: false,
};

const liveCall = {
  ...nextCall,
  live: true,
};
export default function BookingsDashboard({ onManage, onJoin }) {
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [showDeclineToast, setShowDeclineToast] = useState(false);
  const [declinedBooking, setDeclinedBooking] = useState(null);

  const handleUndoDecline = () => {
    if (!declinedBooking) return;

    setSelectedBooking(declinedBooking);
    setShowDeclineToast(false);
    setShowDeclineModal(false);
    setDeclinedBooking(null);
  };
  useEffect(() => {
    if (!showDeclineToast) return;

    const timer = setTimeout(() => {
      setShowDeclineToast(false);
      setDeclinedBooking(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showDeclineToast]);
  return (
    <div className="min-w-0 bg-white px-6 py-5">
      <DashboardHeader onManage={onManage} />

      <div className="mt-5 grid grid-cols-4 gap-[8px]">
        {stats.map((item) => (
          <StatsCard key={item.title} {...item} />
        ))}
      </div>

      <div className="mt-8 grid w-full grid-cols-[minmax(0,736px)_minmax(0,340px)] items-start gap-6">
        <div className="flex h-[739px] min-w-0 flex-col gap-6">
          <div className="flex h-[17px] w-full items-center justify-end">
            <button className="left-0 flex h-[17px] w-[76px] shrink-0 items-center gap-[4px] text-[13px] font-medium text-[#353241]">
              <span>Past Calls</span>
              <ChevronRight size={13} />
            </button>
          </div>

          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[11px]  inline-flex items-center gap-2 font-semibold text-[#5F5F69] font-[Geist]">
              NEEDS YOUR RESPONSE
              <span className="flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-[#F5F6F9] px-[7px] py-[2px] text-[10px] font-medium text-[#5F5F69]">
                2
              </span>
            </h2>
            <span className="text-[9px] text-[#9997A0]">
              Unanswered requests expire after 48hr, or 2hr before the call
            </span>
          </div>

          <div className="space-y-3">
            {requests.map((booking) => (
              <BookingRequestCard
                key={booking.name}
                booking={booking}
                onViewDetails={() => setSelectedBooking(booking)}
                onAccept={() => console.log("Accepted", booking.name)}
                onDecline={() => {
                  setSelectedBooking(booking);
                }}
              />
            ))}
          </div>

          <h2 className="mb-3 mt-6 text-[11px] inline-flex items-center gap-2 font-semibold text-[#5F5F69] font-[Geist]">
            UPCOMING
            <span className="flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-[#F5F6F9] px-[7px] py-[2px] text-[10px] font-medium text-[#5F5F69]">
              3
            </span>
          </h2>
          <div className="flex h-[262px] w-full flex-col overflow-hidden rounded-[14px] border border-[#E2E0E6]">
            {" "}
            {calls.map((call) => (
              <UpcomingCallRow
                key={call.name}
                call={call}
                onAction={() => call.today && onJoin?.(call)}
              />
            ))}
          </div>
        </div>

        <div className="flex min-w-0 w-full flex-col gap-4">
          {/* <NextCallCard call={nextCall} onJoin={onJoin} /> */}
          {/* For the live-call mockup: */}
          <NextCallCard call={liveCall} onJoin={onJoin} />
          <AIAgentCard onViewAll={() => console.log("View AI activity")} />
        </div>
      </div>
      {selectedBooking && !showDeclineModal && (
        <FanDetailsPanel
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onAccept={() => {
            console.log("Accepted", selectedBooking);
            setSelectedBooking(null);
          }}
          onDecline={() => setShowDeclineModal(true)}
        />
      )}

      {showDeclineModal && selectedBooking && (
        <DeclineBookingModal
          booking={selectedBooking}
          onCancel={() => setShowDeclineModal(false)}
          onConfirm={(data) => {
            console.log("Decline booking:", selectedBooking, data);

            setDeclinedBooking(selectedBooking);
            setShowDeclineModal(false);
            setSelectedBooking(null);
            setShowDeclineToast(true);
          }}
        />
      )}

      {showDeclineToast && declinedBooking && (
        <SavedToast
          message={`Request declined · ${declinedBooking.name} is refunded ${declinedBooking.price}`}
          actionLabel="Undo"
          onAction={handleUndoDecline}
        />
      )}
      {showDeclineModal && selectedBooking && (
        <DeclineBookingModal
          booking={selectedBooking}
          onCancel={() => setShowDeclineModal(false)}
          onConfirm={(data) => {
            console.log("Decline booking:", selectedBooking, data);
            setShowDeclineModal(false);
            setShowDeclineToast(true);
            setDeclinedBooking(selectedBooking);
            setSelectedBooking(null);
          }}
        />
      )}
      {showDeclineToast && declinedBooking && (
        <SavedToast
          message={`Request declined · ${declinedBooking.name} is refunded ${declinedBooking.price}`}
          actionLabel="Undo"
          onAction={handleUndoDecline}
        />
      )}
    </div>
  );
}
