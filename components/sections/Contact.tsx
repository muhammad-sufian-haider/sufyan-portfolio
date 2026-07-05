"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { ExternalLink, Mail, MapPin, Send } from "lucide-react";
import Link from "next/link";
import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeUp } from "@/components/motion/FadeUp";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";
import { SITE } from "@/data/site";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-xl bg-card border ${
      hasError ? "border-red-500/60" : "border-border"
    } px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none transition-all focus:border-primary/50 focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_8%,transparent)] focus:bg-card/80`;

  return (
    <SectionWrapper id="contact">
      <FadeUp>
        <SectionHeading title="Get In Touch" subtitle="Let's work together" />
      </FadeUp>

      <div className="grid gap-14 md:grid-cols-2">
        {/* Info panel */}
        <div>
          <p className="text-muted-foreground leading-relaxed">
            I&apos;m open to freelance data analysis projects, ML pipeline builds, and
            full-stack development opportunities. Got a dataset that needs insight or an idea
            that needs shipping?
          </p>

          <div className="mt-8 flex flex-col gap-4">
            {/* Email */}
            <Link
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 hover:shadow-[0_0_20px_color-mix(in_srgb,var(--primary)_5%,transparent)] group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {SITE.email}
                </p>
              </div>
            </Link>

            {/* Location */}
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[rgba(245,158,11,0.1)] text-[#f59e0b]">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-semibold text-foreground">{SITE.location}</p>
              </div>
            </div>

            {/* Social links */}
            {[
              { href: SITE.github, label: "GitHub", handle: "sufyancreatives" },
              { href: SITE.linkedin, label: "LinkedIn", handle: "Muhammad Sufyan" },
            ].map((s) => (
              <Link
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[rgba(139,92,246,0.1)] text-[#8b5cf6]">
                  <ExternalLink size={18} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {s.handle}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-6 font-mono text-xs text-muted-foreground">
            Available for: Freelance · Remote · Part-time
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Name
              </label>
              <input id="name" type="text" placeholder="Your name" className={inputClass(!!errors.name)} {...register("name")} />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-muted-foreground">
                Email
              </label>
              <input id="email" type="email" placeholder="your@email.com" className={inputClass(!!errors.email)} {...register("email")} />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-muted-foreground">
              Subject
            </label>
            <input id="subject" type="text" placeholder="What's this about?" className={inputClass(!!errors.subject)} {...register("subject")} />
            {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>}
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-muted-foreground">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me about your project..."
              className={inputClass(!!errors.message)}
              {...register("message")}
            />
            {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            id="contact-submit"
            disabled={status === "sending"}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-all hover:shadow-[0_0_30px_color-mix(in_srgb,var(--primary)_35%,transparent)] hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={15} />
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400">
              ✅ Message sent! I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              ❌ Something went wrong. Email me directly at{" "}
              <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>
            </p>
          )}
        </form>
      </div>
    </SectionWrapper>
  );
}
