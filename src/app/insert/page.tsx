'use client'

import { useState, useTransition } from 'react'
import { addTestimonial } from '@/app/actions'
import Link from 'next/link'

export default function InsertTestimonialPage() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string, type: 'error' | 'success' } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setMessage(null);
    
    startTransition(async () => {
      const res = await addTestimonial(formData);
      if (res.error) {
        setMessage({ text: `Error: ${res.error}`, type: 'error' });
      } else {
        setMessage({ text: 'Testimonial inserted successfully!', type: 'success' });
        (e.target as HTMLFormElement).reset();
      }
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex flex-col items-center py-16 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add Testimonial</h1>
          <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            &larr; Back to Demo
          </Link>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-zinc-800">
          {message && (
            <div className={`mb-6 p-4 rounded-lg text-sm font-medium ${
              message.type === 'success' 
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50' 
                : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-300 border border-red-200 dark:border-red-800/50'
            }`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-gray-900 dark:text-gray-100">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
              <input type="text" id="name" name="name" required disabled={isPending}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="e.g. Jane Doe"
              />
            </div>
            
            <div>
              <label htmlFor="role" className="block text-sm font-medium mb-1">Role & Company</label>
              <input type="text" id="role" name="role" required disabled={isPending}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="e.g. CEO, TechCorp"
              />
            </div>

            <div>
              <label htmlFor="initials" className="block text-sm font-medium mb-1">Initials</label>
              <input type="text" id="initials" name="initials" required disabled={isPending} maxLength={2}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="e.g. JD"
              />
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium mb-1">Testimonial Quote</label>
              <textarea id="content" name="content" required disabled={isPending} rows={4}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                placeholder="Write the testimonial here..."
              ></textarea>
            </div>

            <div>
              <label htmlFor="color_class" className="block text-sm font-medium mb-1">Avatar Color Theme</label>
              <select id="color_class" name="color_class" disabled={isPending}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">Blue</option>
                <option value="bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300">Emerald</option>
                <option value="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300">Purple</option>
                <option value="bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-300">Rose</option>
                <option value="bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300">Amber</option>
              </select>
            </div>

            <button type="submit" disabled={isPending}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 flex justify-center items-center"
            >
              {isPending ? 'Inserting...' : 'Insert Testimonial'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
