import { HeroCampaign } from "@/components/home/hero-campaign";
import { PigmentStudio } from "@/components/home/pigment-studio";
import {
  CollectionRows,
  DepartmentShowcase,
  HouseDirectory,
  TermsAndDispatch,
} from "@/components/home/home-sections";

export default function HomePage() {
  return (
    <>
      <HeroCampaign />
      <CollectionRows />
      <PigmentStudio />
      <DepartmentShowcase />
      <HouseDirectory />
      <TermsAndDispatch />
    </>
  );
}
