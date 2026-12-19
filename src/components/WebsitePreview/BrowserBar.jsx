export default function BrowserBar() {
  return (
    <div className="flex h-11 items-center gap-2 bg-[#F1F0EC] px-4">
      <div className="flex gap-[2px]">
        {[1, 2, 3].map((dot) => (
          <span key={dot} className="h-2 w-2 rounded-full bg-[#D1D1D1]" />
        ))}
      </div>

      <div className="rounded-full bg-white px-3 py-[5px] text-xs text-[#6C6C77]">
        creators.app/aanya
      </div>
    </div>
  );
}