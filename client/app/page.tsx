"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Globe2,
  MapPin,
  Search,
  Smartphone,
  ArrowLeft,
  Play,
} from "lucide-react";
import { REGIONS } from "./constants";
import { useProperties } from "./hooks/useProperties";
import PropertyCard from "./components/property-card";
import Skeleton from "./components/skeleton";
import { EmptyState, ErrorState } from "./components/query-state";
import { PropertyCarousel } from "./components/property-carousel";
import Navbar from "./components/navbar";


const showcaseImages = [
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=85",
    alt: "Modern luxury home with landscaped garden",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85",
    alt: "Contemporary home with modern architecture",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=85",
    alt: "Beautiful modern residential property",
  },
];

const stats = [
  { value: "100%", label: "Client satisfaction" },
  { value: "500+", label: "Properties listed" },
  { value: "150+", label: "Happy homeowners" },
  { value: "2,000+", label: "Successful enquiries" },
];


const tabs = [
  { l: "Buy", k: "listing", v: "Sale" },
  { l: "Rent", k: "listing", v: "Rent" },
  { l: "Land", k: "type", v: "Land" },
];
const features = [
  [
    BadgeCheck,
    "Title-checked listings",
    "Every title is searched at the Lands Commission before it earns the verified badge.",
  ],
  [
    MapPin,
    "Ghana Post GPS on every listing",
    "The digital address is on each listing, so viewers and drivers find the exact spot.",
  ],
  [
    Smartphone,
    "Viewing deposits by MoMo",
    "A small refundable deposit keeps agents' time for serious buyers.",
  ],
  [
    Globe2,
    "Built for the diaspora",
    "Ask for documents, a video tour or a trusted site visit from abroad.",
  ],
  [
    CalendarCheck,
    "Request tracking",
    "Each request has a status, so you know when an agent has picked it up.",
  ],
  [
    Search,
    "Honest filters",
    "Filter by region, price, bedrooms and title status, then save the homes you like.",
  ],
] as const;
const steps = [
  ["Search", "Filter by region, price and property type."],
  ["Send a request", "Book a viewing or ask for documents."],
  ["Meet the agent", "Visit in person or by video call."],
  ["Close with confidence", "We check the title before you pay."],
];
const faqs = [
  [
    "What does Title verified mean?",
    "Our team searched the title at the Lands Commission and confirmed the seller's name matches the records.",
  ],
  [
    "Can I buy from abroad?",
    "Yes. Send a request, and an agent will share documents, a video tour and arrange a site visit for you.",
  ],
  [
    "Are rents quoted monthly?",
    "No. Rent is shown per year, because most Ghanaian landlords ask for one to two years in advance.",
  ],
  [
    "How much is a viewing deposit?",
    "A small, refundable amount paid by Mobile Money. It is returned after the viewing.",
  ],
];

export default function Home() {
  const [tab, setTab] = useState(tabs[0]);
  const { data, isLoading, isError, refetch } = useProperties();
  const featured = data?.filter((p) => p.featured);
  const verified = data?.length
    ? Math.round((data.filter((p) => p.verified).length / data.length) * 100)
    : 0;


  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % showcaseImages.length);
  };

  const previousImage = () => {
    setActiveImage(
      (prev) =>
        (prev - 1 + showcaseImages.length) % showcaseImages.length
    );
  };

  return (
    <>
      <>
        <Navbar />
      </>

      <section>
        <div className="relative flex min-h-[680px] flex-col justify-end overflow-hidden bg-neutral-900 sm:min-h-[760px] lg:min-h-[840px]">
          {/* Background Photo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2350&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Modern luxury property in Ghana"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Bottom-Weighted Gradient Scrim so white text pops cleanly */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />

          {/* Main Content Wrapper pinned toward bottom like the reference */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-5 sm:px-6 sm:pb-8 lg:px-8 lg:pb-10">
            {/* Hero Copy Block */}
            <div className="mb-6 sm:mb-8 lg:mb-10">
              {/* Category Pills */}
              {/* <div className="hidden lg:flex flex-wrap gap-2">
                {["House", "Apartment", "Residential"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-neutral-900 shadow-sm sm:px-5 sm:py-2 sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div> */}

              <div className="text-white leading-[20px] tracking-[20px] pt-20">
                DOMORA
              </div>

              {/* Headline + Right-Aligned Subtext */}
              <div className="mt-4 grid gap-4 sm:mt-5 lg:grid-cols-[1.45fr_0.75fr] lg:items-end lg:gap-10">
                <h1 className="max-w-3xl text-3xl leading-[1.06] font-normal tracking-tight text-white drop-shadow-xs sm:text-5xl lg:text-[58px]">
                  Build Your Future, <br className="hidden sm:inline" />
                  One Property at a Time.
                </h1>

                <p className="max-w-sm text-sm leading-relaxed text-white/90 sm:text-base lg:justify-self-end lg:pb-1">
                  Explore verified homes, apartments, and prime land across Ghana—tailored
                  to how you live and invest.
                </p>
              </div>
            </div>

            {/* Floating Search Card */}
            <div className="rounded-[24px] bg-white p-5 shadow-2xl sm:rounded-[28px] sm:p-7 lg:p-9">
              <h2 className="mb-5 text-xl font-medium tracking-tight text-neutral-950 sm:mb-6 sm:text-2xl">
                Find the best place
              </h2>

              <form action="/properties">
                {tab && <input type="hidden" name={tab.k} value={tab.v} />}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                  {/* Looking for */}
                  <div>
                    <label
                      htmlFor="property-search"
                      className="mb-2 block text-xs font-semibold text-neutral-900 sm:text-sm"
                    >
                      Looking for
                    </label>
                    <input
                      id="property-search"
                      name="q"
                      type="text"
                      placeholder="Enter type or area"
                      className="h-12 w-full rounded-xl bg-neutral-100 px-4 text-sm text-neutral-900 placeholder-neutral-400 transition outline-none focus:bg-white focus:ring-2 focus:ring-neutral-900/15 sm:h-14 sm:rounded-2xl sm:px-5"
                    />
                  </div>

                  {/* Price */}
                  <div>
                    <label
                      htmlFor="property-price"
                      className="mb-2 block text-xs font-semibold text-neutral-900 sm:text-sm"
                    >
                      Price
                    </label>
                    <div className="relative">
                      <select
                        id="property-price"
                        name="price"
                        defaultValue=""
                        className="h-12 w-full cursor-pointer appearance-none rounded-xl bg-neutral-100 pr-10 pl-4 text-sm text-neutral-700 transition outline-none focus:bg-white focus:ring-2 focus:ring-neutral-900/15 sm:h-14 sm:rounded-2xl sm:px-5 sm:pr-11"
                      >
                        <option value="">Any price</option>
                        <option value="0-100000">Below GH₵100,000</option>
                        <option value="100000-300000">GH₵100,000 – GH₵300,000</option>
                        <option value="300000-500000">GH₵300,000 – GH₵500,000</option>
                        <option value="500000-1000000">GH₵500,000 – GH₵1,000,000</option>
                        <option value="1000000+">Above GH₵1,000,000</option>
                      </select>
                      <ChevronUpDownIcon />
                    </div>
                  </div>

                  {/* Locations */}
                  <div>
                    <label
                      htmlFor="property-region"
                      className="mb-2 block text-xs font-semibold text-neutral-900 sm:text-sm"
                    >
                      Locations
                    </label>
                    <div className="relative">
                      <select
                        id="property-region"
                        name="region"
                        defaultValue=""
                        className="h-12 w-full cursor-pointer appearance-none rounded-xl bg-neutral-100 pr-10 pl-4 text-sm text-neutral-700 transition outline-none focus:bg-white focus:ring-2 focus:ring-neutral-900/15 sm:h-14 sm:rounded-2xl sm:px-5 sm:pr-11"
                      >
                        <option value="">All locations</option>
                        {REGIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <ChevronUpDownIcon />
                    </div>
                  </div>

                  {/* Number of rooms */}
                  <div>
                    <label
                      htmlFor="property-rooms"
                      className="mb-2 block text-xs font-semibold text-neutral-900 sm:text-sm"
                    >
                      Number of rooms
                    </label>
                    <div className="relative">
                      <select
                        id="property-rooms"
                        name="bedrooms"
                        defaultValue=""
                        className="h-12 w-full cursor-pointer appearance-none rounded-xl bg-neutral-100 pr-10 pl-4 text-sm text-neutral-700 transition outline-none focus:bg-white focus:ring-2 focus:ring-neutral-900/15 sm:h-14 sm:rounded-2xl sm:px-5 sm:pr-11"
                      >
                        <option value="">Any number</option>
                        <option value="1">1 Bedroom</option>
                        <option value="2">2 Bedrooms</option>
                        <option value="3">3 Bedrooms</option>
                        <option value="4">4 Bedrooms</option>
                        <option value="5+">5+ Bedrooms</option>
                      </select>
                      <ChevronUpDownIcon />
                    </div>
                  </div>
                </div>

                {/* Filter Row & Submit Button */}
                <div className="mt-5 flex flex-col gap-4 sm:mt-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-xs font-semibold text-neutral-900 sm:text-sm">
                      Filter:
                    </span>

                    {tabs.map((t) => {
                      const isActive = tab.l === t.l;
                      return (
                        <button
                          type="button"
                          key={t.l}
                          onClick={() => setTab(t)}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:px-5 sm:py-2 sm:text-sm ${isActive
                            ? "border-neutral-900 bg-neutral-900 text-white"
                            : "border-neutral-200 bg-white text-neutral-500 hover:border-neutral-400 hover:text-neutral-900"
                            }`}
                        >
                          {t.l}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition hover:bg-neutral-800 active:scale-[0.99] sm:h-13 sm:w-auto sm:px-9"
                  >
                    Search Properties
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>


      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl font-medium">How it works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t-2 border-black pt-4">
              <p className="text-sm text-neutral-500">Step {i + 1}</p>
              <p className="mt-1 text-lg font-medium">{t}</p>
              <p className="mt-1 text-sm text-neutral-600">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-medium">New on the market</h2>

          <Link
            href="/properties"
            className="flex items-center gap-1 text-sm underline"
          >
            See all properties <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-6 overflow-hidden">
          {isError ? (
            <ErrorState onRetry={() => void refetch()} />
          ) : isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Skeleton n={3} />
            </div>
          ) : featured?.length ? (
            <PropertyCarousel properties={featured} />

          ) : (
            <EmptyState
              title="No featured properties yet"
              description="Browse all current listings to find a place that suits you."
              actionLabel="Browse properties"
              actionHref="/properties"
            />
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-start md:justify-between lg:mb-16">

          <h2 className="max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            Your primary home might
            <br className="hidden sm:block" /> begin to feel left out.
          </h2>

          <Link
            href="/properties"
            className="flex max-w-sm items-center gap-4 text-sm leading-relaxed text-neutral-600 transition hover:text-black"
          >
            <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-full">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&q=80"
                alt="Featured property"
                className="h-full w-full object-cover"
              />

              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-9 items-center justify-center rounded-full bg-white text-black shadow-md">
                  <Play size={15} fill="currentColor" />
                </span>
              </span>
            </div>

            <span>
              Each listing offers unique features, exceptional quality, and
              prime locations.
            </span>
          </Link>
        </div>


        <div className="grid gap-5 lg:grid-cols-[1.9fr_0.9fr_0.9fr]">


          <div className="relative min-h-[320px] overflow-hidden rounded-[28px] sm:min-h-[440px] lg:min-h-[540px]">

            <img
              src={showcaseImages[activeImage].src}
              alt={showcaseImages[activeImage].alt}
              className="absolute inset-0 h-full w-full object-cover transition-all duration-500"
            />


            <div className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-white/95 p-2 shadow-lg backdrop-blur-sm">
              {showcaseImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show property image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`size-12 overflow-hidden rounded-full border-2 transition-all sm:size-14 ${activeImage === index
                    ? "border-black p-0.5"
                    : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                >
                  <img
                    src={image.src}
                    alt=""
                    className="h-full w-full rounded-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>


          <div className="flex min-h-[380px] flex-col items-center justify-center rounded-[28px] bg-neutral-50 px-6 py-12 text-center sm:px-10 lg:min-h-[540px]">

            <h3 className="max-w-xs text-3xl font-medium leading-tight tracking-tight text-neutral-950">
              Big things can happen in small spaces.
            </h3>

            <p className="mt-6 max-w-xs text-base leading-relaxed text-neutral-500">
              With thoughtful design and smart organization, you can maximize
              every inch, making room for creativity.
            </p>

            <Link
              href="/about"
              className="mt-8 rounded-full border border-neutral-200 bg-white px-7 py-3 text-sm font-medium text-neutral-700 transition hover:border-black hover:bg-black hover:text-white"
            >
              Details
            </Link>
          </div>


          <div className="flex flex-col rounded-[28px] bg-neutral-50 p-4 sm:p-6">

            <div className="h-[240px] overflow-hidden rounded-[22px] sm:h-[300px] lg:h-[270px]">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85"
                alt="Modern luxury property"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>

            <p className="mt-7 text-center text-xl font-medium text-neutral-700">
              Pricing starts at{" "}
              <span className="text-neutral-950">$256K</span>
            </p>

            <Link
              href="/properties"
              className="mt-6 inline-flex items-center justify-center gap-3 self-center rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Explore Properties
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>


        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="max-w-xl text-base leading-relaxed text-neutral-500">
            Whether it{`'`}s creating a cozy corner for relaxation or transforming
            a small area into a workspace, discover spaces that inspire you.
          </p>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous property image"
              className="flex size-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition hover:border-black hover:text-black"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next property image"
              className="flex size-12 items-center justify-center rounded-full border border-neutral-400 text-neutral-950 transition hover:bg-black hover:text-white"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>


        <div className="mt-20 grid grid-cols-2 gap-y-10 border-t border-neutral-200 pt-10 lg:mt-28 lg:grid-cols-4 lg:gap-0">

          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col ${index % 2 === 1 ? "lg:border-l" : ""
                } ${index >= 2 ? "border-t border-neutral-200 pt-8 lg:border-t-0 lg:pt-0" : ""
                } ${index > 0 ? "lg:border-l lg:border-neutral-200 lg:pl-10" : ""
                }`}
            >
              <span className="text-4xl font-medium tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
                {stat.value}
              </span>

              <span className="mt-3 text-sm text-neutral-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>



      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 mb-30">
        <h2 className="text-3xl font-medium">Browse by region</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {REGIONS.map((r) => {
            const list = data?.filter((p) => p.region === r) ?? [];
            return (
              <Link
                key={r}
                href={`/properties?region=${encodeURIComponent(r)}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-200"
              >
                {list[0] && (
                  /* eslint-disable-next-line @next/next/no-img-element */ <img
                    src={list[0].images?.[0] ?? ""}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-medium">{r}</p>
                  <p className="text-sm text-white/70">
                    {list.length}{" "}
                    {list.length === 1 ? "property" : "properties"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4">
        {[
          [isError ? "–" : data?.length ?? "…", "Active listings"],
          [isError ? "–" : isLoading ? "…" : `${verified}%`, "Titles verified"],
          [isError ? "–" : isLoading ? "…" : new Set(data?.map((p) => p.region)).size, "Regions covered"],
          ["24 hrs", "Typical agent reply"],
        ].map(([v, l]) => (
          <div key={l}>
            <p className="text-3xl font-semibold">{v}</p>
            <p className="text-sm text-neutral-500">{l}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <h2 className="max-w-lg text-3xl font-medium">
          Buying property in Ghana should not feel risky
        </h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, t, d]) => (
            <div key={t} className="bg-white p-6">
              <Icon size={22} />
              <h3 className="mt-4 font-medium">{t}</h3>
              <p className="mt-2 text-sm text-neutral-600">{d}</p>
            </div>
          ))}
        </div>
      </section>




      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-medium">More listings</h2>
          <Link
            href="/properties"
            className="flex items-center gap-1 text-sm underline"
          >
            See all properties <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isError ? (
            <div className="sm:col-span-2 lg:col-span-3"><ErrorState onRetry={() => void refetch()} /></div>
          ) : isLoading ? (
            <Skeleton n={3} />
          ) : featured?.length ? (
            featured.map((p) => <PropertyCard key={p.id} p={p} />)
          ) : (
            <div className="sm:col-span-2 lg:col-span-3">
              <EmptyState title="No featured properties yet" description="Browse all current listings to find a place that suits you." actionLabel="Browse properties" actionHref="/properties" />
            </div>
          )}
        </div>
      </section>




      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="rounded-3xl bg-black p-8 text-white sm:p-14">
          <h2 className="max-w-xl text-3xl font-medium sm:text-4xl">
            Living abroad and building at home?
          </h2>
          <p className="mt-3 max-w-lg text-white/70">
            Tell us what you want. We send documents and a video tour, and an
            agent you can trust walks the site for you.
          </p>
          <Link
            href="/properties"
            className="mt-6 inline-flex rounded-md bg-white px-5 py-3 text-sm font-medium text-black"
          >
            Start with a search
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-medium">Questions buyers ask</h2>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="cursor-pointer list-none font-medium">
                {q}
              </summary>
              <p className="mt-2 max-w-xl text-sm text-neutral-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}


function ChevronUpDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-neutral-600"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M10 3a.75.75 0 01.55.24l3.25 3.5a.75.75 0 11-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 01-1.1-1.02l3.25-3.5A.75.75 0 0110 3zm-3.76 9.2a.75.75 0 011.06.04l2.7 2.908 2.7-2.908a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 01.04-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}