import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 flex flex-col items-center justify-center p-8 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <header className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Welcome to the Demo
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          This is a clean boilerplate setup for your live coding session. Below is the section you'll be building and wiring up to Supabase.
        </p>
      </header>

      <main className="w-full">
        {/* The component you will live-code during the presentation */}
        <Testimonials />
      </main>
    </div>
  );
}
