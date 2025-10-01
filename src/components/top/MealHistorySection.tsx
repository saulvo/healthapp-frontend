"use client";
import { getGroupList, getMealHistory } from "@/lib/top";
import MealHistorySectionClient from "./MealHistorySectionClient";

const MealHistorySection = async () => {
  const groupList = await getGroupList();
  const mealHistoryData = await getMealHistory();
  return (
    <MealHistorySectionClient groupList={groupList} data={mealHistoryData} />
  );
};

export default MealHistorySection;
