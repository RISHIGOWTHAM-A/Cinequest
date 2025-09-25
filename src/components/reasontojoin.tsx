import React from "react";
import { Monitor, Download, Telescope, UserPlus } from "lucide-react";

// Define the type for a single card's data
interface CardData {
  title: string;
  description: string;
  icon: React.ElementType;
  alt: string;
  bgColorClass: string; // Tailwind class for card background gradient
  iconBgClass: string; // Tailwind class for icon background gradient
}

// Netflix-red styled data
const cardData: CardData[] = [
  {
    title: "Enjoy on your TV",
    description:
      "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    icon: Monitor,
    alt: "TV icon",
    bgColorClass: "bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d]", // Dark background
    iconBgClass: "bg-gradient-to-br from-red-600 to-red-800", // Netflix red
  },
  {
    title: "Download your shows to watch offline",
    description:
      "Save your favourites easily and always have something to watch.",
    icon: Download,
    alt: "Download icon",
    bgColorClass: "bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d]",
    iconBgClass: "bg-gradient-to-br from-red-600 to-red-800",
  },
  {
    title: "Watch everywhere",
    description:
      "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",
    icon: Telescope,
    alt: "Telescope icon",
    bgColorClass: "bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d]",
    iconBgClass: "bg-gradient-to-br from-red-600 to-red-800",
  },
  {
    title: "Create profiles for kids",
    description:
      "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
    icon: UserPlus,
    alt: "Kids profile icons",
    bgColorClass: "bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d]",
    iconBgClass: "bg-gradient-to-br from-red-600 to-red-800",
  },
];

const ReasonsToJoin: React.FC = () => {
  return (
    <section className="bg-black text-white px-6 pb-16 pt-5  md:px-12 lg:px-3 xl:px-3 font-sans">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        More reasons to join
      </h2>

      {/* Responsive grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {cardData.map((card, index) => (
          <div
            key={index}
            className={`relative rounded-2xl p-6 md:p-8 lg:p-10 ${card.bgColorClass} overflow-hidden flex flex-col justify-between shadow-lg`}
            style={{ minHeight: "220px" }}
          >
            {/* Text Content */}
            <div>
              <h3 className="text-xl md:text-2xl font-semibold leading-snug">
                {card.title}
              </h3>
              <p className="text-sm md:text-base text-gray-300 opacity-90 mt-3">
                {card.description}
              </p>
            </div>

            {/* Icon Background */}
            <div
              className={`absolute bottom-[-15px] right-[-15px] 
                         w-28 h-28 md:w-32 md:h-32 
                         rounded-xl flex items-center justify-center 
                         ${card.iconBgClass} opacity-70 rotate-[-15deg]`}
            >
              <card.icon
                className="w-1/2 h-1/2 text-white opacity-95"
                strokeWidth={1.5}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReasonsToJoin;


