import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for renting and listing equipment on Equipora.",
}

export default function Page() {
  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Terms & Conditions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          By using Equipora you agree to these terms. Equipora connects equipment owners with customers; the rental agreement is between the owner and the customer.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-foreground">Accounts</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Register as a Customer to rent equipment or as an Owner to list equipment. Keep your login details private and provide accurate information.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Listings</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Owners are responsible for accurate descriptions, prices, availability, and rental terms. New listings are reviewed by an admin before they appear publicly.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Bookings and payment</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A booking is confirmed after successful payment through Stripe Checkout. Rental duration and quantity determine the total amount shown before payment.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Responsibilities</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Customers must use equipment safely, return it on time, and cover damage beyond normal wear. Owners must provide equipment in the condition described.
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
