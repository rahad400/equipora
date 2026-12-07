import Image from "next/image";
import { ShieldCheck } from "lucide-react";

import authImage from "@/app/images/banner-2.jpeg";

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="bg-background">
      <div className="grid min-h-svh lg:grid-cols-2">
        <section className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-14 xl:px-20">
          <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 motion-reduce:animate-none">
            {children}
          </div>
        </section>

        <aside className="relative hidden min-h-svh overflow-hidden bg-[#142D4E] lg:block">
          <Image
            src={authImage}
            alt="Construction equipment at a worksite"
            fill
            sizes="50vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#142D4E]/95 via-[#142D4E]/75 to-[#2563EB]/45"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white xl:p-16">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/15">
                <ShieldCheck aria-hidden="true" className="size-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide">EQUIPORA</span>
            </div>

            <div>
              <h2 className="max-w-md text-4xl font-bold leading-tight">
                Rent smart. Build better.
              </h2>
              <p className="mt-4 max-w-md text-white/75">
                Find the right equipment for every project and keep your rentals
                organized in one place.
              </p>
            </div>

            <p className="text-xs text-white/60">
              © 2026 Equipora. All rights reserved.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
