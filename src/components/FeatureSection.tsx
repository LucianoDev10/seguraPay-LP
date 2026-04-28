import { ReactNode } from 'react';

interface FeatureSectionProps {
  label: string;
  title: string;
  description: string;
  ctaText?: string;
  illustration: ReactNode;
  reversed?: boolean;
  bg?: string;
}

export default function FeatureSection({
  label,
  title,
  description,
  ctaText = 'Saiba mais',
  illustration,
  reversed = false,
  bg = '#ffffff',
}: FeatureSectionProps) {
  return (
    <section style={{ backgroundColor: bg }} className="py-20">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10">
        <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>

          {/* Text */}
          <div className="flex-1 reveal">
            <h2 style={{ fontSize: 'clamp(28px, 2.5vw, 39px)', fontWeight: 400, color: '#2949CE', lineHeight: 1.2 }} className="mb-5">
              {title}
            </h2>
            <p style={{ fontSize: '18px', color: '#465070', lineHeight: 1.75 }} className="max-w-[480px] mb-8">
              {description}
            </p>
            <a
              href="#"
              style={{ backgroundColor: '#2949CE', fontSize: '18px', fontWeight: 700 }}
              className="inline-flex items-center justify-center gap-2 text-white px-10 py-4 rounded-lg hover:opacity-90 transition-opacity max-w-[380px] w-full sm:w-auto"
            >
              {ctaText} →
            </a>
          </div>

          {/* Illustration */}
          <div className="flex-1 flex justify-center reveal">
            {illustration}
          </div>
        </div>
      </div>
    </section>
  );
}
