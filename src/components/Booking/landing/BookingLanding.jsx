import trendarrow from "../../../assets/common/ArrowUpRight.svg";
import handshake from "../../../assets/common/Handshake.svg";
import calendar from "../../../assets/common/Vector.svg";
export default function BookingLanding({ onNavigate }) {
  return (
    <div className="px-10 pb-12 pt-8">
      <h1 className="text-[24px] font-semibold text-[#18171D]">Bookings</h1>

      <p className="mt-2 text-[14px] text-[#5F5F69]">
        Get booked for 1:1 calls by fans and brands.
      </p>

      {/* Hero */}
      <section className="relative mt-7 flex min-h-[404px] items-center overflow-hidden rounded-[24px] bg-[#18171D] px-14 py-12">
        <div className="relative z-10 max-w-[570px]">
          <p className="text-[12px] font-semibold tracking-[2px] text-[#AAA8B4]">
            BOOKINGS · 1:1 CALLS
          </p>

          <h2 className="mt-5 whitespace-pre-line text-[38px] font-semibold leading-[46px] text-white">
            {"Get paid for your time,\nand let brands come to you"}
          </h2>

          <p className="mt-4 max-w-[510px] text-[16px] leading-[25px] text-[#C8C7D0]">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>

          <button
            onClick={() => onNavigate("Availability")}
            className="mt-7 flex h-12 items-center gap-3 rounded-[10px] bg-white px-6 text-[14px] font-semibold text-[#18171D]"
          >
            Set up bookings
            <img src={trendarrow} alt="" className="h-4 w-4" />
          </button>

          <p className="mt-4 text-[13px] text-[#9695A0]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        {/* Decorative booking card */}
        <div className="absolute right-12 top-24 z-10 hidden w-[260px] rotate-[3deg] rounded-[14px] bg-white p-4 shadow-[0px_8px_24px_#00000040] lg:block">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] font-semibold text-[#353241]">
                P
              </div>

              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#18171D]">
                  Priya Sharma
                </p>
                <p className="whitespace-nowrap text-[11px] text-[#5F5F69]">
                  Video · 30 min · Thu 4:00 PM
                </p>
              </div>
            </div>

            <p className="shrink-0 text-[15px] font-semibold text-[#18171D]">
              ₹1,500
            </p>
          </div>

          <div className="mt-4 flex gap-2">
            <button className="flex-1 rounded-lg border border-[#E2E0E6] py-2 text-[11px] font-semibold text-[#18171D]">
              Decline
            </button>
            <button className="flex-1 rounded-lg bg-[#18171D] py-2 text-[11px] font-semibold text-white">
              Accept
            </button>
          </div>
        </div>
        {/* Decorative concentric circles */}
        <div className="pointer-events-none absolute -right-[30px] top-[-8px] z-0 hidden lg:block">
          <div className="relative h-[420px] w-[420px] rounded-full border border-white/10">
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

            <div className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
          </div>
        </div>
        {/* Nike notification tag */}
        <div className="absolute right-[80px] top-[250px] z-20 hidden h-[26px] w-[162px] items-center gap-[6px] rounded-full bg-white px-[10px] py-[6px] lg:flex">
          <img
            src={handshake}
            alt=""
            className="h-[14px] w-[14px] shrink-0 object-contain"
          />

          <span className="whitespace-nowrap text-[10px] font-semibold text-[#18171D]">
            Nike wants a collab call
          </span>
        </div>
      </section>

      {/* Getting started */}
      <section className="mt-6 overflow-hidden rounded-[20px] border border-[#E2E0E6]">
        <div className="flex h-[53px] items-center justify-between border-b border-[#E2E0E6] px-6">
          <p className="text-[12px] font-semibold tracking-[1.5px] text-[#5F5F69]">
            GET STARTED · 2 STEPS + 2 OPTIONAL
          </p>

          <p className="text-[12px] text-[#8A8A96]">0 of 2 done</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="border-b border-[#E2E0E6] p-6 md:border-b-0 md:border-r">
            <div className="flex gap-3">
              <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] text-[13px] font-semibold text-[#353241]">
                1
              </div>

              <div>
                <h3 className="text-[17px] font-semibold text-[#18171D]">
                  Set your hours & prices
                </h3>

                <p className="mt-2 text-[13px] leading-5 text-[#5F5F69]">
                  Pick when people can book you and what each call costs — all
                  on one page.
                </p>

                <button
                  onClick={() => onNavigate("Availability")}
                  className="mt-4 flex items-center gap-2 rounded-lg bg-[#18171D] px-4 py-2 text-[12px] font-semibold text-white"
                >
                   <img
            src={calendar}
            alt=""
            className="h-[14px] w-[14px] shrink-0 object-contain"
          />
                  Set hours & prices
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex gap-3">
              <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#F5F6F9] text-[13px] font-semibold text-[#353241]">
                2
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[17px] font-semibold text-[#18171D]">
                    Let AI take brand calls
                  </h3>

                  <span className="rounded-full bg-[#F5F6F9] px-2 py-1 text-[10px] text-[#5F5F69]">
                    Optional
                  </span>
                </div>

                <p className="mt-2 text-[13px] leading-5 text-[#5F5F69]">
                  Your AI agent talks in your voice, finds out budget and
                  timeline, and sends you a summary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
