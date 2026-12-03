import React, { useState } from 'react';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';

const DEMO_TESTIMONIALS = [
  {
    id: 1,
    name: 'Jaswant Yadav',
    meta: '1 month ago · Founder, Luxe Real Estates',
    quote:
      'Luxe Real Estates brought verified property listings, multi-filter search, buyer inquiries, and visit scheduling into one structured marketplace. Our buyers and sellers now connect faster with complete trust.',
    image: '/images/real_estate_client.jpg',
    alt: 'Jaswant Yadav real estate client story'
  },
  {
    id: 2,
    name: 'Bednath Gautam',
    meta: '5 months ago · Founder, Retail & Distribution',
    quote:
      'Replacing our paper registers and disconnected Excel sheets with Khata AI completely transformed how we track sales, inventory, and expenses. Monthly reporting now takes minutes instead of days.',
    image: '/images/khata_ai_client.jpg',
    alt: 'Khata AI client story'
  }

];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? DEMO_TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === DEMO_TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const visiblePair = [
    DEMO_TESTIMONIALS[activeIndex],
    DEMO_TESTIMONIALS[(activeIndex + 1) % DEMO_TESTIMONIALS.length]
  ];

  return (
    <section id="client-testimonials" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-black/[0.06]">
      <div className="w-full px-6 sm:px-10 lg:px-16">

        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">


          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-normal tracking-tight text-[#1A1A1A] leading-tight mb-3">
            What Our Clients Say
          </h2>

          <p className="text-sm sm:text-[15px] text-[#666666] leading-relaxed">
            Real stories from teams who worked with QuBit to streamline operations, eliminate manual bottlenecks, and build a more scalable future.
          </p>
        </div>

        {/* 2 Client Cards at a Time */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {visiblePair.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-8 items-center p-6 sm:p-8 rounded-3xl bg-[#FAFAFA] border border-black/[0.05]"
            >
              {/* Left Portrait Card with Layered Depth */}
              <div className="sm:col-span-5">
                <div className="relative mx-auto max-w-[240px] sm:max-w-none">
                  <div className="absolute -bottom-2 inset-x-2.5 h-5 rounded-b-3xl bg-[#E5E7EB] border border-black/[0.05]" />
                  <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-[#E5E7EB] border border-black/[0.06] shadow-[0_14px_32px_rgba(0,0,0,0.08)]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Right Quote & Author */}
              <div className="sm:col-span-7 flex flex-col justify-between">
                <div>
                  {/* 5 Gold Stars */}
                  <div className="flex items-center gap-1 mb-3.5" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm sm:text-[15px] text-[#222222] leading-relaxed mb-5">
                    {item.quote}
                  </p>
                </div>

                {/* Author with Vertical Green Accent Bar */}
                <div className="border-l-2 border-[#84B84D] pl-3.5">
                  <div className="text-base font-medium text-[#111111] leading-snug">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#777777] mt-0.5">
                    {item.meta}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Controls: Arrows & Indicator Dots */}
        <div className="mt-10 flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-9 h-9 rounded-full bg-[#A3B18A] hover:bg-[#8E9E74] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-9 h-9 rounded-full bg-[#2D3B1E] hover:bg-[#1E2914] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="px-3 py-1.5 rounded-full bg-[#EDF2E7] flex items-center gap-1.5">
            {DEMO_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show starting from testimonial ${idx + 1}`}
                className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${activeIndex === idx ? 'bg-[#2D3B1E]' : 'bg-[#B5C4A1] hover:bg-[#8E9E74]'
                  }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
