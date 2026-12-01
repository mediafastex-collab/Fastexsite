import LegalDoc, { legalMetadata } from "@/components/LegalDoc";
import { privacyPolicy, termsAndConditions } from "@/data/legal";

export const metadata = legalMetadata(
  privacyPolicy,
  "How Fastex Media collects, uses and protects personal data on fastexmedia.com: enquiries, call bookings, analytics and advertising cookies, and your rights."
);

export default function PrivacyPolicy() {
  return <LegalDoc doc={privacyPolicy} other={termsAndConditions} />;
}
