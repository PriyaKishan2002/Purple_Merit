
import Exclusive from "../../assets/icons/galleryicon.svg";
import Membership from "../../assets/icons/Membership.svg";
import Unlock from "../../assets/icons/Unlock.svg";

const benefits = [
  { icon: Exclusive, text: "Post exclusive content for your subscribers" },
  { icon: Membership, text: "Sell memberships & one-off unlocks" },
  { icon: Unlock, text: "Build a community around your content" },
];

export default function BenefitsCard() {
  return (
    <section className="h-[172px] w-full rounded-2xl border border-[#E2E0E6] bg-white p-7 shadow-[0px_4px_16px_0px_#0000000F]">
      <div className="flex flex-col gap-6">
        {benefits.map((item) => (
          <div key={item.text} className="flex h-[19px] items-center gap-3">
            <img
              src={item.icon}
              alt=""
              className="h-5 w-5 shrink-0 object-contain"
            />
            <p className="font-[Inter] text-[16px] leading-none text-[#5F5F69]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
