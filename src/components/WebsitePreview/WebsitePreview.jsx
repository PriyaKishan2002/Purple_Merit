import BrowserPreview from "./BrowserPreview";
import PreviewActions from "./PreviewActions";
import CustomizationPanel from "./CustomizationPanel";

export default function WebsitePreview() {
  return (
    <main className="mx-auto min-h-[1168px] w-full max-w-[1440px] bg-white px-12 py-10 font-[Inter]">
          <h1 className="text-center text-[30px] font-bold leading-none text-[#353241]">
        Here's your website
      </h1>

      <p className="mt-3 text-center text-[15px] text-[#5F5F69]">
        Preview and customize the look — you can always change this later.
      </p>

  <div className="mt-12 grid grid-cols-[minmax(0,800px)_minmax(0,512px)] justify-center gap-8">
      <div className="min-w-0">
    <BrowserPreview />
    <PreviewActions />
  </div>

  <CustomizationPanel />
</div>
    </main>
  );
}