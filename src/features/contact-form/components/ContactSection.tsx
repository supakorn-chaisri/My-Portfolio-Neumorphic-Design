import React from "react";
import { NeumorphicCard } from "@/components/atoms";
import { ContactForm } from "./ContactForm";

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
    >
      <NeumorphicCard rounded="xl" className="p-8">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
          Let&apos;s Collaborate
        </h2>
        <p className="text-secondary leading-relaxed mb-6">
          Currently available for high-impact projects, consulting engagements,
          and innovative leadership roles. Reach out directly or use the secure
          message console on the right.
        </p>

        <div className="space-y-4">
          <div className="flex items-center gap-4 text-on-surface">
            <span
              className="material-symbols-outlined text-primary text-2xl"
              data-icon="mail"
            >
              mail
            </span>
            <span className="font-medium">alex.dev@portfolio.os</span>
          </div>
          <div className="flex items-center gap-4 text-on-surface">
            <span
              className="material-symbols-outlined text-primary text-2xl"
              data-icon="location_on"
            >
              location_on
            </span>
            <span className="font-medium">San Francisco, CA</span>
          </div>
        </div>
      </NeumorphicCard>

      <NeumorphicCard rounded="xl" className="p-8">
        <ContactForm />
      </NeumorphicCard>
    </section>
  );
};
