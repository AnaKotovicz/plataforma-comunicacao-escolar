"use client";

import { Feed } from "@/components/Feed";

export default function HomePage() {
  return (
    <div className="flex-1 min-w-0 w-full h-full overflow-y-auto pb-10 pr-2 space-y-6">
      <Feed />
    </div>
  );
}
