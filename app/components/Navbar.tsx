import Image from "next/image";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-6 md:px-[120px] pt-8">
      <div className="flex items-center gap-3 md:gap-[19px]">
        <Image
          src="/assets/LOGO2.png"
          alt="Cornrow Africa logo"
          width={55}
          height={55}
          className="size-10 md:size-[55px] shrink-0"
        />
        <p className="font-semibold text-[#f5f5f5] text-base md:text-[20px] tracking-[2px] md:tracking-[2.5px] whitespace-nowrap">
          CORNROW AFRICA
        </p>
      </div>
    </header>
  );
}
