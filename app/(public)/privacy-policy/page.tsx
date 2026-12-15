import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Equipora handles your personal information.",
}

export default function Page() {
  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Equipora collects only the information needed to run the equipment rental marketplace: your account details, profile information, listings, bookings, and favorites.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-foreground">Information we collect</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              When you register we store your name, email address, profile photo, role, and any phone number or address you add to your profile. Booking records include rental dates, quantity, delivery address, and payment status.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Payments</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Card payments are processed by Stripe Checkout. Equipora never sees or stores your full card number; we only record the payment status and transaction reference.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">How we use information</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              We use your information to operate your account, process bookings, show owners their rentals, and let admins review listings and users. We do not sell personal information.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Your choices</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              You can update your name, photo, phone, and address from your profile page at any time.
            </p>
          </section>
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          Questions about this page? Email us at support@equipora.com.
        </p>
      </div>
    </main>
  )
}
