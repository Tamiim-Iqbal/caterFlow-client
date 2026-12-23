import { Suspense } from "react";
import AllPackages from "./AllPackages";

export default function PackagesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AllPackages />
    </Suspense>
  );
}