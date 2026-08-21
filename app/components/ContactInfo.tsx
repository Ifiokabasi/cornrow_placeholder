import { Mail, MessageCircle } from "lucide-react";

export default function ContactInfo() {
  return (
    <div className="flex flex-col items-start md:items-end gap-4">
      <a
        href="mailto:hello@cornrow.africa"
        className="flex items-center gap-3 md:gap-[21px] text-[#f5f5f5] text-base md:text-[20px] tracking-[2px] md:tracking-[2.5px] hover:text-[#e8a317] transition-colors"
      >
        <Mail className="size-6 md:size-[29px]" strokeWidth={1.5} />
        <span className="hidden md:block h-[47px] w-px bg-[#f5f5f5]/40" />
        hello@cornrow.africa
      </a>
      <a
        href="https://wa.me/2348129286231"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 md:gap-[21px] text-[#f5f5f5] text-base md:text-[20px] tracking-[2px] md:tracking-[2.5px] hover:text-[#e8a317] transition-colors"
      >
        <MessageCircle className="size-6 md:size-[29px]" strokeWidth={1.5} />
        <span className="hidden md:block h-[47px] w-px bg-[#f5f5f5]/40" />
        (+234) 8129286231
      </a>
    </div>
  );
}
