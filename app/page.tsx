import Image from "next/image";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  EyeOff,
  LineChart,
  MapPin,
  Siren,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Users,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { CityMap } from "@/components/landing/city-map";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const trustItems = [
  {
    icon: EyeOff,
    title: "Anonymous by default",
    description: "Other users never see who filed a report.",
  },
  {
    icon: BadgeCheck,
    title: "Phone-verified accounts",
    description: "Every account confirms a phone number with a one-time code.",
  },
  {
    icon: Camera,
    title: "Backed by evidence",
    description: "Photos, video and AI scene descriptions sit on every report.",
  },
];

const heatCells = [
  1, 2, 1, 0, 0, 1, 3, 2, 1, 0, 2, 4, 3, 1, 1, 1, 3, 4, 2, 0, 0, 1, 2, 3, 2, 0, 0, 1, 1, 2,
];

const heatShade = [
  "bg-white/[0.04]",
  "bg-[#2fd3bd]/20",
  "bg-[#2fd3bd]/40",
  "bg-[#f5b748]/60",
  "bg-[#ff6b4a]/80",
];

const steps = [
  {
    icon: Camera,
    title: "Report",
    description:
      "File what happened with the exact location, plus any photos or video you have.",
  },
  {
    icon: Users,
    title: "Verify",
    description:
      "Verified neighbours confirm or challenge it and attach their own proof.",
  },
  {
    icon: LineChart,
    title: "Track",
    description:
      "Follow your reports and watch the district heatmap shift as evidence comes in.",
  },
];

const linkClass =
  "text-sm text-[#a9bdbb] hover:text-white transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2fd3bd] rounded";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#2fd3bd] px-6 py-3 font-semibold text-[#062421] shadow-[0_0_0_1px_rgba(47,211,189,0.4),0_10px_30px_-10px_rgba(47,211,189,0.6)] transition-colors duration-200 hover:bg-[#5ee3d0] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1416]";

const ghostButton =
  "inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 font-medium text-[#e6efee] transition-colors duration-200 hover:border-white/30 hover:bg-white/5 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2fd3bd]";

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#0b1416] text-[#e6efee] selection:bg-[#2fd3bd]/30">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0b1416]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2fd3bd]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <Image src="/logo.png" alt="" width={28} height={29} priority />
            </span>
            <span className={`${display.className} text-lg font-semibold tracking-tight text-white`}>
              CrimeLens
            </span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-4 sm:gap-6">
            <a href="#features" className={`hidden md:block ${linkClass}`}>
              Features
            </a>
            <a href="#how-it-works" className={`hidden md:block ${linkClass}`}>
              How it works
            </a>
            <Link href="/login" className={linkClass}>
              Sign in
            </Link>
            <ThemeToggle />
            <Link
              href="/signup"
              className="inline-flex rounded-full bg-[#2fd3bd] px-3 py-2 text-sm font-semibold text-[#062421] transition-colors duration-200 hover:bg-[#5ee3d0] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-4"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgba(47,211,189,0.10),transparent_70%)]"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12 lg:pb-24 lg:pt-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#2fd3bd]/25 bg-[#2fd3bd]/[0.07] px-3 py-1.5 text-sm text-[#9fe9de]">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#2fd3bd] opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2fd3bd]" />
                </span>
                Community crime reporting for Bangladesh
              </p>
              <h1
                className={`${display.className} mt-6 text-[2.5rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]`}
              >
                See what is really happening on your streets.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#a9bdbb]">
                Neighbours report incidents with photos and video. Everyone else
                checks them with votes and proof, so the reports you read are ones
                you can trust.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/signup" className={primaryButton}>
                  Create an account
                  <ArrowRight size={18} aria-hidden />
                </Link>
                <Link href="/login" className={ghostButton}>
                  Sign in
                </Link>
              </div>
              <p className="mt-6 text-sm text-[#7f9b98]">
                Reports can stay anonymous. Accounts are verified by phone.
              </p>
            </div>

            {/* Map picture */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0b1416] shadow-[0_40px_120px_-40px_rgba(47,211,189,0.35)]">
                <CityMap className="block h-auto w-full" />
              </div>

              <div className="relative -mt-10 mx-4 rounded-2xl border border-white/10 bg-[#101d20]/95 p-4 shadow-2xl backdrop-blur sm:absolute sm:bottom-6 sm:right-6 sm:mx-0 sm:mt-0 sm:w-72">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#ff6b4a]/15 px-2.5 py-0.5 text-xs font-medium text-[#ff9a82]">
                    Theft
                  </span>
                  <span className="text-xs text-[#7f9b98]">2 hours ago</span>
                </div>
                <p className="mt-3 text-sm font-medium leading-snug text-white">
                  Motorbike taken from outside a parking lot
                </p>
                <p className="mt-1.5 flex items-center gap-1 text-xs text-[#7f9b98]">
                  <MapPin size={12} aria-hidden />
                  Mirpur 10, Dhaka
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[88%] rounded-full bg-[#2fd3bd]" />
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[#9fe9de]">
                    24 confirm
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#7f9b98]">5 proofs attached</p>
              </div>
              <p className="mt-3 text-center text-xs text-[#5f7a77] sm:text-right">
                Sample reports shown for illustration.
              </p>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-white/[0.06] bg-[#0e1a1c]">
          <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
            {trustItems.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2fd3bd]/10 text-[#2fd3bd]">
                  <Icon size={18} aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#8fa5a3]">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-2xl">
            <h2
              className={`${display.className} text-3xl font-semibold leading-[1.08] tracking-tight text-white md:text-[2.75rem]`}
            >
              Every report earns its place in the feed.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#a9bdbb]">
              Evidence, community checks and a little AI help keep rumours out and
              real incidents in.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
            {/* Evidence */}
            <article className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#101d20] p-6 md:col-span-4">
              <div className="flex items-center gap-2 text-[#2fd3bd]">
                <Camera size={18} aria-hidden />
                <h3 className="text-base font-semibold text-white">Report with evidence</h3>
              </div>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#a9bdbb]">
                Attach photos and video from the scene and pin the exact location when
                you file.
              </p>
              <div className="mt-6 grid flex-1 grid-cols-3 gap-3" aria-hidden>
                <div className="aspect-[4/3] rounded-xl bg-[linear-gradient(135deg,#1c3a3f,#0f2326)]" />
                <div className="aspect-[4/3] rounded-xl bg-[linear-gradient(135deg,#3a2a24,#1a1513)]" />
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-white/15 text-xs text-[#7f9b98]">
                  + Add
                </div>
              </div>
              <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1.5 text-xs text-[#a9bdbb]" aria-hidden>
                <MapPin size={12} className="text-[#2fd3bd]" />
                Mirpur 10, Dhaka
              </div>
            </article>

            {/* Verification */}
            <article className="rounded-3xl border border-white/[0.08] bg-[#101d20] p-6 md:col-span-2">
              <div className="flex items-center gap-2 text-[#2fd3bd]">
                <ThumbsUp size={18} aria-hidden />
                <h3 className="text-base font-semibold text-white">Community checks</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#a9bdbb]">
                Verified residents vote and comment with proof, so genuine incidents
                rise.
              </p>
              <div className="mt-6 space-y-3" aria-hidden>
                <div className="flex items-center gap-3 text-xs">
                  <ThumbsUp size={14} className="text-[#2fd3bd]" />
                  <div className="h-2 flex-1 rounded-full bg-white/10">
                    <div className="h-full w-[82%] rounded-full bg-[#2fd3bd]" />
                  </div>
                  <span className="w-6 text-right tabular-nums text-[#a9bdbb]">24</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <ThumbsDown size={14} className="text-[#ff6b4a]" />
                  <div className="h-2 flex-1 rounded-full bg-white/10">
                    <div className="h-full w-[12%] rounded-full bg-[#ff6b4a]" />
                  </div>
                  <span className="w-6 text-right tabular-nums text-[#a9bdbb]">3</span>
                </div>
              </div>
            </article>

            {/* AI */}
            <article className="rounded-3xl border border-white/[0.08] bg-[#101d20] p-6 md:col-span-3">
              <div className="flex items-center gap-2 text-[#2fd3bd]">
                <Sparkles size={18} aria-hidden />
                <h3 className="text-base font-semibold text-white">AI scene descriptions</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#a9bdbb]">
                Gemini describes each uploaded image, so reports stay clear and easy to
                search.
              </p>
              <figure className="mt-6 rounded-2xl border border-[#2fd3bd]/20 bg-[#2fd3bd]/[0.06] p-4" aria-hidden>
                <p className="text-sm leading-relaxed text-[#d4ece8]">
                  “An empty parking bay beside a kerb. A cut chain lock lies on the
                  ground near the wall.”
                </p>
                <figcaption className="mt-2 text-xs text-[#7f9b98]">Sample description</figcaption>
              </figure>
            </article>

            {/* Heatmap */}
            <article className="rounded-3xl border border-white/[0.08] bg-[#101d20] p-6 md:col-span-3">
              <div className="flex items-center gap-2 text-[#2fd3bd]">
                <MapPin size={18} aria-hidden />
                <h3 className="text-base font-semibold text-white">Crime heatmaps</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#a9bdbb]">
                See where incidents cluster across divisions and districts, and how that
                changes over time.
              </p>
              <div className="mt-6 grid grid-cols-10 gap-1.5" aria-hidden>
                {heatCells.map((level, i) => (
                  <span key={i} className={`aspect-square rounded-[5px] ${heatShade[level]}`} />
                ))}
              </div>
            </article>

            {/* Anonymous */}
            <article className="flex items-start gap-4 rounded-3xl border border-white/[0.08] bg-[#101d20] p-6 md:col-span-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2fd3bd]/10 text-[#2fd3bd]">
                <EyeOff size={20} aria-hidden />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">Anonymous reporting</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a9bdbb]">
                  Share what you saw without showing your name to other users.
                </p>
              </div>
            </article>

            {/* Emergency */}
            <article className="flex items-start gap-4 rounded-3xl border border-[#ff6b4a]/20 bg-[linear-gradient(135deg,rgba(255,107,74,0.10),rgba(16,29,32,1)_60%)] p-6 md:col-span-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff6b4a]/15 text-[#ff8a6e]">
                <Siren size={20} aria-hidden />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">Emergency escalation</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a9bdbb]">
                  Serious, verified reports go straight to the admin team for urgent
                  follow-up.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-16 border-t border-white/[0.06] bg-[#0e1a1c]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
            <h2
              className={`${display.className} max-w-2xl text-3xl font-semibold leading-[1.08] tracking-tight text-white md:text-[2.75rem]`}
            >
              From what you saw to what the city knows.
            </h2>
            <ol className="relative mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              <span
                className="absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-[#2fd3bd]/60 via-[#2fd3bd]/30 to-[#2fd3bd]/0 md:block"
                aria-hidden
              />
              <span
                className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-[#2fd3bd]/60 to-[#2fd3bd]/0 md:hidden"
                aria-hidden
              />
              {steps.map(({ icon: Icon, title, description }) => (
                <li key={title} className="relative flex gap-5 md:block">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#2fd3bd]/40 bg-[#0e1a1c] text-[#2fd3bd]">
                    <Icon size={20} aria-hidden />
                  </span>
                  <div className="md:mt-6">
                    <h3 className={`${display.className} text-xl font-semibold text-white`}>
                      {title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#a9bdbb]">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#2fd3bd]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:py-20">
            <div className="max-w-xl">
              <h2
                className={`${display.className} text-3xl font-semibold leading-[1.08] tracking-tight text-[#062421] md:text-[2.75rem]`}
              >
                Help keep your area safer.
              </h2>
              <p className="mt-3 text-lg text-[#0d3f39]">
                Signing up takes a minute: an email, then a code sent to your phone.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-[#062421] px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#0d3a35] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062421] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2fd3bd]"
              >
                Get started
                <ArrowRight size={18} aria-hidden />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center rounded-full border border-[#062421]/30 px-6 py-3 font-medium text-[#062421] transition-colors duration-200 hover:bg-[#062421]/10 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062421]"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#081012]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white">
              <Image src="/logo.png" alt="" width={22} height={23} />
            </span>
            <span className={`${display.className} text-sm font-semibold text-white`}>CrimeLens</span>
            <span className="hidden text-sm text-[#7f9b98] md:inline">
              Crime reporting and community verification
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className={linkClass}>
              Sign in
            </Link>
            <Link href="/signup" className={linkClass}>
              Create account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
