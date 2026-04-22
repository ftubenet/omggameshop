'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { CheckCircle2, AlertCircle } from 'lucide-react'

const deletionSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  accountEmail: z.string().email('Please enter a valid email address'),
  reason: z.string().min(10, 'Please provide at least 10 characters'),
  confirmation: z.boolean().refine((val) => val === true, {
    message: 'You must confirm the data deletion request',
  }),
})

type DeletionFormData = z.infer<typeof deletionSchema>

export default function DataDeletionPage() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DeletionFormData>({
    resolver: zodResolver(deletionSchema),
  })

  const onSubmit = async (data: DeletionFormData) => {
    setLoading(true)
    setError(null)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSubmitted(true)
      setLoading(false)
    } catch (err) {
      setError('An error occurred. Please try again.')
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background pt-32 pb-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <CheckCircle2 size={64} className="mx-auto text-accent" />
              <h1 className="text-4xl font-bold text-foreground">
                Data Deletion Request Submitted
              </h1>
              <p className="text-lg text-muted-foreground">
                Your request has been received and is being processed. We will confirm the deletion of your account data within 30 days.
              </p>
              <p className="text-muted-foreground">
                A confirmation email has been sent to the email address you provided.
              </p>
              <div className="pt-6">
                <Button
                  asChild
                  className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3"
                  size="lg"
                >
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-32 pb-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <Link href="/" className="text-primary hover:text-primary/80 transition mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Request Data Deletion
            </h1>
            <p className="text-muted-foreground text-lg">
              We respect your privacy. Submit a request to have your personal data deleted from our systems.
            </p>
          </div>

          {/* Warning */}
          <div className="mb-8 p-4 rounded-lg bg-accent/10 border border-accent/30 flex gap-4">
            <AlertCircle className="text-accent flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Important Notice</h3>
              <p className="text-sm text-muted-foreground">
                Once you request data deletion, your account and all associated data will be permanently deleted. This action cannot be undone. We will process your request within 30 days as required by law.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card/50 border border-border rounded-xl p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              {/* Contact Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-foreground">
                  Contact Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="bg-background border-border"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              {/* Account Email */}
              <div className="space-y-2">
                <label htmlFor="accountEmail" className="block text-sm font-medium text-foreground">
                  Account Email Address
                </label>
                <p className="text-xs text-muted-foreground mb-2">
                  The email address associated with your OMG Game Shop account
                </p>
                <Input
                  id="accountEmail"
                  type="email"
                  placeholder="account@email.com"
                  className="bg-background border-border"
                  {...register('accountEmail')}
                />
                {errors.accountEmail && (
                  <p className="text-sm text-destructive">{errors.accountEmail.message}</p>
                )}
              </div>

              {/* Reason */}
              <div className="space-y-2">
                <label htmlFor="reason" className="block text-sm font-medium text-foreground">
                  Reason for Deletion (Required)
                </label>
                <textarea
                  id="reason"
                  className="w-full min-h-32 px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Please tell us why you want to delete your account..."
                  {...register('reason')}
                />
                {errors.reason && (
                  <p className="text-sm text-destructive">{errors.reason.message}</p>
                )}
              </div>

              {/* Confirmation Checkbox */}
              <div className="space-y-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 accent-primary"
                    {...register('confirmation')}
                  />
                  <span className="text-sm text-foreground">
                    I understand that deleting my account is permanent and cannot be undone. I have backed up any important data I need to keep.
                  </span>
                </label>
                {errors.confirmation && (
                  <p className="text-sm text-destructive">{errors.confirmation.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-destructive hover:bg-destructive/90 text-white rounded-lg py-2"
              >
                {loading ? 'Submitting...' : 'Request Data Deletion'}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We will send you a confirmation email to verify your request.
              </p>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
