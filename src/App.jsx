import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "./screens/LandingPage";
import WebsitePreview from "./components/WebsitePreview/WebsitePreview";
import BookingPage from "./screens/BookingPage";
import UpcomingCallNotification from "./components/Booking/shared/UpcomingCallNotification";

function AppContent() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/preview" element={<WebsitePreview />} />
        <Route path="/booking" element={<BookingPage />} />
      </Routes>

      {location.pathname === "/booking" && (
        <UpcomingCallNotification
          startAfterMs={15000}
          onOpenLobby={() => {
            console.log("Opening Kabir's call lobby");
          }}
        />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;