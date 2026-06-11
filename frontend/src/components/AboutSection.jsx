import { portfolioData } from '../data/mock';

const AboutSection = () => {
  const { aboutMe } = portfolioData;

  return (
    <section
      id="about"
      data-testid="about-me-section"
      className="py-20 md:py-28 scroll-reveal opacity-0"
    >
      <div className="container mx-auto px-6">
        {/* Section eyebrow */}
        <div
          data-testid="about-me-eyebrow"
          className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-xs font-semibold uppercase tracking-[0.18em] mb-6"
        >
          About Me
        </div>

        {/* Headline */}
        <h2
          data-testid="about-me-headline"
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-12 md:mb-16 max-w-4xl"
        >
          {aboutMe.headline}
        </h2>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Photograph */}
          <div className="lg:col-span-5">
            <div
              data-testid="about-me-photo-wrapper"
              className="relative w-full max-w-md mx-auto lg:mx-0"
            >
              <div className="absolute -inset-3 bg-accent/15 rounded-3xl -z-10 blur-sm" />
              <div className="aspect-[4/5] rounded-3xl overflow-hidden photo-zoom shadow-2xl border border-border/60">
                <img
                  data-testid="about-me-photo"
                  src={aboutMe.image}
                  alt="Sanika Chandrakar"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 font-display text-lg italic text-muted-foreground text-center lg:text-left">
                Sanika Chandrakar · Chhattisgarh
              </div>
            </div>
          </div>

          {/* Bio + What I bring */}
          <div className="lg:col-span-7 space-y-6">
            {aboutMe.bio.map((paragraph, idx) => (
              <p
                key={idx}
                data-testid={`about-me-bio-${idx}`}
                className="text-lg text-muted-foreground leading-relaxed font-body"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-6">
              <h3
                data-testid="about-me-bring-heading"
                className="font-display text-2xl md:text-3xl font-semibold mb-5 text-foreground"
              >
                What I bring to the table
              </h3>
              <ul
                data-testid="about-me-bring-list"
                className="space-y-3"
              >
                {aboutMe.bring.map((item, idx) => (
                  <li
                    key={idx}
                    data-testid={`about-me-bring-item-${idx}`}
                    className="flex items-start gap-3 text-base md:text-lg text-foreground font-body"
                  >
                    <span className="mt-2 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
