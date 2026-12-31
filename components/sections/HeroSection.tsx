"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  greeting,
  name,
  ctaButtons,
  avatar,
  scrollIndicatorLabel,
} from "@/data/hero";

const HeroSection = () => {
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <Dialog open={isAvatarOpen} onOpenChange={setIsAvatarOpen}>
    <section className="relative isolate flex h-[100svh] min-h-[680px] overflow-hidden pt-24 sm:pt-28">
      {/* Main content */}
      <div className="container relative z-10 flex flex-1 flex-col px-4">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] tracking-wide text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {greeting}
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative mx-auto mt-3 max-w-4xl text-center sm:mt-4"
        >
          <h1 className="text-3xl font-bold leading-[0.98] tracking-[-0.05em] text-foreground sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            <span>{name.prefix}</span>{" "}
            <span className="text-primary">{name.highlight},</span>

            <span className="mt-1 block text-foreground sm:mt-1.5">
              Software Engineer
            </span>
          </h1>
        </motion.div>
      </div>

      {/* Avatar + background */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.22 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[68svh] min-h-[430px] sm:h-[70svh] lg:h-[74svh]"
      >
        {/* Semicircle */}
        <div className="absolute bottom-0 left-1/2 z-10 h-[clamp(230px,30vw,380px)] w-[clamp(460px,60vw,760px)] -translate-x-1/2 rounded-t-[999px] bg-primary/65" />

        {/* Profile image */}
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label="Open profile photo"
            className="group pointer-events-auto absolute bottom-0 left-1/2 z-20 h-[min(69svh,680px)] w-[clamp(270px,32vw,480px)] -translate-x-1/2 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              fill
              priority
              sizes="(min-width: 1024px) 480px, 80vw"
              className="object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </button>
        </DialogTrigger>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="
          absolute
          inset-x-0
          bottom-6
          z-30
          flex
          w-full
          items-center
          justify-center
          gap-3
          px-4
          sm:bottom-10
        "
      >
        {/* Primary CTA */}
        <Button
          size="lg"
          className="rounded-full px-5 shadow-sm"
          asChild
        >
          <a href={ctaButtons.primary.href}>
            {ctaButtons.primary.label} ↗
          </a>
        </Button>

        {/* Secondary CTA */}
        <Button
          size="lg"
          variant="outline"
          className="
            rounded-full
            border-border
            bg-background/95
            px-5
            text-foreground
            shadow-sm
            hover:border-primary/50
            hover:bg-background
          "
          asChild
        >
          <a
            href={ctaButtons.secondary.href}
            download={ctaButtons.secondary.download}
          >
            {ctaButtons.secondary.label}
          </a>
        </Button>
      </motion.div>

      {/* Avatar Dialog */}
      <DialogPrimitive.Portal>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        >
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm" />
        </motion.div>
        <DialogPrimitive.Content
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setIsAvatarOpen(false);
          }}
          className="fixed inset-0 z-50 flex h-[100dvh] w-screen items-end justify-center overflow-hidden bg-transparent outline-none"
        >
          <DialogTitle className="sr-only">{avatar.dialogTitle}</DialogTitle>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: "easeOut" }}
            onPointerDown={(event) => event.stopPropagation()}
            className="relative flex h-full max-w-full items-end justify-center"
          >
            <div className="absolute bottom-[12%] left-1/2 h-1/3 w-2/3 -translate-x-1/2 rounded-full bg-primary/10 blur-[90px] dark:bg-white/10" />
            <Image
              src={avatar.src}
              alt={avatar.fullAlt}
              width={1024}
              height={1417}
              priority
              className="relative h-auto w-auto max-h-[calc(100dvh-env(safe-area-inset-top)-1rem)] max-w-full object-contain object-bottom"
            />
          </motion.div>

          <DialogPrimitive.Close
            aria-label="Close profile photo"
            className="fixed right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-5 w-5" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="
          absolute
          bottom-6
          left-8
          z-30
          hidden
          items-center
          gap-2
          font-mono
          text-xs
          tracking-wide
          text-muted-foreground
          transition-colors
          hover:text-primary
          xl:flex
        "
      >
        <span>{scrollIndicatorLabel}</span>
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
    </Dialog>
  );
};

export default HeroSection;
