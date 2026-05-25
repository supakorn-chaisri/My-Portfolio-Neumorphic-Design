import React from "react";
import Image from "next/image";
import { NeumorphicCard } from "@/components/atoms";
import { StatusChip } from "../atoms/StatusChip";

interface ProfileData {
  name: string;
  title: string;
  bio: string;
  location: string;
  availability: string;
  portraitUrl: string;
}

interface HeroProfileProps {
  profile: ProfileData;
  dict: Record<string, string>;
}

export const HeroProfile: React.FC<HeroProfileProps> = ({ profile, dict }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16 items-center">
      {/* Profile Portrait */}
      <div className="md:col-span-4 flex justify-center">
        <div className="w-64 h-64 rounded-full neumorphic-outset p-4 flex items-center justify-center overflow-hidden">
          {/* <img
            src={profile.portraitUrl}
            alt={`${profile.name} Portrait`}
            className="w-full h-full object-cover rounded-full"
          /> */}
          <Image
            src={dict.profileUrl} // รูปภาพจะเปลี่ยนสลับตามไฟล์ JSON ของภาษานั้นๆ ทันที
            alt={`${profile.name} Portrait`}
            width={120}
            height={120}
            className="rounded-full object-cover"
            priority
          />
        </div>
      </div>

      {/* Description & Greetings */}
      <div className="md:col-span-8">
        <h1 className="text-[48px] font-bold text-on-surface leading-[1.1] tracking-[-0.02em] mb-4">
          {dict.greeting.replace("{name}", profile.name)}
        </h1>

        <NeumorphicCard rounded="xl" className="p-8">
          <p className="text-[18px] text-secondary mb-6 leading-relaxed">
            {profile.bio}
          </p>

          <div className="flex flex-wrap gap-4">
            <StatusChip icon="location_on" label={profile.location} />
            <StatusChip icon="verified" label={profile.availability} />
          </div>
        </NeumorphicCard>
      </div>
    </section>
  );
};
