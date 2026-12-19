import Profile from "../../assets/Profilepic.jpg";
import Verified from "../../assets/Verified.svg";
import HeroImage from "../../assets/Cover_image.png";
import Caret from "../../assets/icons/CaretDown.svg"
export default function CreatorProfile() {
  return (
    <section className="overflow-hidden rounded-t-[13px] rounded-b-lg bg-[#F1F0EC] pb-3 font-[Geist]">
      {/* Hero image */}
      <img
        src={HeroImage}
        alt="Maya Chen cover"
        className="h-[220px] w-full object-cover"
      />
      {/* Profile details */}
      <div className="relative -mt-[30px] flex flex-col items-center px-3">
        {/* Profile picture */}
        <img
          src={Profile}
          alt="Maya Chen"
          className="h-[78px] w-[78px] rounded-full border-2 border-[#592EFF] object-cover"
        />

        <div className="mt-1 flex items-center gap-1">
          <h2 className="text-[12px] font-semibold text-[#353241]">
            Maya Chen
          </h2>

          {/* Verified icon */}
          <img
            src={Verified}
            alt="Verified"
            className="h-[12px] w-[12px] object-contain"
          />
        </div>

        <p className="mt-2 text-center text-[7.69px] leading-[1.3] text-[#5F5F69]">
          Yoga teacher & wellness coach · slow living advocate. Sharing what’s
          helping me build a life that feels good, one mindful step at a time{" "}
          <span className="font-semibold text-[#592EFF]">see more</span>
        </p>

        <div className="mt-3 flex w-full gap-[2px]">
          <button className="h-[27px] flex-1 rounded-md bg-[#592EFF] text-[8px] font-semibold text-white">
            Get in touch
          </button>

         <button className="h-[27px] flex-1 flex items-center justify-center gap-1 rounded-md border border-[#E2E0E6] bg-white text-[8px] font-semibold text-[#353241]">
  Connect
  <img src={Caret} alt="" className="h-3 w-3" />
</button>
        </div>
      </div>
    </section>
  );
}
