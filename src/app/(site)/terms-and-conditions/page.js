import LegalDoc, { legalMetadata } from "@/components/LegalDoc";
import { privacyPolicy, termsAndConditions } from "@/data/legal";

export const metadata = legalMetadata(
  termsAndConditions,
  "The terms for using fastexmedia.com and working with Fastex Media: services, fees and payment, intellectual property, liability and governing law."
);

export default function TermsAndConditions() {
  return <LegalDoc doc={termsAndConditions} other={privacyPolicy} />;
}
