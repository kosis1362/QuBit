import React, { useState, useEffect } from 'react';

const HOVER_SLIDE_INTERVAL_MS = 4500;

const WHO_WE_ARE_IMAGES = [
  {
    id: 'solve-smarter',
    src: '/images/who_we_are_new_1.png',
    alt: 'Solve smarter and grow faster'
  },
  {
    id: 'transform-work',
    src: '/images/who_we_are_new_2.png',
    alt: 'Transform the way you work'
  },
  {
    id: 'complexity-clarity',
    src: '/images/who_we_are_new_3.png',
    alt: 'Turning complexity into Clarity'
  },
  {
    id: 'businesses-better',
    src: '/images/who_we_are_new_4.png',
    alt: 'Making businesses work better'
  }
];

export default function AboutUsSection() {
  const [isHovered, setIsHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const whoWeAreData = {
    eyebrow: 'WHO WE ARE',
    title: 'Where we reimagine Business with Digital Possibilities',
    description:
      "We help businesses rethink what's possible through intelligent technology, AI-powered automation, and custom digital solutions. Turning real-world challenges into smarter ways of working, new opportunities, and sustainable growth.",
    links: [
      { label: 'Explore Our Solutions', href: '#solutions' },
      { label: 'Contact Us', href: '#contact' }
    ],
    cardTitle: 'We are QuBit'
  };

  useEffect(() => {
    if (!isHovered) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % WHO_WE_ARE_IMAGES.length);
    }, HOVER_SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <section
      id="About Us"
      className="w-full bg-white text-[#121212] pt-8 pb-16 lg:pt-10 lg:pb-24 overflow-hidden border-b border-black/[0.06]"
    >
      <div id="who-we-are" />
      <div id="about-us" />

      {/* FULL-WIDTH HORIZONTAL CONTAINER */}
      <div className="w-full px-6 sm:px-12 lg:px-20 xl:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Narrative & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="mb-4">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-[#737373] font-mono">
                  {whoWeAreData.eyebrow}
                </span>
                <div className="h-[2px] w-6 bg-[#FF462D] mt-1" />
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-medium tracking-tight text-[#121212] leading-[1.14] mb-6">
                {whoWeAreData.title}
              </h2>

              <p className="text-[15px] sm:text-base text-[#555555] leading-relaxed mb-12 max-w-xl font-normal">
                {whoWeAreData.description}
              </p>
            </div>

            {/* Bottom Links Row */}
            <div className="pt-6 border-t border-black/[0.08] flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-[#121212]">
              {whoWeAreData.links.map((link, idx) => (
                <React.Fragment key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-[#FF462D] transition-colors py-1 flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                  </a>
                  {idx < whoWeAreData.links.length - 1 && (
                    <span className="text-black/25">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Column: "We are QuBit" at Rest -> Simple Smooth Image Slideshow on Hover */}
          <div className="lg:col-span-7">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => {
                setIsHovered(false);
                setCurrentSlide(0);
              }}
              className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] rounded-none sm:rounded-sm overflow-hidden shadow-sm select-none bg-[#FF462D]"
            >
              {/* New 50:50 Split Images (Fade in & cycle smoothly on hover) */}
              {WHO_WE_ARE_IMAGES.map((img, idx) => {
                const isCurrent = isHovered && currentSlide === idx;
                return (
                  <img
                    key={img.id}
                    src={img.src}
                    alt={img.alt}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-[1500ms] ease-in-out ${
                      isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {/* Initial "We are QuBit" Red Card (Fades out slowly when hovered) */}
              <div
                className={`absolute inset-0 bg-[#FF462D] flex items-center justify-center p-6 text-center z-20 pointer-events-none transition-opacity duration-[1500ms] ease-in-out ${
                  isHovered ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <h3 className="text-4xl sm:text-6xl lg:text-7xl font-normal text-white tracking-tight drop-shadow-sm">
                  {whoWeAreData.cardTitle}
                </h3>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
