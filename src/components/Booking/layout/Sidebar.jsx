
import Home from '../../../assets/sidebar/Home.svg'
import Calendar from '../../../assets/sidebar/Calendar.svg'
import Messages from '../../../assets/sidebar/Messages.svg'
import Analytics from "../../../assets/sidebar/Analytics.svg"
import Brands from '../../../assets/sidebar/Brands.svg'
import Dm from '../../../assets/sidebar/DM.svg'
import Schedulepost from '../../../assets/sidebar/Schdeulepost.svg'
import Learn from "../../../assets/sidebar/Learn.svg"
import Wallet from "../../../assets/sidebar/Wallet.svg"
const sections = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Home", icon: Home },
      { label: "Bookings", icon: Calendar },
      { label: "Messages", icon: Messages },
      { label: "Analytics", icon: Analytics },
    ],
  },
  {
    title: "MAIN",
    items: [
      { label: "Brands & Work", icon: Brands, badge: "3" },
      { label: "DM Automation", icon: Dm },
      { label: "Scheduling Posts", icon: Schedulepost },
    ],
  },
  {
    title: "MORE",
    items: [
      { label: "Wallet & Earnings" ,icon: Wallet},
      { label: "Learn & Earn" ,icon: Learn},
    ],
  },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-[266px] flex-col border-r border-[#F0EEEB] bg-[#F5F6F9] px-5 pb-6 pt-6">

      {/* Logo */}
      <div className="mb-9 flex items-center gap-3 px-1">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#18171D] text-xs font-semibold text-white">
          C
        </div>
        <span className="text-[16px] font-semibold text-[#353241]">
          Creators.app
        </span>
      </div>

      {/* Website */}
      <div className="mb-7">
        <p className="mb-3 text-[11px] font-medium tracking-wide text-[#6C6C77]">
          YOUR WEBSITE
        </p>

        <div className="flex h-14 items-center justify-between rounded-xl border border-[#E2E0E6] bg-white px-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#353241] text-xs font-semibold text-white">
              AK
            </div>
            <span className="text-[13px] font-medium text-[#353241]">
              creators.app/aanya
            </span>
          </div>
          <span className="text-[#8A8A96]">⌄</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 space-y-7 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-1 text-[11px] font-medium tracking-wide text-[#6C6C77]">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const active = activePage === item.label;

                return (
                  <button
                    key={item.label}
                    onClick={() => onNavigate(item.label)}
                    className={`flex h-[42px] w-full items-center justify-between rounded-xl px-3 text-left transition-colors ${
                      active
                        ? "border border-[#E2E0E6] bg-white font-semibold text-[#18171D]"
                        : "border border-transparent font-medium text-[#5F5F69] hover:bg-white/70"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {item.icon && (
                        <img
                          src={item.icon}
                          alt=""
                          className="h-5 w-5 shrink-0 object-contain"
                        />
                      )}

                      <span className="text-[13px]">
                        {item.label}
                      </span>
                    </span>

                    {item.badge && (
                      <span className="flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#D94848] px-1 text-[10px] font-semibold text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Account */}
      <div className="mt-5 flex h-[63px] items-center justify-between rounded-xl border border-[#E2E0E6] bg-white px-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#353241] text-xs font-semibold text-white">
            KD
          </div>

          <div>
            <p className="text-[13px] font-semibold text-[#353241]">
              Karina Dang
            </p>
            <p className="text-[10px] text-[#8A8A96]">
              karinadang.design@gmail.com
            </p>
          </div>
        </div>

        <span className="text-[#8A8A96]">⌄</span>
      </div>
    </aside>
  );
}
