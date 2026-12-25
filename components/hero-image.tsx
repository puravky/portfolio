import Image from "next/image";

export function HeroImage() {
  return (
    <div className="hero-stage">
      <section className="image-hero" aria-label="A visual introduction to the digital crib">
        <Image
          className="hero-photo"
          src="/header.webp"
          alt="A vintage computer in a sunlit hillside meadow"
          fill
          priority
          sizes="(max-width: 760px) calc(80vw - 22.4px), (max-width: 1000px) calc(80vw - 32px), 768px"
        />
        <svg className="fairy-lights" viewBox="0 0 210 46" aria-hidden="true">
          <path d="M0 4 Q54 54 105 8 Q160 44 210 -4" fill="none" stroke="#203930" strokeWidth="2" />
          {[[12,14],[33,25],[57,30],[81,24],[100,12],[121,16],[144,22],[167,20],[189,12],[205,1]].map(([x,y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M0 -1v5" stroke="#203930" strokeWidth="3" />
              <ellipse cy="7" rx="2.5" ry="4" />
            </g>
          ))}
        </svg>
      </section>
      <svg className="snow-cap" viewBox="0 0 768 18" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#eaf6ff" d="M2 16Q4 5 18 6Q32 0 50 4T86 6Q98 2 119 5T172 8Q140 12 107 10T58 11Q46 10 42 13T34 12Q16 9 2 16M503 8Q540 8 561 5T603 5Q613 6 633 3T684 5Q719 0 733 5Q763 4 766 16Q743 9 721 11T666 10Q651 9 646 14T638 12Q628 9 606 11T503 8" />
      </svg>
    </div>
  );
}
