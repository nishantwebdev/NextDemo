import React from 'react';
import { supabase } from '@/lib/supabase';

// Define the shape of a testimonial based on our database table
interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  initials: string;
  color_class: string;
}

// Fallback data in case Supabase is not connected yet
const fallbackTestimonials: Testimonial[] = [
  {
    id: '1',
    content: "This product has completely transformed our workflow. Highly recommended!",
    initials: "JD",
    name: "Jane Doe",
    role: "CEO, TechCorp",
    color_class: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300"
  },
  {
    id: '2',
    content: "The setup was incredibly fast, and the support team is top-notch.",
    initials: "MS",
    name: "Mark Smith",
    role: "Developer",
    color_class: "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300"
  },
  {
    id: '3',
    content: "A must-have tool for any modern web development stack.",
    initials: "AL",
    name: "Alice Lee",
    role: "Designer",
    color_class: "bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300"
  }
];

export default async function Testimonials() {
  let data = null;
  let errorMessage = null;

  if (supabase) {
    try {
      // Fetch dynamic data from Supabase
      const result = await supabase
        .from('testimonials')
        .select('*')
        .limit(3)
        .order('created_at', { ascending: false });
      
      data = result.data;
      if (result.error) errorMessage = result.error.message;
    } catch (err: any) {
      errorMessage = err.message || 'Unknown error occurred';
    }
  } else {
    errorMessage = "Supabase credentials are not configured in .env.local";
  }

  // Use dynamic data if available, otherwise use fallback
  const testimonials = data && data.length > 0 ? data : fallbackTestimonials;

  return (
    <section className="w-full max-w-5xl mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-10">Latest Testimonials</h2>
      
      {/* Dev warning shown only if the query fails or is unconfigured */}
      {errorMessage && (
        <div className="mb-8 p-4 text-sm text-amber-800 bg-amber-50 rounded-lg dark:bg-amber-900/30 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50">
          <p className="font-semibold mb-1">Notice (Demo Fallback Active):</p>
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <article 
            key={testimonial.id}
            className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800 transition-transform hover:-translate-y-1"
          >
            <p className="text-gray-600 dark:text-gray-300 italic mb-4">"{testimonial.content}"</p>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${testimonial.color_class || 'bg-gray-100 dark:bg-gray-800'}`}>
                {testimonial.initials}
              </div>
              <div>
                <p className="font-semibold text-sm">{testimonial.name}</p>
                <p className="text-xs text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
