'use server'

import { supabase } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'

export async function addTestimonial(formData: FormData) {
  if (!supabase) {
    return { error: 'Supabase client is not configured. Please check your .env.local file.' }
  }

  const name = formData.get('name') as string
  const role = formData.get('role') as string
  const content = formData.get('content') as string
  const initials = formData.get('initials') as string
  const color_class = formData.get('color_class') as string

  // Simple validation
  if (!name || !role || !content || !initials) {
    return { error: 'Please fill out all required fields.' }
  }

  try {
    const { error } = await supabase
      .from('testimonials')
      .insert([
        { name, role, content, initials, color_class }
      ])

    if (error) {
      return { error: error.message }
    }

    // Revalidate the home page so the new data appears immediately
    revalidatePath('/')
    
    return { success: true }
  } catch (err: any) {
    return { error: err.message || 'An unexpected error occurred.' }
  }
}
