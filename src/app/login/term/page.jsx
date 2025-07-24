"use client";
import { useSearchParams } from "next/navigation";
import TermsPage from "../../components/studentcomponent/TermsPage";
import PrivacyPolicy from "../../components/studentcomponent/PrivacyPolicy";
export default function TermRoutePage() {

  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  if (id == 1) {
    return <TermsPage />;
  } else {
    return <PrivacyPolicy />;
  }
}