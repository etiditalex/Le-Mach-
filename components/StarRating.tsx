import { Star } from "lucide-react";

export default function StarRating({
  value,
  size = "h-4 w-4",
}: {
  value: number;
  size?: string;
}) {
  const rounded = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`${size} ${index < rounded ? "fill-secondary text-secondary-dark" : "text-[#D9D1C7]"}`}
        />
      ))}
    </span>
  );
}
