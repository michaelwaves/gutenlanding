import Link from "next/link";
import Image from "next/image";
import Header from "./components/header";
import FeatureAnimation from "./components/feature-animation";
import Features from "./components/features";
import BrainScience from "./components/brain-science";
import SocialProof from "./components/social-proof";
import Footer from "./components/footer";
import CookieBanner from "./components/cookie-banner";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <HeroSection />
      <ProductScreenshot />
      <BrainScience />
      <Features />
      <SocialProof />
      <Footer />
      <CookieBanner />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-36 pb-24">
      <div className="flex flex-col items-center text-center">
        <h1 className="max-w-3xl font-serif text-5xl font-medium leading-tight tracking-tight text-foreground sm:text-6xl">
          A/B Testing on{" "}
          <span className="text-brown italic">Steroids</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-500">
          Decompose your text into hundreds of thousands of features
          to see what drives business outcomes
        </p>
        <div className="mt-10 flex gap-4">
          <Link
            href="/signup"
            className="rounded-full bg-brown px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-brown-light"
          >
            Sign up now
          </Link>
          <a
            href="https://gutendemo.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-stone-300 px-8 py-3 text-sm font-medium text-foreground transition-colors hover:border-brown hover:text-brown"
          >
            How does it work?
          </a>
        </div>
      </div>
      <div className="mt-20">
        <FeatureAnimation />
      </div>
    </section>
  );
}

function ProductScreenshot() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <div className="overflow-hidden rounded-xl border border-stone-200 shadow-lg">
        <Image
          src="/product.png"
          alt="Gutenberg product interface"
          width={1920}
          height={1080}
          className="w-full"
          priority
        />
      </div>
    </section>
  );
}
