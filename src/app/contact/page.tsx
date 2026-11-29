
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  Send,
  Clock,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

const CONTACT_EMAIL = "nexaimer91@gmail.com";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const subject = encodeURIComponent(
      form.subject.trim() || "Nexaimer PDF Tools Enquiry"
    );

    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );

    const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="container-main py-16 text-center sm:py-20">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
            <MessageSquare size={28} />
          </div>

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
            Contact Nexaimer
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let's start a <span className="gradient-text">conversation.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Have a question, suggestion, or feedback about our PDF tools?
            Send us a message. We'd be happy to hear from you.
          </p>
        </div>
      </section>

      <section className="container-main py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-700">
              Get in Touch
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              We'd love to hear from you.
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you have a question about a feature, found an issue,
              or want to suggest an improvement, feel free to contact us.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="font-bold">Email Us</h3>

                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-1 block break-all text-sm text-cyan-700 hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>

                  <p className="mt-1 text-xs text-slate-500">
                    For questions and support
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Clock size={22} />
                </div>

                <div>
                  <h3 className="font-bold">Response Time</h3>

                  <p className="mt-1 text-sm text-slate-600">
                    We aim to respond as soon as reasonably possible.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-slate-50 p-6">
              <h3 className="font-bold">Looking for our tools?</h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Visit our homepage to explore all available PDF utilities.
              </p>

              <Link
                href="/"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-700 hover:text-cyan-900"
              >
                <ArrowLeft size={16} />
                Explore PDF Tools
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-100 sm:p-9">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={34} />
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  Your email app should open
                </h2>

                <p className="mt-3 max-w-sm leading-7 text-slate-600">
                  Review the prepared message in your email application
                  and press Send to complete your enquiry.
                </p>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-4 font-semibold text-cyan-700 hover:underline"
                >
                  Email us directly
                </a>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 font-semibold text-slate-500 hover:text-cyan-700"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold">Send us a message</h2>

                <p className="mt-2 text-sm text-slate-500">
                  Fill in the details below to prepare your enquiry.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Your Name
                      </label>

                      <input
                        id="contact-name"
                        name="name"
                        required
                        maxLength={100}
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Enter your name"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Email Address
                      </label>

                      <input
                        id="contact-email"
                        name="email"
                        required
                        type="email"
                        maxLength={254}
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Subject
                    </label>

                    <input
                      id="contact-subject"
                      name="subject"
                      required
                      maxLength={150}
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                      placeholder="What is this regarding?"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Your Message
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={6}
                      minLength={10}
                      maxLength={5000}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Write your message here..."
                      className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="gradient-bg flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white shadow-lg shadow-cyan-100 transition hover:-translate-y-1"
                  >
                    Prepare Email
                    <Send size={18} />
                  </button>

                  <p className="text-center text-xs leading-5 text-slate-400">
                    This form opens your default email application. It does
                    not directly submit or store your message on our server.
                    You must send the prepared email yourself.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
