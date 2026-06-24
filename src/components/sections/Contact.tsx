"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

interface FormState {
  name: string;
  phone: string;
  email: string;
  fruits: "dragonfruit" | "pomegranate" | "both";
  quantity: number;
  destination: string;
  callback: boolean;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    fruits: "both",
    quantity: 10,
    destination: "Tokyo",
    callback: false,
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const activeErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) activeErrors.name = "Customer identification required.";
    if (!form.phone.trim()) activeErrors.phone = "Phone number required.";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      activeErrors.email = "Communication route required.";
    } else if (!emailRegex.test(form.email)) {
      activeErrors.email = "Invalid corporate domain format.";
    }
    
    if (form.quantity < 1) {
      activeErrors.quantity = "Minimum allocation quantity is 1 crate.";
    }

    if (!form.message.trim()) {
      activeErrors.message = "Please include inquiry details.";
    }

    setErrors(activeErrors);
    return Object.keys(activeErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setErrors({
          message: data.error || "Inquiry transmission failed. Please try again.",
        } as any);
      }
    } catch (error) {
      console.error("Submission error:", error);
      setErrors({
        message: "Failed to connect to transmission hub. Please check your network.",
      } as any);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    let parsedValue: any = value;
    if (type === "checkbox") {
      parsedValue = (e.target as HTMLInputElement).checked;
    } else if (name === "quantity") {
      parsedValue = parseInt(value, 10) || 0;
    }

    setForm((prev) => ({ ...prev, [name]: parsedValue }));
    // Clear error on type
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div
      id="contact"
      className="relative w-full min-h-screen py-24 px-6 md:px-16 bg-[#0F0816] text-white z-10 overflow-hidden flex items-center justify-center"
    >
      {/* Decorative background blurs */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#ff3d81]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#b88b2a]/5 blur-3xl pointer-events-none" />

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left column: Contact Info */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold mb-3">
            Acquisitions
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight text-white uppercase leading-none">
            SECURE AN<br />ALLOCATION
          </h2>
          <p className="mt-6 text-xs text-white/60 leading-relaxed tracking-wider max-w-sm font-light">
            Due to our strict AAA-grade sizing and small harvest batches, crop allocations are limited. Get in touch with our international trade team to discuss private supply accounts.
          </p>
          
          <div className="mt-10 flex flex-col gap-3 text-[10px] font-mono tracking-widest text-white/50">
            <div>
              <span className="text-white/35 block text-[8px] uppercase">Corporate Desk</span>
              <span className="text-white font-semibold block mt-0.5">desk@dragonandruby.com</span>
            </div>
            <div>
              <span className="text-white/35 block text-[8px] uppercase">Orchard gate</span>
              <span className="text-white font-semibold block mt-0.5">Route de la Cultivation, Volcanic Ridge</span>
            </div>
          </div>
        </div>

        {/* Right column: Form container */}
        <div className="lg:col-span-7 w-full relative min-h-[500px] flex items-center justify-center p-6 md:p-8 glass border border-[#ff3d81]/25 shadow-[0_15px_35px_rgba(255,61,129,0.08)]">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex flex-col gap-4 text-left"
              >
                {/* Row 1: Name and Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="name" className="text-[9px] uppercase font-mono tracking-widest text-white/60 font-bold ml-1">
                      Customer Name / Corporation
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleInputChange}
                      className={`input-clean px-4 py-2.5 rounded-lg text-xs text-white outline-none transition-all duration-300 w-full ${
                        errors.name ? "border-red-500/50 focus:border-red-500" : ""
                      }`}
                      placeholder="e.g., John Sterling / Harrods Ltd"
                    />
                    {errors.name && <span className="text-[9px] text-red-500 font-mono tracking-widest ml-1">{errors.name}</span>}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="phone" className="text-[9px] uppercase font-mono tracking-widest text-white/60 font-bold ml-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleInputChange}
                      className={`input-clean px-4 py-2.5 rounded-lg text-xs text-white outline-none transition-all duration-300 w-full ${
                        errors.phone ? "border-red-500/50 focus:border-red-500" : ""
                      }`}
                      placeholder="e.g., +44 20 7730 1234"
                    />
                    {errors.phone && <span className="text-[9px] text-red-500 font-mono tracking-widest ml-1">{errors.phone}</span>}
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-[9px] uppercase font-mono tracking-widest text-white/60 font-bold ml-1">
                    Mail ID (Corporate Email)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    className={`input-clean px-4 py-2.5 rounded-lg text-xs text-white outline-none transition-all duration-300 w-full ${
                      errors.email ? "border-red-500/50 focus:border-red-500" : ""
                    }`}
                    placeholder="e.g., j.sterling@harrods.com"
                  />
                  {errors.email && <span className="text-[9px] text-red-500 font-mono tracking-widest ml-1">{errors.email}</span>}
                </div>

                {/* Row 2: Fruits & Quantity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="fruits" className="text-[9px] uppercase font-mono tracking-widest text-white/60 font-bold ml-1">
                      Which Fruits
                    </label>
                    <select
                      id="fruits"
                      name="fruits"
                      value={form.fruits}
                      onChange={handleInputChange}
                      className="input-clean px-4 py-2.5 rounded-lg text-xs text-white outline-none transition-all duration-300 w-full cursor-pointer"
                    >
                      <option value="both" className="bg-[#0F0816] text-white">Both Selections (Full Suite)</option>
                      <option value="dragonfruit" className="bg-[#0F0816] text-white">Dragon Fruit Only</option>
                      <option value="pomegranate" className="bg-[#0F0816] text-white">Pomegranate Only</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="quantity" className="text-[9px] uppercase font-mono tracking-widest text-white/60 font-bold ml-1">
                      Expected Volume (Crates)
                    </label>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      min={1}
                      value={form.quantity}
                      onChange={handleInputChange}
                      className={`input-clean px-4 py-2.5 rounded-lg text-xs text-white outline-none transition-all duration-300 w-full ${
                        errors.quantity ? "border-red-500/50 focus:border-red-500" : ""
                      }`}
                    />
                    {errors.quantity && <span className="text-[9px] text-red-500 font-mono tracking-widest ml-1">{errors.quantity}</span>}
                  </div>
                </div>

                {/* Delivery Location */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="destination" className="text-[9px] uppercase font-mono tracking-widest text-white/60 font-bold ml-1">
                    Delivery Destination Hub
                  </label>
                  <select
                    id="destination"
                    name="destination"
                    value={form.destination}
                    onChange={handleInputChange}
                    className="input-clean px-4 py-2.5 rounded-lg text-xs text-white outline-none transition-all duration-300 w-full cursor-pointer"
                  >
                    {["Tokyo", "London", "Dubai", "New York", "Paris", "Singapore"].map((dest) => (
                      <option key={dest} value={dest} className="bg-[#0F0816] text-white">
                        {dest} Hub
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message Details */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="message" className="text-[9px] uppercase font-mono tracking-widest text-white/60 font-bold ml-1">
                    Inquiry Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={2}
                    value={form.message}
                    onChange={handleInputChange}
                    className={`input-clean px-4 py-2.5 rounded-lg text-xs text-white outline-none transition-all duration-300 resize-none w-full ${
                      errors.message ? "border-red-500/50 focus:border-red-500" : ""
                    }`}
                    placeholder="Specify target delivery schedules and specific custom packaging requests..."
                  />
                  {errors.message && <span className="text-[9px] text-red-500 font-mono tracking-widest ml-1">{errors.message}</span>}
                </div>

                {/* Callback Checkbox */}
                <div className="flex items-center gap-2.5 py-1 select-none">
                  <input
                    type="checkbox"
                    id="callback"
                    name="callback"
                    checked={form.callback}
                    onChange={handleInputChange}
                    className="h-4.5 w-4.5 rounded border-[#ff3d81]/30 bg-transparent text-[#ff3d81] focus:ring-[#ff3d81]/50 cursor-pointer"
                  />
                  <label htmlFor="callback" className="text-[9.5px] uppercase font-mono tracking-widest text-white/70 cursor-pointer">
                    Request callback from regional trade agent
                  </label>
                </div>

                {/* Submit button */}
                <div className="mt-1 flex justify-start">
                  <MagneticButton
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary text-white font-bold text-[10px] uppercase tracking-[0.25em] py-3.5 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      "SEND SECURE INQUIRY"
                    )}
                  </MagneticButton>
                </div>
              </motion.form>
            ) : (
              // Success Screen
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full text-center flex flex-col items-center justify-center py-8 gap-4"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-[#ffb1c2] text-2xl glass-pitaya border border-[#ff3d81]/20">
                  &check;
                </div>
                <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">
                  INQUIRY TRANSMITTED
                </h3>
                <p className="text-xs font-light tracking-wide text-white/60 max-w-xs leading-relaxed">
                  Your acquisition request has been securely logged. A regional trade attache will reach out via phone or email within 4 hours.
                </p>
                <div className="mt-4 border-t border-white/5 pt-4 text-[9px] font-mono tracking-widest text-[#ffb1c2]/80">
                  REF ID: DR-{(Math.random() * 1000000).toFixed(0)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
