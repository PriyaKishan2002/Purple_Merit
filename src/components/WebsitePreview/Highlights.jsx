import Highlightscover from "../../assets/Highlights.png";

const highlights = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"];

export default function Highlights() {
  return (
    <section className="rounded-lg bg-[#F1F0EC] p-[7px]">
      <h3 className="text-[10px] font-semibold text-[#353241]">Highlights</h3>

      <div className="mt-2 flex gap-1 overflow-hidden">
        {highlights.map((item) => (
          <div key={item} className="w-[33px] shrink-0 text-center">
            <img
              src={Highlightscover}
              alt={item}
              className="h-[32.96px] w-[32.96px] rounded-[6.59px] object-cover"
            />
            <p className="mt-1 text-[6px] text-[#5F5F69]">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}