import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Equipora uses cookies.",
}

export default function Page() {
  return (
    <main className="bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Cookie Policy
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Equipora uses a small number of cookies that are needed for the site to work, such as keeping you signed in and remembering your theme preference.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-foreground">Essential cookies</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Authentication cookies keep your session active after login and protect private routes such as your dashboard and equipment details.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Preference cookies</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Your light or dark theme choice is saved in your browser so the site looks the way you left it.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Third parties</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Stripe may set its own cookies during checkout to process payments securely and prevent fraud.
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
