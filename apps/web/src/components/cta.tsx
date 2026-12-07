"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
// import Image from "next/image";
import Link from "next/link";
import HeroFlame from "@/components/effects/flame/hero-flame";
import { Button as GlazeButton } from "@/components/glaze/ui/button";
import { Button } from "@/components/ui/button";

// Same easing curve as the purge.ai hero: a soft, fast-out "rise into place".
const FADE_UP_EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const FLICKER_PIXELS = [
  { left: "5%", top: "26%", size: "0.05em", delay: "-0.3s", duration: "1.6s", color: "bg-orange-300" },
  { left: "20%", top: "68%", size: "0.04em", delay: "-1.1s", duration: "2.2s", color: "bg-orange-400" },
  { left: "36%", top: "16%", size: "0.045em", delay: "-0.7s", duration: "1.4s", color: "bg-orange-300" },
  { left: "55%", top: "62%", size: "0.055em", delay: "-1.8s", duration: "2.6s", color: "bg-orange-400" },
  { left: "75%", top: "22%", size: "0.04em", delay: "-1.2s", duration: "1.9s", color: "bg-orange-300" },
  { left: "93%", top: "54%", size: "0.05em", delay: "-2s", duration: "1.7s", color: "bg-orange-400" },
];

export default function CTA() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            delay,
            duration: 0.7,
            ease: FADE_UP_EASE,
          },
        };

  return (
    <section className="relative overflow-x-clip px-0 pt-32 md:px-6">
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <h2 className="mt-16 mb-4 w-full space-y-2 px-3 text-[32px] text-foreground leading-tight tracking-tight [-webkit-text-stroke:0.4px_currentColor] sm:px-6 sm:text-4xl sm:[-webkit-text-stroke:0] md:px-0 md:text-5xl lg:text-7xl">
            <motion.span {...fadeUp(0)} className="block whitespace-nowrap">
              Agents that{" "}
              <span className="relative isolate inline-block px-1.5 pb-[0.05em] leading-[1.15] text-orange-800 [background-image:radial-gradient(circle,#fdba74_0.9px,transparent_0.9px)] [background-size:4px_4px]">
                {FLICKER_PIXELS.map((pixel) => (
                  <span
                    key={`${pixel.left}-${pixel.top}`}
                    aria-hidden
                    className={`absolute -z-10 animate-[pixel-blink_1.6s_step-end_infinite] motion-reduce:hidden ${pixel.color}`}
                    style={{
                      left: pixel.left,
                      top: pixel.top,
                      width: pixel.size,
                      height: pixel.size,
                      animationDelay: pixel.delay,
                      animationDuration: pixel.duration,
                    }}
                  />
                ))}
                outperform
              </span>
            </motion.span>
            <motion.span {...fadeUp(0.12)} className="block whitespace-nowrap">
              your entire roadmap.
            </motion.span>
          </h2>

          <motion.p
            {...fadeUp(0.24)}
            className="mb-6 max-w-xl px-6 text-muted-foreground md:px-0 lg:text-xl"
          >
            Skip the setup. Skip the boilerplate.
            <br />
            Let the agents do the heavy lifting.
          </motion.p>

          <motion.div
            {...fadeUp(0.36)}
            className="relative z-10 flex flex-row items-center gap-4 px-6 sm:w-auto md:px-0 lg:gap-8"
          >
            {/* Previous "Start building" button — uncomment this and comment out the glaze version to switch back:
            <Button
              asChild
              size="lg"
              className="group h-10 cursor-pointer rounded-md px-3 text-[15px] sm:h-12 sm:px-6 sm:text-base"
            >
              <Link href="/signin">
                Start building
                <ArrowRight className="size-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5 sm:size-5" />
              </Link>
            </Button>
            */}
            <span style={{ display: "contents", fontFamily: "inherit" }} className="glaze">
              <GlazeButton
                className="group h-10! cursor-pointer px-3! text-[15px]! sm:h-12! sm:px-6! sm:text-base!"
                style={{ fontFamily: "inherit" }}
                render={<Link href="/signin" />}
                nativeButton={false}
              >
                Start building
                <ArrowRight className="size-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5 sm:size-5" />
              </GlazeButton>
            </span>
            <Button
              variant="outline"
              size="lg"
              className="h-10 cursor-pointer rounded-full px-3 text-[15px] sm:h-12 sm:px-6 sm:text-base"
            >
              Read the Docs
            </Button>
          </motion.div>

          <div className="-mt-25 mb-10 lg:mb-24">
            <HeroFlame />
          </div>

          {/* <div className="w-full max-w-[1000px] my-16 rounded-xl overflow-hidden px-6 md:px-0">
            <Image
              src="/scene.jpg"
              alt="Hero"
              width={1000}
              height={500}
              className="w-full h-auto"
            />
          </div> */}
        </div>
      </div>
    </section>
  );
}
