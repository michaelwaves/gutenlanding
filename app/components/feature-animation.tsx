"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MESSAGES = [
  "Unleash your speed with the Kinetic! Ultra-lightweight, explosive energy return",
  "Join 50,000+ runners and elevate your game with top-rated comfort",
  "Unleash your potential with the Kinetic! Ultra-lightweight, responsive",
  "Last chance! Grab the Kinetic running shoe for just $149",
  "Don't miss out! Grab the Kinetic performance shoe at just $149",
  "Sprint into savings! The Kinetic is on sale for just $149, but hurry",
  "Get ready to run! Grab the Kinetic for just $149. Limited time only",
];

const RESPONSE_RATES = ["A", "A", "A", "B", "B", "A", "B"];

const FEATURE_COLUMNS = ["urgency", "deadline", "discounts", "community"];

const FEATURE_VALUES = [
  [0, 0, 0, 0],
  [0, 0, 0, 3],
  [1, 0, 0, 0],
  [3, 1, 2, 0],
  [2, 0, 2, 0],
  [3, 1, 2, 0],
  [1, 1, 2, 0],
];

const TRANSITION = { duration: 0.7, ease: "easeInOut" as const };

export default function FeatureAnimation() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setExpanded(true), 1500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm table-fixed">
        <thead>
          <tr className="border-b border-stone-100">
            <th className="w-[55%] px-4 py-3 font-medium text-stone-400">
              message
            </th>
            <AnimatePresence>
              {expanded &&
                FEATURE_COLUMNS.map((col) => (
                  <ExpandingCell key={col} isHeader>
                    {col}
                  </ExpandingCell>
                ))}
            </AnimatePresence>
            <th className="px-4 py-3 font-medium text-brown bg-brown-pale/60 text-right whitespace-nowrap">
              response
            </th>
          </tr>
        </thead>
        <tbody>
          {MESSAGES.map((message, row) => (
            <tr key={row} className="border-b border-stone-50">
              <td className="truncate px-4 py-2.5 text-stone-600">
                {message}
              </td>
              <AnimatePresence>
                {expanded &&
                  FEATURE_VALUES[row].map((value, col) => (
                    <ExpandingCell key={col}>
                      {value}
                    </ExpandingCell>
                  ))}
              </AnimatePresence>
              <td className="px-4 py-2.5 text-right font-medium text-brown bg-brown-pale/40 whitespace-nowrap">
                {RESPONSE_RATES[row]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExpandingCell({
  isHeader,
  children,
}: {
  isHeader?: boolean;
  children: React.ReactNode;
}) {
  const Tag = isHeader ? motion.th : motion.td;
  return (
    <Tag
      initial={{ width: 0, opacity: 0, padding: 0 }}
      animate={{ width: "auto", opacity: 1, padding: "0.625rem 1rem" }}
      exit={{ width: 0, opacity: 0, padding: 0 }}
      transition={TRANSITION}
      className={`overflow-hidden whitespace-nowrap text-center ${
        isHeader ? "font-medium text-brown" : "text-stone-500"
      }`}
    >
      {children}
    </Tag>
  );
}
