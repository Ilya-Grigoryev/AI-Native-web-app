import Image from "next/image";
import type { CardItem } from "@/lib/types";

interface CardProps {
  item: CardItem;
}

export function Card({ item }: CardProps) {
  return (
    <a
      href={item.url}
      className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
    >
      <div className="mb-3 h-36 overflow-hidden rounded-md bg-slate-100">
        <Image
          src={item.imageUrl}
          alt={item.title}
          width={180}
          height={144}
          unoptimized
          className="h-full w-full object-cover"
        />
      </div>
      <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
      <p className="mt-2 line-clamp-2 text-sm text-slate-600">
        {item.description}
      </p>
    </a>
  );
}
