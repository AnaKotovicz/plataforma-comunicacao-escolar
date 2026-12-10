"use client";

import { Feed } from "@/components/Feed";

export default function HomePage() {
  return (
    <div className="flex-1 min-w-0 w-full max-w-full h-full overflow-y-auto overflow-x-hidden pb-10 sm:pr-2 space-y-6">
      <Feed />
    </div>
  );
}
