import React from "react";
import { NeumorphicCard } from "@/components/atoms";

interface AddressItem {
  name: string;
  address: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

interface AddressSectionProps {
  addresses: AddressItem;
  dict: Record<string, string>;
}

export const AddressSection: React.FC<AddressSectionProps> = ({
  addresses,
  dict,
}) => {
  return (
    <NeumorphicCard rounded="xl" className="p-8">
      <h2 className="text-[24px] font-semibold text-on-surface mb-8 flex items-center gap-4">
        {dict.title}
      </h2>
      <div className="space-y-4">
        <div className="flex items-center gap-4 text-secondary">
          <span
            className="material-symbols-outlined text-primary text-2xl"
            data-icon="man"
          >
            man
          </span>
          <span className="font-medium">{addresses.name}</span>
        </div>
        <div className="flex items-center gap-4 text-secondary">
          <span
            className="material-symbols-outlined text-primary text-2xl"
            data-icon="home_pin"
          >
            home_pin
          </span>
          <span className="font-medium">{addresses.address}</span>
        </div>
        <div className="flex items-center gap-4 text-secondary">
          <span
            className="material-symbols-outlined text-primary text-2xl"
            data-icon="mail"
          >
            mail
          </span>
          <span className="font-medium">{addresses.email}</span>
        </div>
        <div className="flex items-center gap-4 text-secondary">
          <span
            className="material-symbols-outlined text-primary text-2xl"
            data-icon="phone"
          >
            phone
          </span>
          <span className="font-medium">{addresses.phone}</span>
        </div>
      </div>
    </NeumorphicCard>
  );
};
