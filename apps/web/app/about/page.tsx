import {
  ArrowDown,
  ArrowRight,
  Bot,
  CircleDot,
  Compass,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import DataFlowVisual from "@/components/data-flow-visual";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { Button } from "@/components/ui/button";

const principles = [
  {
    number: "01",
    icon: Compass,
    title: "Context before action",
    description:
      "Good work starts with the full picture. Euler brings the details together before suggesting what comes next.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "People stay in control",
    description:
      "Agents can do the legwork. Your team sets the rules, reviews the work, and makes the decisions.",
  },
  {
    number: "03",
    icon: CircleDot,
    title: "Useful beats impressive",
    description:
      "We value clear, dependable tools that fit the way teams already work—not AI for its own sake.",
  },
];

export default function About() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-background">
        <section className="relative pt-28 pb-20 md:pt-36 md:pb-28">
          <Container>
            <div className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
              <div className="max-w-2xl">
                <h1 className="max-w-xl text-balance font-medium text-5xl text-foreground leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
                  Give busywork to agents.
                  <span className="mt-2 block text-orange-800">
                    Keep judgment human.
                  </span>
                </h1>

                <p className="mt-7 max-w-lg text-lg text-muted-foreground leading-8 sm:text-xl">
                  Euler helps teams turn scattered information into clear next steps. Agents do the
                  legwork, so people can spend more time on the decisions that matter.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Button asChild size="lg" className="h-12 rounded-full px-6">
                    <Link href="/signup">
                      Get started
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="lg" className="h-12 rounded-full px-5">
                    <Link href="#story">
                      Why we’re building Euler
                      <ArrowDown className="size-4" />
                    </Link>
                  </Button>
                </div>

                <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-border/70 border-t pt-5">
                  {["Clear context", "Human oversight", "Work that moves forward"].map((item) => (
                    <span
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="size-1 rounded-full bg-muted-foreground/50" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
                <div className="relative rounded-[1.6rem] border border-black/10 bg-white/80 p-3 shadow-2xl shadow-black/10 backdrop-blur dark:border-white/10 dark:bg-[#17150f] dark:shadow-black/30 sm:p-4">
                  <div className="flex items-center justify-between gap-4 px-2 pb-4 sm:px-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-muted text-orange-800 dark:text-orange-300">
                        <Bot className="size-5" />
                      </span>
                      <div>
                        <p className="font-medium text-sm text-foreground">The Euler workflow</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          From signal to next step
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-border/70 px-2.5 py-1 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                      In a glance
                    </span>
                  </div>

                  <div className="aspect-[16/10] overflow-hidden rounded-xl border border-black/5 bg-[#fbf8f2] dark:border-white/5 dark:bg-[#14120b]">
                    <DataFlowVisual />
                  </div>

                  <div className="flex items-center justify-between gap-4 px-2 pt-4 sm:px-3">
                    <p className="text-xs text-muted-foreground">
                      More signal. Less searching.
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground/70 uppercase tracking-wider">
                      Euler / 001
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section
          id="story"
          className="scroll-mt-24 border-y border-border/70 bg-black/[0.02] py-20 dark:bg-white/[0.02] md:py-28"
        >
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
              <div>
                <p className="font-mono text-xs text-orange-800 uppercase tracking-[0.18em] dark:text-orange-400">
                  01 / The idea
                </p>
                <h2 className="mt-5 max-w-md text-balance font-medium text-3xl text-foreground leading-tight tracking-[-0.045em] sm:text-4xl">
                  Make room for the work that needs you.
                </h2>
              </div>

              <div className="max-w-2xl">
                <p className="text-xl text-foreground leading-9 sm:text-2xl sm:leading-10">
                  Too much important work begins with a search: for the right detail, the last
                  conversation, or the next useful step.
                </p>
                <div className="mt-7 space-y-5 border-l border-orange-800/25 pl-5 text-base text-muted-foreground leading-7 dark:border-orange-400/25 sm:pl-6">
                  <p>
                    We’re building Euler to take that busywork off the critical path. Its agents
                    gather context, surface what matters, and prepare useful work for your team.
                  </p>
                  <p>
                    The goal isn’t to replace good judgment. It’s to give people more time and
                    better information to use it.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-20 md:py-28">
          <Container>
            <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs text-orange-800 uppercase tracking-[0.18em] dark:text-orange-400">
                  02 / What guides us
                </p>
                <h2 className="mt-4 max-w-xl text-balance font-medium text-3xl text-foreground tracking-[-0.045em] sm:text-5xl">
                  Principles, not promises.
                </h2>
              </div>
              <p className="max-w-sm text-base text-muted-foreground leading-7">
                The choices behind Euler matter as much as the features we ship.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {principles.map((principle) => {
                const Icon = principle.icon;

                return (
                  <article
                    key={principle.number}
                    className="group flex min-h-64 flex-col rounded-2xl border border-border/80 bg-card/60 p-6 transition-colors hover:border-foreground/20 hover:bg-accent/30 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-xl border border-border/80 bg-background text-orange-800 transition-colors group-hover:bg-accent/50 dark:text-orange-400">
                        <Icon className="size-5" strokeWidth={1.7} />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground/60">
                        {principle.number}
                      </span>
                    </div>
                    <h3 className="mt-8 font-medium text-xl text-foreground tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-6">
                      {principle.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        <section className="pb-20 md:pb-28">
          <Container>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-muted/40 px-6 py-10 dark:bg-muted/20 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs text-orange-900 uppercase tracking-[0.18em] dark:text-orange-300">
                    03 / The next step
                  </p>
                  <h2 className="mt-4 text-balance font-medium text-3xl text-foreground leading-tight tracking-[-0.045em] sm:text-4xl">
                    Better work starts with a clearer picture.
                  </h2>
                  <p className="mt-4 max-w-xl text-muted-foreground leading-7">
                    See how Euler brings the context together—and keeps your team in control of
                    what happens next.
                  </p>
                </div>
                <Button asChild size="lg" className="h-12 shrink-0 rounded-full px-6">
                  <Link href="/signup">
                    Meet Euler
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
