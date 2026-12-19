
import heroImg from '../../assets/Hero_placeholder.png'

export default function HeroSection({ onOpenAuth }) {
  return (
    <section className="w-full bg-[#FAFAFA] px-6 pt-24 pb-24 flex flex-col items-center gap-5">

      <p className="text-[12px] font-normal tracking-[0.1em] leading-none text-[#8C8C8C]">
        PLACEHOLDER EYEBROW TEXT
      </p>

      <h1 className="max-w-[760px] text-center text-[48px] font-bold leading-[1] text-[#333333]">
        Lo-Fi Dummy Headline Goes
        <br />
        Here
      </h1>

      <p className="max-w-[560px] text-center text-[18px] font-normal leading-[1.2] text-[#737373]">
        Placeholder supporting copy for the dummy landing page.
        This text stands in for real messaging until content is finalized.
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenAuth}
          className="h-[43px] px-6 flex items-center justify-center bg-[#1E1E1E] text-white text-[14px] rounded"
        >
          Get Started
        </button>

        <a
          href="#learn-more"
          className="h-[43px] px-6 flex items-center justify-center bg-white text-[#333333] text-[14px] rounded"
        >
          Learn More
        </a>
      </div>

      <div className="w-full max-w-[1000px] h-[460px] bg-[#E5E5E5] rounded overflow-hidden">
        <img
          src={heroImg}
          alt="PurpleMerit"
          className="w-full h-full object-cover"
        />
      </div>

    </section>
  )
}
