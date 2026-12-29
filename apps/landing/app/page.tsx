import { ContactProvider } from "@/lib/contact/ContactContext";
import { PageBackdrop } from "@/components/PageBackdrop";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Plans } from "@/components/Plans";
import { Team } from "@/components/Team";
import { Footer } from "@/components/Footer";
import { ContactDialog } from "@/components/ContactDialog";
import { OrganizationJsonLd } from "@/components/OrganizationJsonLd";
import { Hairline } from "@/components/ui/Hairline";

export default function Home() {
  return (
    <ContactProvider>
      <OrganizationJsonLd />
      <PageBackdrop />
      <Header />
      <main>
        <Hero />
        <Hairline />
        <HowItWorks />
        <Hairline />
        <Plans />
        <Hairline />
        <Team />
      </main>
      <Footer />
      <ContactDialog />
    </ContactProvider>
  );
}
