import { TrendingUp } from "lucide-react";

export default function StatsCard({ icon: Icon, title, value, change }) {
  return (
   <div className="flex h-[134px] w-full min-w-[224px] flex-col gap-[20px] rounded-[7px] border border-[#EEEDEF] bg-white px-[10px] pb-[24px] pt-[10px]">
  {/* Inner statistics box */}
  <div className="flex h-[64px] flex-col gap-[5px] rounded-[4px] bg-[#F5F5F5] p-[6px]">
    <div className="flex items-center gap-2 text-[12px] text-[#777681]">
      <Icon size={13} className="text-[#9B83C8]" />
      {title}
    </div>

    <p className="pl-[21px] text-[15px] font-semibold leading-none text-[#18171D]">
      {value}
    </p>
  </div>

  {/* Weekly comparison */}
  <div className="flex items-center gap-1 text-[10px]">
    <TrendingUp size={12} className="text-[#2E9260]" />
    <span className="text-[14px] text-[#2E9260]">{change}</span>
    <span className="text-[#929292] text-[14px]">from last week</span>
  </div>
</div>
  );
}
