"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiRefreshCw, FiMail, FiShield } from "react-icons/fi";

const OTP_SIZE = 6;
const RESEND_TIME = 30;

const Page = () => {
  const [otp, setOtp] = useState<string[]>(Array(OTP_SIZE).fill(""));
  const [timer, setTimer] = useState(RESEND_TIME);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const otpValue = otp.join("");
  const isComplete = otpValue.length === OTP_SIZE;

  // Resend countdown
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // Handle individual digit input
  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const digit = value.slice(-1);

    const updatedOtp = [...otp];
    updatedOtp[index] = digit;

    setOtp(updatedOtp);

    if (digit && index < OTP_SIZE - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace navigation
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < OTP_SIZE - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle pasting a complete OTP
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_SIZE);

    if (!pastedValue) return;

    const updatedOtp = Array(OTP_SIZE).fill("");

    pastedValue.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    const nextIndex = Math.min(pastedValue.length, OTP_SIZE - 1);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerify = async () => {
    if (!isComplete) return;

    setLoading(true);

    try {
      console.log("OTP:", otpValue);

      // Call your OTP verification API here.
    } catch (error) {
      console.error("OTP verification failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;

    try {
      // Call your resend OTP API here.

      setOtp(Array(OTP_SIZE).fill(""));
      setTimer(RESEND_TIME);
      inputRefs.current[0]?.focus();
    } catch (error) {
      console.error("Failed to resend OTP:", error);
    }
  };

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl">

      {/* Decorative glow */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 bg-violet-600/20 blur-[80px]" />

      <div className="relative">

        {/* Header */}
        <button
          type="button"
          className="mb-8 flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          onClick={() => window.history.back()}
        >
          <FiArrowLeft />
          Back
        </button>

        {/* Icon */}
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-2xl text-violet-400">
          <FiShield />
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Verify your email
          </h1>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            We've sent a 6-digit verification code to your email address.
            Enter the code below to continue.
          </p>
        </div>

        {/* OTP Inputs */}
        <div className="mb-7">
          <div className="flex justify-between gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                className={`h-12 min-w-0 flex-1 rounded-xl border bg-black/20 text-center text-lg font-semibold text-white outline-none transition sm:h-14 ${
                  digit
                    ? "border-violet-500/60 bg-violet-500/[0.08]"
                    : "border-white/10"
                } focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10`}
              />
            ))}
          </div>

          <div className="mt-3 flex justify-between text-xs">
            <span className="text-zinc-500">
              Enter all 6 digits
            </span>
            <span className="text-zinc-500">
              {otp.filter(Boolean).length}/{OTP_SIZE}
            </span>
          </div>
        </div>

        {/* Verify Button */}
        <button
          type="button"
          disabled={!isComplete || loading}
          onClick={handleVerify}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? (
            <>
              <FiRefreshCw className="animate-spin" />
              Verifying...
            </>
          ) : (
            "Verify email"
          )}
        </button>

        {/* Resend OTP */}
        <div className="mt-7 flex flex-col items-center gap-3 text-sm">
          <p className="text-zinc-500">
            Didn't receive the code?
          </p>

          <button
            type="button"
            disabled={timer > 0}
            onClick={handleResend}
            className="flex items-center gap-2 font-medium text-violet-400 transition hover:text-violet-300 disabled:cursor-not-allowed disabled:text-zinc-600"
          >
            <FiRefreshCw className={timer === 0 ? "" : "animate-none"} />

            {timer > 0
              ? `Resend code in ${timer}s`
              : "Resend verification code"}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-xs text-zinc-600">
          <FiMail />
          <span>Check your spam folder if you can't find the email.</span>
        </div>

      </div>
    </div>
  );
};

export default Page;
