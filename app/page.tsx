import Header from "@/components/Header";
import SponsorDashboard from "@/components/SponsorDashboard";

export default function Home() {
  return (
    <div className="relative min-h-full">
      <div className="relative z-10">
        <Header />

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <SponsorDashboard />
        </main>
      </div>
    </div>
  );
}
