
"use client";

import { useState } from "react";

export default function NotifyForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    // TODO: wire up to your email/notify backend or provider
    setSubmitted(true);
  }

  return (
    <div className="flex flex-col gap-6">
      

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-4 sm:gap-5"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="YOUR EMAIL"
          aria-label="Email address"
          className="h-[72px] w-full sm:w-[376px] rounded-[8px] border-2 border-[#f5f5f5] bg-transparent px-5 md:px-7 text-[#f5f5f5] text-base md:text-[18px] tracking-[2px] placeholder:text-[#777] outline-none transition-all duration-300 focus:border-[#e8a317] focus-visible:ring-1 focus-visible:ring-[#e8a317]"
        />

        <button
          type="submit"
          className="h-[72px] w-full sm:w-auto whitespace-nowrap rounded-[8px] bg-[#e8a317] px-8 md:px-12 font-bold text-[#161616] text-base md:text-[18px] tracking-[2px] transition-all duration-300 hover:bg-[#f5f5f5] hover:scale-[1.01] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8a317]"
        >
          {submitted ? "WELCOME TO CORNROW" : "JOIN CORNROW"}
        </button>
      </form>

      <p className="text-[#777] font-medium text-xs md:text-sm tracking-[2px] md:tracking-[3px]">
        STORIES WORTH TELLING. TECHNOLOGY WORTH BUILDING.
      </p>
    </div>
  );
}