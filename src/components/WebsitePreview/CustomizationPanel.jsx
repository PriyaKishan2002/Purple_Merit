
import BenefitsCard from "./BenefitsCard";

const colors = [
  { name: "Purple", value: "#592EFF" },
  { name: "Charcoal", value: "#000100" },
  { name: "Orange", value: "#FF4D00" },
  { name: "Red", value: "#E9281F" },
];

const fonts = ["Geist", "Figtree", "DM Sans", "Urbanist"];

export default function CustomizationPanel() {
  return (
    <div className="flex w-full flex-col gap-4">
      <section className="h-[574px] w-full rounded-2xl border border-[#E2E0E6] bg-white p-7">
        <h2 className="font-[Inter] text-[20px] font-bold leading-none text-[#353241]">
          Make it yours
        </h2>

        <p className="mt-6 font-[Inter] text-[13px] leading-none text-[#5F5F69]">
          Pick a look for your site. You can change this anytime.
        </p>

        {/* Color */}
        <div className="mt-7">
          <h3 className="font-[Inter] text-[13px] font-medium text-[#5F5F69]">
            Color
          </h3>

          <div className="mt-3 flex gap-4">
            {colors.map((color, index) => (
              <div key={color.name} className="flex w-12 flex-col items-center gap-[6px]">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    index === 0 ? "border-2 border-[#17171C]" : ""
                  }`}
                >
                  <div
                    className={`h-9 w-9 rounded-full`}
                    style={{ backgroundColor: color.value }}
                  />
                </div>
                <span className="whitespace-nowrap font-[Inter] text-[11px] text-[#5F5F69]">
                  {color.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Font */}
        <div className="mt-9">
          <h3 className="font-[Inter] text-[13px] font-medium text-[#5F5F69]">
            Font
          </h3>

          <div className="mt-3 flex flex-col gap-[10px]">
            {fonts.map((font, index) => (
              <div
                key={font}
                className={`flex h-[46px] w-full items-center gap-3 rounded-[10px] border-[1.5px] px-[14px] py-[10px] ${
                  index === 0
                    ? "border-[#17171C] bg-[#F1F0EC]"
                    : "border-[#E2E0E6] bg-white"
                }`}
              >
                <span className="text-[18px] leading-none text-[#353241]">
                  Aa
                </span>
                <span className="font-[Inter] text-[13px] text-[#353241]">
                  Aa {font}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BenefitsCard />
    </div>
  );
}
