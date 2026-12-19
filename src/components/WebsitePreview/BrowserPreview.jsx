import BrowserBar from "./BrowserBar";
import StickyHeader from "./StickyHeader";
import CreatorProfile from "./CreatorProfile";
import Highlights from "./Highlights";
import FeedSection from "./FeedSection";
import AnnouncementBanner from "./AnnouncementBanner";
import SubscriptionSection from "./SubscriptionSection";

export default function BrowserPreview() {
  return (
    <div className="relative h-[763px] w-full max-w-[800px] overflow-hidden rounded-2xl border border-[#E2E0E6] bg-white shadow-sm">
      <BrowserBar />

      <div className="h-[719px] overflow-hidden">
        <StickyHeader />

        <div className="mx-auto grid w-[702px] grid-cols-[211px_302px_165px] gap-3 pt-4">
          <div className="flex flex-col gap-4">
            <CreatorProfile />
            <Highlights />
          </div>

          <FeedSection />

          <div className="flex flex-col gap-4">
            <AnnouncementBanner />
            <SubscriptionSection />
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-1 h-[51px] w-[7px] rounded-full bg-[#8A8A94]" />
    </div>
  );
}