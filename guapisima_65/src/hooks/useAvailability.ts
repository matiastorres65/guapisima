import { useState, useEffect } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { format } from "date-fns";

export function useAvailability(selectedDate: Date | undefined) {
  const [takenSlots, setTakenSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedDate) {
      setTakenSlots([]);
      return;
    }

    setLoading(true);
    const dateStr = format(selectedDate, "yyyy-MM-dd");

    // Query appointments for the selected date
    const q = query(
      collection(db, "appointments"),
      where("date", "==", dateStr),
      where("status", "in", ["confirmed", "pending"]) // pending = waiting for MercadoPago payment
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const slots: string[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          if (data.time) slots.push(data.time);
        });
        setTakenSlots(slots);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching availability:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [selectedDate]);

  return { takenSlots, loading };
}
