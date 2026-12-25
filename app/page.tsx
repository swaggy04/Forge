import { auth } from "@clerk/nextjs/server";
import Herosection from "@/components/Herosection";
import Navbar from "./(main)/resume/navbar";
import Features from "@/components/Features";
import Featureone from "@/components/Featureone";
import Process from "@/components/Process";
import Featuretwo from "@/components/feature2";
import CtaSection from "@/components/cta";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default async function Home() {
  const { userId } = await auth();
  const isSignedIn = Boolean(userId);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4">
        <Herosection isSignedIn={isSignedIn} />
        <Features />
        <Featureone />
        <Featuretwo isSignedIn={isSignedIn} />
        <Process />
        <AboutSection />
        <CtaSection isSignedIn={isSignedIn} />
      </main>
      <Footer isSignedIn={isSignedIn} />
    </>
  );
}
