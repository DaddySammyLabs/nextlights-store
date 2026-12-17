"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Container from "@/components/ui/Container";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="hidden border-t border-gray-100 bg-white md:block">
      <Container>
        <div className="flex items-center justify-between py-8">
          <Link href="/" className="text-xl font-black text-primary">
            violet.
          </Link>

          <p className="text-sm text-gray-400">
            © {year ?? "Violet"} {year ? "Violet Marketplace." : "Marketplace."}{" "}
            All rights reserved.
          </p>

          <span className="text-sm text-gray-500">Made for shopping.</span>
        </div>
      </Container>
    </footer>
  );
}
