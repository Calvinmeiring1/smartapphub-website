import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { getDb } from "../firebase";
import Container from "./Container";
import AnimatedCounter from "./AnimatedCounter";

type Stat = {
  id: string;
  value: number;
  suffix: string;
  label: string;
};

export default function Stats() {
  const [stats, setStats] = useState<Stat[] | null>(null);

  useEffect(() => {
    let unsub: (() => void) | undefined;

    (async () => {
      const db = await getDb();
      unsub = onSnapshot(doc(db, "stats", "public"), (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setStats([
            { id: "users", value: data.users || 0, suffix: "+", label: "Users" },
            { id: "sitters", value: data.sitters || 0, suffix: "+", label: "Sitters" },
            { id: "countries", value: 5, suffix: "", label: "Countries" },
          ]);
        }
      });
    })();

    return () => unsub?.();
  }, []);

  if (!stats) return null;

  return (
    <Container>
      <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-border)]">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 bg-[var(--color-bg)] py-8 text-center">
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              className="font-display text-2xl font-semibold text-white sm:text-5xl"
            />
            <span className="text-sm text-[var(--color-text-muted)]">{stat.label}</span>
          </div>
        ))}

      </div>
    </Container>
  );
}
