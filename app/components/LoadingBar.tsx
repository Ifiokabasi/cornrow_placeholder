export default function LoadingBar() {
  return (
    <div className="w-full bg-[#1e1e1e] px-6 md:px-[128px] pt-[29px] pb-5">
      <div className="flex flex-col items-start gap-3 max-w-[753px]">
        <div className="h-[13px] w-full max-w-[578px] bg-[#d9d9d9]">
          <div className="h-full w-[54%] bg-[#e8a317]" />
        </div>
        <p className="tracking-[2px] md:tracking-[2.5px] text-sm md:text-[20px]">
          <span className="font-bold text-[#f5f5f5]">NEW SITE LOADING </span>
          <span className="font-normal text-[#e8a317]">
            WE&rsquo;LL BE LIVE SOON
          </span>
        </p>
      </div>
    </div>
  );
}
