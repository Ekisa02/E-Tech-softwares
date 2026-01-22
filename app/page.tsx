import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* We'll add more sections here later */}
      <section className="section-padding" id="services">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">
            Services Section Coming Soon
          </h2>
          <p className="text-center text-gray-600">
            We'll build the Services section in our next session!
          </p>
        </div>
      </section>
    </>
  );
}