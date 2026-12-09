"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";

const features = [
  {
    number: "01",
    icon: "✳",
    title: "Plan with clarity",
    description:
      "Bring all your projects, ideas and priorities into one beautifully organised space.",
    tone: "sage" as const,
  },
  {
    number: "02",
    icon: "✿",
    title: "Create together",
    description:
      "Collaborate effortlessly, share ideas and keep everyone moving in the same direction.",
    tone: "peach" as const,
  },
  {
    number: "03",
    icon: "↗",
    title: "Grow with purpose",
    description:
      "Understand your progress through meaningful insights and simple analytics.",
    tone: "stone" as const,
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const navigation = [
    ["About", "#about"],
    ["Features", "#features"],
    ["Showcase", "#showcase"],
    ["Pricing", "#pricing"],
  ];

  return (
    <main className="min-h-screen bg-[#FAF9F5] text-[#344536]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-[#E7E6DC] bg-[#FAF9F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="text-2xl font-black tracking-tight">
            boldspace<span className="text-[#A8B89A]">.</span>
          </a>

          <div className="hidden items-center gap-10 text-sm font-medium md:flex">
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="transition hover:text-[#A8B89A]"
              >
                {label}
              </a>
            ))}
          </div>

          <Button
            onClick={() => setModalOpen(true)}
            className="hidden md:inline-flex"
          >
            Get Started
          </Button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="text-2xl md:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-[#E7E6DC] bg-[#FAF9F5] px-6 py-6 font-medium md:hidden">
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}

            <Button
              onClick={() => {
                setMenuOpen(false);
                setModalOpen(true);
              }}
              className="w-full"
            >
              Get started ↗
            </Button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="about"
        className="relative overflow-hidden px-6 py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9E0D1] bg-[#EEF1E8] px-4 py-2 text-xs font-semibold tracking-wider text-[#62765D]">
              ✳ A BETTER WAY TO WORK
            </span>

            <h1 className="mt-8 text-6xl font-medium leading-[1.08] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              Make room
              <br />
              for your
              <br />
              <span className="font-serif italic text-[#8B9E7D]">
                big ideas.
              </span>
            </h1>

            <p className="mt-8 max-w-md text-base leading-8 text-[#777B6E]">
              A thoughtful workspace for people who dream,
              create and build. Bring your ideas together
              and make meaningful progress every day.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Button
                onClick={() => setModalOpen(true)}
                className="px-8 py-4 shadow-sm hover:-translate-y-1 hover:bg-[#526A50]"
              >
                Explore workspace ↗
              </Button>

              <a
                href="#features"
                className="rounded-full border border-[#DADDD2] px-8 py-4 text-sm font-semibold transition hover:bg-[#EEF1E8]"
              >
                Discover more
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FAF9F5] bg-[#D8B7A8] text-xs">
                  A
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FAF9F5] bg-[#B6C4A8] text-xs">
                  S
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FAF9F5] bg-[#E8D6A8] text-xs">
                  M
                </div>
              </div>

              <p className="text-xs text-[#777B6E]">
                Designed for thoughtful creators.
              </p>
            </div>
          </div>

          {/* DASHBOARD VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#EAD8CD] blur-3xl" />

            <div className="relative rotate-1 rounded-[2rem] border border-[#E8E6DC] bg-white p-5 shadow-[0_25px_70px_rgba(52,69,54,0.10)] sm:p-8">

              <div className="flex items-center justify-between border-b border-[#ECEBE5] pb-5">
                <div>
                  <p className="text-lg font-bold">Your workspace</p>
                  <p className="mt-1 text-xs text-[#99998D]">
                    Monday, December 09
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9EEDC]">
                  ✳
                </div>
              </div>

              <div className="mt-7">
                <p className="text-xs font-medium uppercase tracking-widest text-[#99998D]">
                  Your progress
                </p>

                <div className="mt-3 flex items-end justify-between">
                  <h2 className="text-5xl font-medium tracking-tight">
                    78%
                  </h2>

                  <Badge variant="sage">↗ On track</Badge>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#F0F0E9]">
                  <div className="h-full w-[78%] rounded-full bg-[#A8B89A]" />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#EEF1E8] p-5">
                  <span className="text-xl">✿</span>
                  <p className="mt-5 text-3xl font-semibold">12</p>
                  <p className="mt-1 text-xs text-[#777B6E]">
                    Active projects
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5E9E2] p-5">
                  <span className="text-xl">♡</span>
                  <p className="mt-5 text-3xl font-semibold">08</p>
                  <p className="mt-1 text-xs text-[#777B6E]">
                    Completed tasks
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#ECEBE5] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Recent projects</p>
                  <span className="text-xs text-[#8B9E7D]">
                    View all ↗
                  </span>
                </div>

                {[
                  ["Brand identity", "bg-[#B7C6A8]", "85%"],
                  ["Website design", "bg-[#E5BDAE]", "60%"],
                  ["Content strategy", "bg-[#D9CBA4]", "40%"],
                ].map(([name, color, progress]) => (
                  <div key={name} className="mt-5 flex items-center gap-3">
                    <div className={`h-9 w-9 rounded-xl ${color}`} />

                    <div className="flex-1">
                      <p className="text-xs font-semibold">{name}</p>

                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#F0F0E9]">
                        <div
                          className={`h-full rounded-full ${color}`}
                          style={{ width: progress }}
                        />
                      </div>
                    </div>

                    <span className="text-xs text-[#888A7F]">
                      {progress}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 hidden rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-lg sm:block">
              <p className="font-serif text-2xl italic text-[#8B9E7D]">
                Dream.
              </p>
              <p className="text-xs text-[#777B6E]">
                Plan. Create. Repeat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-[#E7E6DC] bg-[#EEF1E8] px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">

          <span className="text-xs font-semibold tracking-[0.2em] text-[#829477]">
            A LITTLE MORE INTENTION
          </span>

          <h2 className="mt-6 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Your ideas deserve
            <span className="font-serif italic text-[#8B9E7D]">
              {" "}a beautiful place
            </span>
            to grow.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#777B6E]">
            Good things happen when creativity meets organisation.
            BOLDSPACE brings your everyday workflow into one
            calm, connected experience.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#829477]">
              THOUGHTFULLY DESIGNED
            </span>

            <h2 className="mt-5 text-5xl font-medium tracking-tight">
              Everything in
              <br />
              <span className="font-serif italic text-[#8B9E7D]">
                its right place.
              </span>
            </h2>
          </div>

          <p className="max-w-sm leading-7 text-[#777B6E]">
            Less time organising your work. More time bringing
            your best ideas to life.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">

          {features.map((feature) => (
            <Card
              key={feature.number}
              tone={feature.tone}
              padding="large"
              className="!rounded-[1.75rem] hover:-translate-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-widest text-[#777B6E]">
                  {feature.number}
                </span>

                <span className="text-3xl text-[#819476]">
                  {feature.icon}
                </span>
              </div>

              <h3 className="mt-14 text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#777B6E]">
                {feature.description}
              </p>

              <div className="mt-8 text-xl">↗</div>
            </Card>
          ))}

        </div>
      </section>

      {/* COMPONENT SHOWCASE */}
      <section
        id="showcase"
        className="border-y border-[#E7E6DC] bg-[#F1EFE8] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#829477]">
              THE LITTLE DETAILS
            </span>

            <h2 className="mt-5 text-5xl font-medium tracking-tight">
              A collection of
              <br />
              <span className="font-serif italic text-[#8B9E7D]">
                thoughtful elements.
              </span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">

            <Card padding="large">
              <h3 className="font-semibold">Buttons</h3>

              <p className="mt-2 text-sm text-[#888A7F]">
                Simple actions, beautifully presented.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button onClick={() => setModalOpen(true)}>
                  Primary action ↗
                </Button>

                <Button variant="outline">
                  Secondary
                </Button>
              </div>
            </Card>

            <Card padding="large">
              <h3 className="font-semibold">Status badges</h3>

              <p className="mt-2 text-sm text-[#888A7F]">
                Small details that keep everything clear.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Badge variant="sage">● Active</Badge>
                <Badge variant="peach">● Pending</Badge>
                <Badge variant="rose">● Completed</Badge>
              </div>
            </Card>

            <Card padding="large" className="md:col-span-2">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                <div>
                  <h3 className="text-xl font-semibold">
                    Interactive modal
                  </h3>

                  <p className="mt-2 text-sm text-[#888A7F]">
                    A little interaction makes the experience better.
                  </p>
                </div>

                <Button
                  variant="secondary"
                  onClick={() => setModalOpen(true)}
                >
                  Open modal ↗
                </Button>
              </div>
            </Card>

          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">

        <div className="text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#829477]">
            SIMPLE AND TRANSPARENT
          </span>

          <h2 className="mt-5 text-5xl font-medium tracking-tight">
            Find your
            <span className="font-serif italic text-[#8B9E7D]">
              {" "}flow.
            </span>
          </h2>

          <p className="mt-5 text-sm text-[#777B6E]">
            Choose a plan that feels right for your journey.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-7 md:grid-cols-2">

          <Card padding="large">
            <span className="text-sm font-semibold">Essential</span>

            <h3 className="mt-5 text-5xl font-medium">Free</h3>

            <p className="mt-3 text-sm text-[#888A7F]">
              For starting something wonderful.
            </p>

            <ul className="mt-9 space-y-4 text-sm">
              <li>✓ Basic project management</li>
              <li>✓ Essential analytics</li>
              <li>✓ Up to 3 projects</li>
              <li>✓ Personal workspace</li>
            </ul>

            <Button
              variant="outline"
              onClick={() => setModalOpen(true)}
              className="mt-10 w-full"
            >
              Get started
            </Button>
          </Card>

          <Card tone="soft" padding="large" className="!border-[#A8B89A]">
            <span className="inline-block rounded-full bg-[#DCE6D3] px-3 py-1 text-xs font-semibold text-[#62765D]">
              MOST POPULAR
            </span>

            <h3 className="mt-5 text-sm font-semibold">
              Professional
            </h3>

            <p className="mt-4 text-5xl font-medium">
              $19<span className="text-base"> / month</span>
            </p>

            <p className="mt-3 text-sm text-[#777B6E]">
              For people ready to grow.
            </p>

            <ul className="mt-9 space-y-4 text-sm">
              <li>✓ Unlimited projects</li>
              <li>✓ Advanced analytics</li>
              <li>✓ Team collaboration</li>
              <li>✓ Priority support</li>
            </ul>

            <Button
              onClick={() => setModalOpen(true)}
              className="mt-10 w-full"
            >
              Choose professional ↗
            </Button>
          </Card>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#344536] px-6 py-14 text-white">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-8 md:flex-row">

            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                boldspace.
              </h2>

              <p className="mt-3 text-sm text-[#D4DDCE]">
                Make space for what matters.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 text-sm text-[#E5EADF]">
              <a href="#about" className="hover:text-[#A8B89A]">
                About
              </a>

              <a href="#features" className="hover:text-[#A8B89A]">
                Features
              </a>

              <a href="#showcase" className="hover:text-[#A8B89A]">
                Showcase
              </a>

              <a href="#pricing" className="hover:text-[#A8B89A]">
                Pricing
              </a>
            </div>
          </div>

          <div className="mt-12 border-t border-[#60705E] pt-6 text-xs text-[#D4DDCE]">
            © 2026 BOLDSPACE. Made for meaningful work.
          </div>
        </div>
      </footer>

      {/* REUSABLE MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          <>
            Welcome to your
            <span className="font-serif italic text-[#8B9E7D]">
              {" "}new space.
            </span>
          </>
        }
      >
        <p className="mt-4 text-sm leading-7 text-[#777B6E]">
          A little more clarity, a little more creativity
          and a whole lot of possibility. Your journey
          starts here.
        </p>

        <Button
          onClick={() => setModalOpen(false)}
          className="mt-8 w-full py-4"
        >
          Sounds lovely ♡
        </Button>
      </Modal>

    </main>
  );
}