import Image from "next/image";
import LoadingBar from "../app/components/LoadingBar";
import Navbar from "../app/components/Navbar";
import NotifyForm from "../app/components/NotifyForm";
import ContactInfo from "../app/components/ContactInfo";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#161616]">
      {/* Background photo */}
      <div className="absolute inset-0">
       
        <Image
          src="/assets/placeholder.jpg"
          alt=""
          fill
          priority
          unoptimized
         className="object-cover object-[70%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/10 via-[#161616]/70 to-[#161616]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <LoadingBar />

        <div className="flex flex-1 flex-col justify-between px-6 md:px-[120px] pb-10 pt-10 gap-16">
          <Navbar />

          <main className="flex flex-col gap-14 max-w-[932px]">
            <div className="flex flex-col gap-4 md:gap-[22px]">
              <h1 className="font-bold leading-[0.95] tracking-[4px] md:tracking-[12px] text-[15vw] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[96px]">
                <span className="block text-[#e8a317]">WE TELL</span>
                <span className="block text-[#f5f5f5]">STORIES.</span>
                <span className="block text-[#e8a317]">WE BUILD</span>
                <span className="block text-[#f5f5f5]">TECHNOLOGY.</span>
              </h1>
              <p className="max-w-[520px] text-[#e5e5e5] text-base md:text-[24px] leading-relaxed tracking-[-0.24px]">
                Cornrow is a media technology company creating cinematic stories,
                digital experiences and technology for the people, ideas and missions
                shaping Africa's future.
              </p>
            </div>

            <NotifyForm />
          </main>

          <footer className="flex flex-col-reverse md:flex-row items-start md:items-end justify-between gap-8">
            <p className="text-[#f5f5f5]/70 font-semibold text-xs md:text-[14px] tracking-[1.5px] md:tracking-[1.75px]">
              COPYRIGHT 2026 CORNROW
            </p>
            <ContactInfo />
          </footer>
        </div>
      </div>
    </div>
  );
}
