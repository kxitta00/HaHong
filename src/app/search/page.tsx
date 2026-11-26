import { Suspense } from "react";
import { SearchResultsClient } from "@/components/search/search-results-client";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center px-5 text-base text-muted">
          กำลังค้นหา...
        </div>
      }
    >
      <SearchResultsClient />
    </Suspense>
  );
}
