import FeedPost from "./FeedPost";

export default function FeedSection() {
  return (
    <section className="min-w-0 pt-3">
      <div className="flex items-center gap-1.5">
        {["All", "Members Only", "Public"].map((item, index) => (
          <button
            key={item}
            className={`whitespace-nowrap rounded-full px-2 py-[6px] text-[8px] ${
              index === 0
                ? "bg-[#353241] font-semibold text-white"
                : "border border-[#E2E0E6] bg-white text-[#5F5F69]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <h3 className="mb-3 mt-4 text-[10px] font-semibold text-[#353241]">
        Recent
      </h3>

      <div className="flex flex-col gap-5">
        <FeedPost
          time="1hr ago"
          pinned
          title="Sunday market haul + what’s in my studio bag this week"
          layout="collage"
        />

        <FeedPost
          time="2h ago"
          description="Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the..."
        />

        <FeedPost
          time="3h ago"
          title="Studio shoot"
          layout="side"
        />

        <FeedPost
          time="18h ago"
          title="A little reminder to slow down"
          layout="single"
        />
      </div>
    </section>
  );
}