import { useState } from "react";
import Sidebar from "./Sidebar";
import BookingLanding from "../landing/BookingLanding";
import BookingsDashboard from "../dashboard/BookingsDashboard";
import AvailabilityPage from "../availability/AvailabilityPage";

export default function BookingLayout() {
  const [activePage, setActivePage] = useState("Bookings");
  const [bookingView, setBookingView] = useState("Landing");

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [pendingPage, setPendingPage] = useState(null);

  const requestNavigation = (page, force = false) => {
    if (activePage === "Availability" && hasUnsavedChanges && !force) {
      setPendingPage(page);
      return;
    }

    setPendingPage(null);
    setActivePage(page);
  };

  const handleAvailabilitySaved = () => {
    setHasUnsavedChanges(false);
    setPendingPage(null);
    setBookingView("Dashboard");
    setActivePage("Bookings");
  };

  const renderContent = () => {
    switch (activePage) {
      case "Bookings":
        return bookingView === "Dashboard" ? (
          <BookingsDashboard
            onManage={() => requestNavigation("Availability")}
          />
        ) : (
          <BookingLanding
            onNavigate={(page) => {
              if (page === "Home") {
                setBookingView("Dashboard");
              } else {
                requestNavigation(page);
              }
            }}
          />
        );

      case "Availability":
        return (
          <AvailabilityPage
            onBack={() => requestNavigation("Bookings")}
            onRequestNavigate={requestNavigation}
onSaved={() => {
  setHasUnsavedChanges(false);
  setPendingPage(null);
  setBookingView("Dashboard");
  setActivePage("Bookings");
}}            pendingPage={pendingPage}
            onClearPending={() => setPendingPage(null)}
            onDirtyChange={setHasUnsavedChanges}
          />
        );

      default:
        return (
          <div className="p-10">
            <h1 className="text-2xl font-semibold text-[#18171D]">
              {activePage}
            </h1>
            <p className="mt-2 text-sm text-[#5F5F69]">
              This section will be implemented in the next stage.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Sidebar
        activePage="Bookings"
        onNavigate={(page) => {
          setBookingView("Landing");
          requestNavigation(page);
        }}
      />

      <main className="ml-[266px] min-h-screen overflow-x-hidden">
        {renderContent()}
      </main>
    </div>
  );
}