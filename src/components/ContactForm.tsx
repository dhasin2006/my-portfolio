/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Mail, Phone, Hash, Send, Terminal, ShieldCheck, RefreshCw, Layers, CheckCircle } from "lucide-react";
import { ContactMessage } from "../types";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean | null>(null);
  const [transmissionReceipt, setTransmissionReceipt] = useState<any | null>(null);

  // Messages log viewer state
  const [messagesLog, setMessagesLog] = useState<ContactMessage[]>([]);
  const [showLogFeed, setShowLogFeed] = useState(false);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);

  // Fetch messages from database
  const fetchMessagesLog = async () => {
    setIsLoadingLogs(true);
    try {
      const response = await fetch("/api/contacts");
      const data = await response.json();
      if (data.success) {
        setMessagesLog(data.messages);
      }
    } catch (err) {
      console.warn("Log query disruption, falling back to local simulation logs", err);
    } finally {
      setIsLoadingLogs(false);
    }
  };

  useEffect(() => {
    if (showLogFeed) {
      fetchMessagesLog();
    }
  }, [showLogFeed]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmissionSuccess(null);

    try {
      // Post transaction log to server
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setTransmissionReceipt({
          hash: "TXN-" + Math.random().toString(36).substring(2, 10).toUpperCase() + "-" + Date.now().toString().substring(7),
          statusCode: "SECURE_CONFLUENCE_RECORDED",
          recordedAt: new Date(data.data.timestamp).toLocaleTimeString(),
          subject: data.data.subject
        });
        setSubmissionSuccess(true);
        // Clear inputs
        setFormData({ name: "", email: "", subject: "", message: "" });
        // Refresh log if showLogFeed is on
        if (showLogFeed) fetchMessagesLog();
      } else {
        throw new Error(data.error || "Data link failed");
      }
    } catch (err: any) {
      console.error(err);
      setSubmissionSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-[120px] px-6 max-w-[1280px] mx-auto relative z-10" id="contact">
      <div className="glass-panel p-8 md:p-12 rounded-[2rem] border-2 border-primary/10 relative overflow-hidden" id="contact-outer-card">
        {/* Glow ambient background dot */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 blur-[90px] rounded-full pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left panel info */}
          <div className="space-y-8 flex flex-col justify-between" id="contact-info-panel">
            <div className="space-y-5">
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
                Establish <span className="text-primary-fixed neon-glow-text">Inquiry</span>.
              </h2>
              <p className="text-on-surface-variant font-sans text-sm md:text-md leading-relaxed">
                Connect with Dhasin. Feel free to deploy project parameters, internship inquiries, or message transmissions below.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-5">
              <a
                href="mailto:dhasin2006@gmail.com?subject=Portfolio%20Inquiry"
                className="flex items-center gap-5 group py-2"
                id="link-mail-direct"
              >
                <div className="w-12 h-12 rounded-xl glass-panel flex items-center justify-center group-hover:bg-primary/20 hover:border-primary/50 transition-colors">
                  <Mail className="w-4 h-4 text-surface-tint" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-on-surface-variant">SECURE MAIL</div>
                  <div className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">dhasin2006@gmail.com</div>
                </div>
              </a>

              <a
                href="https://dhasin2006.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-5 group py-2"
                id="link-vercel-direct"
              >
                <div className="w-12 h-12 rounded-xl glass-panel flex items-center justify-center group-hover:bg-secondary/20 hover:border-secondary/50 transition-colors">
                  <Terminal className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-wider text-on-surface-variant">WEBSITE LINK</div>
                  <div className="text-sm font-bold text-on-surface group-hover:text-secondary transition-colors">dhasin2006.vercel.app</div>
                </div>
              </a>
            </div>

            {/* Decorative security banner */}
            <div className="p-4 rounded-xl bg-surface-container/40 border border-outline/10 text-on-surface-variant text-[11px] font-mono leading-relaxed space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NODE COMMUNICATIONS SECURED</span>
              </div>
              <p className="text-[10px] text-on-surface-variant/80">
                Transmissions are dispatched securely, recorded in the active Server Memory block, and searchable instantly via decrypters.
              </p>
            </div>
          </div>

          {/* Right form panel */}
          <div id="contact-form-panel">
            {submissionSuccess ? (
              <div className="glass-panel p-8 rounded-2xl border-emerald-400/30 bg-emerald-950/10 space-y-6 text-center" id="receipt-stage">
                <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-black text-xl text-emerald-400">TRANSMISSION ACCEPTED</h3>
                  <p className="text-xs text-on-surface-variant font-sans">
                    Your message was recorded successfully in our memory nodes! Dhasin's terminal has registered the inquiry.
                  </p>
                </div>

                <div className="bg-black/40 rounded-xl p-4 border border-outline/15 text-[10px] font-mono text-left space-y-1 text-primary-fixed">
                  <div className="flex justify-between border-b border-outline/5 pb-1 mb-1.5 text-on-surface-variant">
                    <span>RECEIPT VALUE</span>
                    <span className="text-emerald-400">SUCCESS</span>
                  </div>
                  <div>HASH: <span className="text-on-surface font-semibold">{transmissionReceipt?.hash}</span></div>
                  <div>THREAD CODE: <span className="text-on-surface font-semibold">{transmissionReceipt?.statusCode}</span></div>
                  <div>RECORDED: <span className="text-on-surface font-semibold">{transmissionReceipt?.recordedAt}</span></div>
                  <div>SUBJECT: <span className="text-on-surface font-semibold">{transmissionReceipt?.subject}</span></div>
                </div>

                <button
                  onClick={() => setSubmissionSuccess(null)}
                  className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/30 hover:border-emerald-400/60 text-emerald-400 text-xs uppercase tracking-widest font-bold px-6 py-2.5 rounded-xl cursor-pointer transition-all"
                  id="btn-receipt-reload"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5" id="form-dispatch">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-wider">Your Name *</label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full bg-surface-container border border-outline/15 hover:border-primary/20 focus:border-surface-tint rounded-xl px-5 py-3 text-sm text-on-surface focus:outline-none transition-colors placeholder-on-surface-variant/40"
                      id="input-form-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-wider">Your Mail Address *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@domain.com"
                      className="w-full bg-surface-container border border-outline/15 hover:border-primary/20 focus:border-surface-tint rounded-xl px-5 py-3 text-sm text-on-surface focus:outline-none transition-colors placeholder-on-surface-variant/40"
                      id="input-form-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-wider">transmission Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="E.g. System Collaboration Inquiry"
                    className="w-full bg-surface-container border border-outline/15 hover:border-primary/20 focus:border-surface-tint rounded-xl px-5 py-3 text-sm text-on-surface focus:outline-none transition-colors placeholder-on-surface-variant/40"
                    id="input-form-subject"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-wider">Message *</label>
                  <textarea
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Enter project notes or transmission inquiries here..."
                    className="w-full bg-surface-container border border-outline/15 hover:border-primary/20 focus:border-surface-tint rounded-xl px-5 py-3 text-sm text-on-surface focus:outline-none transition-colors placeholder-on-surface-variant/40 resize-none"
                    id="input-form-message"
                  />
                </div>

                {submissionSuccess === false && (
                  <div className="text-xs font-mono text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3 rounded-lg" id="err-dialog">
                    🚨 Link Failure: Telemetrical dispatch error. Check node connection.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-primary to-surface-tint hover:shadow-[0_0_20px_rgba(0,218,248,0.4)] text-on-primary-fixed uppercase py-4 rounded-xl font-bold text-sm tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98 disabled:opacity-45"
                  id="btn-form-send"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Establishing Transmission Link...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Send Transmission Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* INTERACTIVE SERVER FEED MESSAGE VIEWER              */}
        {/* ---------------------------------------------------- */}
        <div className="mt-12 pt-8 border-t border-outline/10 space-y-4" id="contacts-log-viewer">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="font-display font-bold text-sm uppercase text-on-surface tracking-wider">Server Database Feed Tracker</h4>
              <p className="text-[11px] text-on-surface-variant font-sans">
                Review message packets currently stored in express server-side memory.
              </p>
            </div>

            <button
              onClick={() => setShowLogFeed(!showLogFeed)}
              className="bg-surface-container border border-outline/15 text-primary hover:text-primary-fixed hover:border-primary/30 text-xs px-4 py-2 rounded-xl transition-all font-mono font-medium flex items-center gap-1.5 cursor-pointer"
              id="btn-log-feed-toggle"
            >
              <Terminal className="w-3.5 h-3.5" />
              {showLogFeed ? "Deactivate Feed" : "Acquire Live Decrypted Logs"}
            </button>
          </div>

          {showLogFeed && (
            <div className="bg-neutral-950 p-6 rounded-2xl border border-outline/15 font-mono space-y-3 shadow-inner" id="log-feed-block">
              <div className="flex justify-between items-center text-[10px] text-on-surface-variant border-b border-outline/10 pb-2 mb-2">
                <span>Active Connection: OK</span>
                <button
                  onClick={fetchMessagesLog}
                  className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
                  id="btn-refresh-logs"
                >
                  <RefreshCw className={`w-3 h-3 ${isLoadingLogs ? "animate-spin" : ""}`} />
                  Refresh DB Link
                </button>
              </div>

              {isLoadingLogs ? (
                <div className="text-center py-6 text-xs text-on-surface-variant">
                  Accessing express memory telemetry...
                </div>
              ) : messagesLog.length === 0 ? (
                <div className="text-center py-6 text-xs text-on-surface-variant/45 italic">
                  Messages folder is currently unpopulated on the server. Submit a form to record.
                </div>
              ) : (
                <div className="space-y-4 max-h-[220px] overflow-y-auto scrollbar-thin">
                  {messagesLog.map((log) => (
                    <div
                      key={log.id}
                      className="text-[11px] p-3 rounded-xl bg-[#111318] border border-outline/10 space-y-1 hover:border-primary/20 transition-colors"
                    >
                      <div className="flex justify-between text-[10px] text-primary">
                        <span>{log.id} / Subject: {log.subject}</span>
                        <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <div className="text-on-surface font-semibold text-xs mt-1">Sender: {log.name} &lt;{log.email}&gt;</div>
                      <p className="text-on-surface-variant/90 leading-relaxed italic bg-black/30 p-2.5 rounded-lg border border-outline/5 mt-1.5 whitespace-pre-wrap font-sans text-xs">
                        "{log.message}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
