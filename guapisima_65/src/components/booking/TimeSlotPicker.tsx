"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimeSlotPickerProps {
  selectedTime: string | undefined;
  onSelectTime: (time: string) => void;
  date: Date;
  takenSlots: string[];
}

export function TimeSlotPicker({ selectedTime, onSelectTime, date, takenSlots }: TimeSlotPickerProps) {
  // Generate slots based on day of week
  const day = date.getDay();
  let startHour = 9;
  let endHour = day === 6 ? 14 : 19; // Saturday is 6. Sunday is disabled in CalendarView.

  const slots: string[] = [];
  for (let i = startHour; i < endHour; i++) {
    slots.push(`${i}:00`);
    slots.push(`${i}:30`);
  }
  slots.pop(); // Remove 18:30 or 13:30

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-3xl p-6 md:p-8 h-full",
        "bg-white/5 backdrop-blur-xl border border-[hsl(15,45%,65%/0.2)]",
        "shadow-2xl shadow-black/50 flex flex-col"
      )}
    >
      <h3 className="mb-6 font-[family-name:var(--font-display)] text-2xl font-bold text-[hsl(30,15%,92%)]">
        Horas Disponibles
      </h3>
      
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {slots.map((time) => {
            const isSelected = selectedTime === time;
            const isTaken = takenSlots.includes(time);

            return (
              <button
                key={time}
                onClick={() => onSelectTime(time)}
                disabled={isTaken}
                className={cn(
                  "rounded-xl py-3 text-sm font-medium transition-all duration-300 font-[family-name:var(--font-body)]",
                  isTaken
                    ? "opacity-30 cursor-not-allowed border border-[hsl(30,15%,92%/0.1)] text-[hsl(30,15%,92%)]"
                    : isSelected
                    ? "bg-[hsl(15,45%,65%)] text-[hsl(220,15%,8%)] font-semibold shadow-[0_0_15px_rgba(196,144,122,0.4)]"
                    : "border border-[hsl(15,45%,65%/0.3)] text-[hsl(30,15%,92%)] hover:border-[hsl(15,45%,65%)] hover:text-[hsl(15,45%,65%)] hover:bg-[hsl(15,45%,65%/0.1)]"
                )}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
