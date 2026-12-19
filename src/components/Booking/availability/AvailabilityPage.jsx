
import { useEffect, useState } from "react";
import AvailabilityHeader from "./AvailabilityHeader";
import WeeklyHours from "./WeeklyHours";
import UnavailableDays from "./UnavailableDays";
import BookingRules from "./BookingsRules";
import BookingPagePill from "./BookingPagePill";
import UnsavedChangesModal from "../modals/UnsavedChangesModal";
import SavedToast from "../Toasts/Savedtoast";

const initialDays = [
  {
    day: "Monday",
    enabled: true,
    ranges: ["10:00 AM – 1:00 PM", "3:00 PM – 6:00 PM"],
  },
  {
    day: "Tuesday",
    enabled: true,
    ranges: ["10:00 AM – 1:00 PM", "2:00 PM – 2:00 PM"],
  },
  { day: "Wednesday", enabled: true, ranges: ["10:00 AM – 6:00 PM"] },
  {
    day: "Thursday",
    enabled: true,
    ranges: ["11:00 AM – 1:00 PM", "2:00 PM – 6:00 PM"],
  },
  { day: "Friday", enabled: true, ranges: ["10:00 AM – 4:00 PM"] },
  { day: "Saturday", enabled: true, ranges: ["11:00 AM – 2:00 PM"] },
  { day: "Sunday", enabled: false, ranges: [] },
];

export default function AvailabilityPage({
  onBack,
  onRequestNavigate,
  pendingPage,
  onClearPending,
  onDirtyChange,
  onSaved,
}) {
  const [days, setDays] = useState(initialDays);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [activeTab, setActiveTab] = useState("Availability");
  const [showPricingModal, setShowPricingModal] = useState(false);

  const [rules, setRules] = useState({
    break: "15 min",
    notice: "24 hrs",
    ahead: "30 days",
  });

  const markDirty = () => {
    setHasChanges(true);
    onDirtyChange(true);
  };

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (!hasChanges) return;

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasChanges]);

  const updateDay = (index, updated) => {
    setDays((current) =>
      current.map((day, i) => (i === index ? updated : day)),
    );

    markDirty();
  };

  const copyHours = (ranges, selectedDays) => {
    setDays((prev) =>
      prev.map((day) =>
        selectedDays.includes(day.day)
          ? { ...day, enabled: true, ranges: [...ranges] }
          : day,
      ),
    );

    markDirty();
  };

  const handleSave = async ({ onComplete } = {}) => {
    if (!hasChanges || saving) return false;

    setSaving(true);
    setShowToast(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 700));

      console.log("Availability saved", { days, rules });

      setHasChanges(false);
      onDirtyChange(false);
      setShowToast(true);

      await new Promise((resolve) => setTimeout(resolve, 1800));

      setShowToast(false);
      onClearPending?.();

      if (onComplete) {
        onComplete();
      } else {
        onSaved?.();
      }

      return true;
    } finally {
      setSaving(false);
    }
  };

  const handlePricingClick = () => {
    if (activeTab === "Pricing") return;

    if (hasChanges) {
      setShowPricingModal(true);
      return;
    }

    setActiveTab("Pricing");
  };

  const handleSaveAndSwitchPricing = async () => {
    if (saving) return;

    if (!hasChanges) {
      setShowPricingModal(false);
      setActiveTab("Pricing");
      return;
    }

    await handleSave({
      onComplete: () => {
        setShowPricingModal(false);
        setActiveTab("Pricing");
      },
    });
  };

  const handleSaveAndLeave = async () => {
    if (saving) return;

    if (!hasChanges) {
      const destination = pendingPage;
      onClearPending?.();

      if (destination) {
        onRequestNavigate(destination, true);
      }

      return;
    }

    const destination = pendingPage;
    const saved = await handleSave();

    if (saved && destination) {
      onClearPending?.();
      onRequestNavigate(destination, true);
    }
  };

  const handleLeave = () => {
    if (hasChanges) {
      onRequestNavigate("Bookings");
    } else {
      onBack();
    }
  };

  return (
    <div className="px-10 pb-12 pt-7">
      <AvailabilityHeader
        onBack={handleLeave}
        onSave={handleSave}
        saving={saving}
        hasChanges={hasChanges}
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab === "Pricing") {
            handlePricingClick();
          } else {
            setActiveTab("Availability");
          }
        }}
      />

      {activeTab === "Availability" ? (
        <div className="mt-7 grid grid-cols-[minmax(0,716px)_360px] items-start gap-6">
          <WeeklyHours
            days={days}
            onUpdate={updateDay}
            onCopyHours={copyHours}
          />

          <div className="space-y-4">
            <UnavailableDays />

            <BookingRules
              rules={rules}
              onChange={(value) => {
                setRules(value);
                markDirty();
              }}
            />
          </div>
        </div>
      ) : (
        <div className="mt-7">
          {/* Render your Pricing section component here */}
        </div>
      )}

      <div className="fixed bottom-[12px] right-[16px] z-50">
        <BookingPagePill />
      </div>

      {pendingPage && (
        <UnsavedChangesModal
          mode="navigation"
          onKeepEditing={() => onClearPending()}
          onSaveAndLeave={handleSaveAndLeave}
        />
      )}

      {showPricingModal && (
        <UnsavedChangesModal
          mode="pricing"
          onKeepEditing={() => setShowPricingModal(false)}
          onSaveAndLeave={handleSaveAndSwitchPricing}
        />
      )}

      {showToast && <SavedToast />}
    </div>
  );
}
