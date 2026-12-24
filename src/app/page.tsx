import HeroSection from "@/components/home/HeroSection";
import QuickCategories from "@/components/home/QuickCategories";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import TrustBar from "@/components/home/TrustBar";
import { meta, Faq } from "@/lib/seo";

export const metadata = meta(
  "ToolsHub: Free PDF, Image, Exam & Calculator Tools",
  "Merge PDFs, resize images, calculate GST and age, format JSON and more, right in your browser.",
  "/"
);

export default function Home() {
  return (
    <div className="space-y-8">
      <HeroSection />
      <QuickCategories />
      <CategoryShowcase />
      <TrustBar />
      <Faq
        items={[
          [
            "Is ToolsHub free?",
            "Yes, the tools here need no payment or sign-up.",
          ],
          [
            "Are my files uploaded to a server?",
            "No. Your files are processed directly on your own device inside your browser.",
          ],
          [
            "Does it work on a phone?",
            "Yes, in a current mobile browser. Very large files may exceed a phone’s memory.",
          ],
        ]}
      />
    </div>
  );
}
