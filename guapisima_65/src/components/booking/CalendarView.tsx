"use client";

import { useState } from "react";
import { addMonths } from "date-fns";
import { es } from "date-fns/locale";
import { DayPicker } from "react-day-picker";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import "react-day-picker/style.css";

interface CalendarViewProps {
  selectedDate: Date | undefined;
  onSelectDate: (date: Date | undefined) => void;
}

export function CalendarView({ selectedDate, onSelectDate }: CalendarViewProps) {
  const [month, setMonth] = useState<Date>(new Date());
  
  // Only allow booking from tomorrow up to 2 months in advance
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const maxDate = addMonths(today, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-3xl p-6 md:p-8",
        "bg-white/5 backdrop-blur-xl border border-[hsl(15,45%,65%/0.2)]",
        "shadow-2xl shadow-black/50"
      )}
    >
      <h3 className="mb-6 font-[family-name:var(--font-display)] text-2xl font-bold text-[hsl(30,15%,92%)]">
        Selecciona un Día
      </h3>
      
      <div className="flex justify-center custom-calendar-wrapper">
        <DayPicker
          mode="single"
          selected={selectedDate}
          onSelect={onSelectDate}
          month={month}
          onMonthChange={setMonth}
          locale={es}
          startMonth={tomorrow}
          endMonth={maxDate}
          disabled={[
            { before: tomorrow }, // Past dates
            { dayOfWeek: [0] }, // Sunday is disabled (0)
          ]}
          showOutsideDays={false}
        />
      </div>
    </motion.div>
  );
}
