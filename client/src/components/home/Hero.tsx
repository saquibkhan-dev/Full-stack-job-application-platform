import UploadSection from "./UploadSection";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <span className="inline-block mb-4 px-4 py-1 rounded-full bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] text-sm font-medium">
          AI Talent Intelligence
        </span>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Elevate Your{" "}
          <span className="text-[var(--color-primary)] italic">
            Career Path
          </span>
        </h1>

        <p className="mt-6 text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
          CareerLift uses AI to optimize your resume, match you with the right
          jobs, and automate applications.
        </p>

        <div className="mt-10">
          <UploadSection />
        </div>
      </div>
    </section>
  );
}
