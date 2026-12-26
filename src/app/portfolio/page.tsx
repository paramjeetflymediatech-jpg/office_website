import React from "react";
import { getPortfolioItems } from "@/app/actions/portfolio";
import PortfolioClient from "@/components/PortfolioClient";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const data = await getPortfolioItems();

  const indiaData = data
    .filter((item: any) => (item.location || "australia").toLowerCase() === "india")
    .map((item: any) => ({
      ...item,
      category: (item.category || "General").toLowerCase() === "general" ? "General" : item.category,
    }));

  const otherCats = Array.from(
    new Set<string>(indiaData.map((item: any) => item.category).filter(Boolean))
  )
    .filter((cat) => cat !== "All" && cat !== "General")
    .sort((a, b) => a.localeCompare(b));

  const categories = ["All", "General", ...otherCats];

  return <PortfolioClient initialItems={indiaData} initialCategories={categories} />;
}
