"use client";

import { useState } from "react";

export default function NotifyForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // TODO: wire up to your email/notify backend or provider (e.g. Mailchimp, Resend).
    setSubmitted(true);
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-[#b9b8b8] font-semibold text-lg md:text-[24px] tracking-[2px] md:tracking-[3px]">
        BE THE FIRST TO SEE OUR FILMS
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-4 sm:gap-[47px]"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-label="Email address"
          className="h-[80px] w-full sm:w-[376px] rounded-[10px] border-[3px] border-[#f5f5f5] bg-transparent px-6 md:px-[85px] text-[#e5e5e5] text-lg md:text-[20px] tracking-[2px] md:tracking-[2.5px] placeholder:text-[#e5e5e5] outline-none focus-visible:ring-2 focus-visible:ring-[#e8a317]"
        />
        <button
          type="submit"
          className="h-[80px] w-full sm:w-auto whitespace-nowrap rounded-[10px] bg-[#b9b8b8] px-8 md:px-[85px] font-bold text-[#161616] text-lg md:text-[20px] tracking-[2px] md:tracking-[2.5px] transition-colors hover:bg-[#e8a317] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8a317]"
        >
          {submitted ? "THANK YOU" : "NOTIFY ME"}
        </button>
      </form>

      <p className="text-[#b9b8b8] font-semibold text-base md:text-[20px] tracking-[2px] md:tracking-[2.5px]">
        NO SPAM. JUST STORIES
      </p>
    </div>
  );
}
