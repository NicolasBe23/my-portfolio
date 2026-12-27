"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Message() {
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { t } = useTranslation();

  const sendEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) throw new Error(t("message.error"));

      toast.success(t("message.success"));
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error(t("message.error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="mx-auto w-full max-w-3xl rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-5 py-8 text-slate-950 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <header className="mb-8 max-w-xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-emerald-800 sm:text-sm">
            {t("contact.eyebrow")}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            {t("message.title")}
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            {t("message.description")}
          </p>
        </header>

        <form onSubmit={sendEmail} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-name" className="text-slate-700">{t("message.name")}</Label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder={t("message.placeholder.name")}
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="h-11 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-email" className="text-slate-700">{t("message.email")}</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder={t("message.placeholder.email")}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-message" className="text-slate-700">{t("message.message")}</Label>
            <Textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder={t("message.placeholder.message")}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="resize-y border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
              required
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={!name.trim() || !email.trim() || !message.trim() || isLoading}
            className="mt-1 min-h-12 w-fit rounded-xl bg-emerald-800 px-6 text-white hover:bg-emerald-900"
          >
            {isLoading ? t("message.sending") : t("message.send")}
            <Send aria-hidden="true" size={16} />
          </Button>
        </form>
      </section>
      <Toaster />
    </>
  );
}
