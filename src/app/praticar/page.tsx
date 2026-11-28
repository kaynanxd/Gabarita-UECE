import { PracticeApp } from "@/components/PracticeApp";
import { getFilterOptions } from "@/lib/question-bank";
import Header from "@/components/Header";

export default function PracticePage() {
  return (
    <>
      <Header />
      <PracticeApp filters={getFilterOptions()} />
    </>
  );
}