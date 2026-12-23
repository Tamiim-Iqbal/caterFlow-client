import Image from "next/image";

export default function UserAvatar({ name, image, size }: { name?: string | null; image?: string | null; size: number }) {
  const initials = (name?.trim() || "U")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return image ? (
    <Image src={image} alt={name || "Profile"} width={size} height={size} unoptimized
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full border border-border object-cover" />
  ) : (
    <span style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
      {initials}
    </span>
  );
}