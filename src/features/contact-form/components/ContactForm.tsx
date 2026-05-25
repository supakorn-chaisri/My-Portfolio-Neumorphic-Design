"use client";

import React from "react";
import { NeumorphicButton, NeumorphicInput, NeumorphicTextArea } from "@/components/atoms";

export const ContactForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, handles database insertion or API delivery
    alert("Message sent successfully (Simulation)!");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <NeumorphicInput label="Name" placeholder="Your name" required />
      <NeumorphicInput label="Email" type="email" placeholder="your.email@example.com" required />
      <NeumorphicTextArea label="Message" placeholder="How can I help you?" rows={4} required />
      
      <NeumorphicButton
        type="submit"
        className="w-full py-4 text-on-primary bg-primary rounded-2xl flex justify-center items-center gap-3 transition-all"
      >
        <span className="material-symbols-outlined" data-icon="send">
          send
        </span>
        Send a Message
      </NeumorphicButton>
    </form>
  );
};
