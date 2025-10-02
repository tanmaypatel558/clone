"use client"

import Image from "next/image"
import Link from "next/link"
import { LogoImage } from "@/components/ui/logo-image"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
            <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
                <div className="container mx-auto flex h-16 items-center justify-between px-3 sm:px-4">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                        <Link href="/">
                            <LogoImage
                                src="/images/logo/OnePizza.webp"
                                alt="Pizza Hub Logo"
                                width={100}
                                height={40}
                                className="header-logo hover:scale-105 transition-transform duration-200"
                                priority={true}
                            />
                        </Link>
                    </div>
                    <div className="flex items-center space-x-2 sm:space-x-3">
                        <Link href="/">
                            <Button variant="outline">Home</Button>
                        </Link>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-16 max-w-6xl">
                {/* Hero Section */}
                <div className="text-center mb-20">
                    <h1 className="text-5xl sm:text-6xl font-extrabold text-red-500 mb-6">
                    THE FIRST AND ONLY HALAL PIZZERIA IN THE BAY!
                    </h1>

                </div>



                {/* Timeline Sections */}
                <div className="space-y-16 md:space-y-24">
                    {/* Section 1: Our Founding - Text left, image right */}
                    <section className="relative">
                        <div className="grid grid-cols-2 gap-4 md:gap-12 items-center">
                            <div>
                                <h2 className="text-lg md:text-3xl font-bold text-gray-900 mb-3 md:mb-6">Halal Innovation: The Birth of New York Pizza</h2>
                                <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
                                    Our brand, established in the 1980s, initially served Hayward with halal Pizza during a time when many Afghans were migrating to the US. Facing the challenge of not finding halal options upon arrival, we recognized an opportunity to provide halal pizza, thus launching New York Pizza on Tennyson with a Halal Option.
                                </p>

                            </div>
                            <div>
                                <div className="relative h-64 md:h-96 lg:h-[28rem] rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
                                    <Image
                                        src="/images/AboutUs/about1.jpg"
                                        alt="Our founding store"
                                        fill
                                        sizes="(max-width: 768px) 50vw, 50vw"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: A Slice of New York - Image left, text right */}
                    <section className="relative">
                        <div className="grid grid-cols-2 gap-4 md:gap-12 items-center">
                            <div>
                                <div className="relative h-64 md:h-96 lg:h-[28rem] rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
                                    <Image
                                        src="/images/AboutUs/about4.jpg"
                                        alt="Authentic New York style pizza"
                                        fill
                                        sizes="(max-width: 768px) 50vw, 50vw"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            <div>
                                <h2 className="text-lg md:text-3xl font-bold text-gray-900 mb-3 md:mb-6">Specialty Homemade Pasta</h2>
                                <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
                                    When people think of New York-style pizza, what one dish also comes to mind? Pasta. Pizza Hub is here to deliver the best homemade pasta to your Bay Area home served with Garlic Breadsticks, relying on the freshest and most delicious ingredients we can find to craft an ideal dish for the entire family.
                                    We can also provide pizza catering services, including our robust pastas, to deliver flavor anywhere you go.                                 </p>

                            </div>
                        </div>
                    </section>

                    {/* Section 3: Community at the Core - Text left, image right */}
                    <section className="relative">
                        <div className="grid grid-cols-2 gap-4 md:gap-12 items-center">
                            <div>
                                <h2 className="text-lg md:text-3xl font-bold text-gray-900 mb-3 md:mb-6">Community at the Core</h2>
                                <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
                                    For over a decade, we've been more than just a place to grab a slice — we've been a neighborhood gathering spot. From busy weeknights to weekend celebrations, families, friends, and pizza lovers count on us for consistency, generosity, and a warm welcome.
                                </p>

                            </div>
                            <div>
                                <div className="relative h-64 md:h-96 lg:h-[28rem] rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
                                    <Image
                                        src="/images/AboutUs/about2.jpg"
                                        alt="Community gathering"
                                        fill
                                        sizes="(max-width: 768px) 50vw, 50vw"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 4: Consistency, Quality & Heart - Image left, text right */}
                    <section className="relative">
                        <div className="grid grid-cols-2 gap-4 md:gap-12 items-center">
                            <div>
                                <div className="relative h-64 md:h-96 lg:h-[28rem] rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
                                    <Image
                                        src="/images/AboutUs/about3.jpg"
                                        alt="Quality ingredients"
                                        fill
                                        sizes="(max-width: 768px) 50vw, 50vw"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            <div>
                                <h2 className="text-lg md:text-3xl font-bold text-gray-900 mb-3 md:mb-6">Consistency, Quality & Heart</h2>
                                <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
                                    What sets us apart is our dedication to doing things the right way and only cutting pizzas, not corners. Our pies are big, bold, and bursting with flavor — from the classic cheese and pepperoni to specialty creations crafted with care.
                                </p>

                            </div>
                        </div>
                    </section>

                    {/* Section 5: More Than a Pizzeria - Text left, image right */}
                    <section className="relative">
                        <div className="grid grid-cols-2 gap-4 md:gap-12 items-center">
                            <div>
                                <h2 className="text-lg md:text-3xl font-bold text-gray-900 mb-3 md:mb-6">More Than a Pizzeria</h2>
                                <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
                                    At One Pizza Hub, every pie is made with pride, every customer is treated like family, and every slice carries the taste of authentic New York tradition. We're honored to serve this community and to share our passion for great pizza.
                                </p>

                            </div>
                            <div>
                                <div className="relative h-64 md:h-96 lg:h-[28rem] rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
                                    <Image
                                        src="/images/AboutUs/about5.jpg"
                                        alt="Fresh pizza creation"
                                        fill
                                        sizes="(max-width: 768px) 50vw, 50vw"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 6: Proudly featuring - Centered logo section */}
                    {/* <section className="relative text-center">
                        <div className="flex items-center justify-center gap-4 md:gap-6 mt-[-100px]">
                            <h2 className="text-lg md:text-3xl font-bold text-gray-900">Proudly featuring</h2>
                            <LogoImage
                                src="/images/logo/Aboutlogo.png"
                                alt="About Logo"
                                width={200}
                                height={80}
                                className="hover:scale-105 transition-transform duration-200"
                                priority={true}
                            />
                        </div>
                    </section> */}
                </div>
            </main>
        </div>
    )
}


