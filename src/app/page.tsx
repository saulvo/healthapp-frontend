import type { Metadata } from "next";
import dynamic from "next/dynamic";
const HeroSection = dynamic(() => import("@/components/top/HeroSection"));
const MealHistorySection = dynamic(
  () => import("@/components/top/MealHistorySection"),
);

export const metadata: Metadata = {
  title: "Healthy",
};
export const revalidate = 60;

const TopPage = () => {
  return (
    <main>
      <HeroSection />
      <MealHistorySection />
    </main>
  );
};

export default TopPage;
