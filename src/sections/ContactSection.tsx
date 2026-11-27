import {useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {PROFILE} from '../data/profile';
import {SectionHeading} from '../components/SectionHeading';
import {Footer} from '../components/Footer';
import {MiniOrigamiButterfly} from '../components/MiniOrigamiButterfly';
import {PortfolioPdfButton} from '../components/PortfolioPdfButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="spread-parchment border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 pt-20 sm:pt-28 pb-28 md:pb-16"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <SectionHeading
          kicker="08 · Contact"
          title="A note, a question, or an interesting idea?"
          headingId="contact-heading"
          annotation="always glad to talk"
        />

        <div className="mt-12 stationery-card card-ivory elevation-2 p-8 sm:p-12 lg:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Invitation & Butterfly Motif */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[clamp(1.125rem,1.35vw,1.3125rem)] leading-[1.82] text-[#352744] max-w-[56ch]">
                I&rsquo;m always happy to connect with people who enjoy building
                things, exchanging ideas, and exploring something new.
              </p>

              <div className="h-[1px] w-full max-w-md bg-[#514064]/20" />

              <div className="flex items-center gap-3.5 text-[#5E478C]">
                <MiniOrigamiButterfly variant="contact" />
                <span
                  style={{fontFamily: 'var(--font-note)'}}
                  className="text-2xl sm:text-[1.65rem]"
                >
                  always open to a thoughtful conversation
                </span>
              </div>

              <div className="pt-2">
                <PortfolioPdfButton variant="secondary" />
              </div>
            </div>

            {/* Right Three Minimal Contact Links */}
            <div className="lg:col-span-5">
              <div className="stationery-card card-lavender elevation-1 p-6 sm:p-8 space-y-5">
                <p className="text-[13px] uppercase tracking-[0.16em] text-[#514064] font-semibold">
                  Direct Channels
                </p>

                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <a
                      href={`mailto:${PROFILE.links.email}`}
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] bg-[#514064] text-white text-[15px] font-medium tracking-[0.03em] hover:bg-[#352744] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
                    >
                      Email Me
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[4px] border border-[#514064]/35 bg-[#FAF7F2] text-[13.5px] font-medium text-[#514064] hover:text-[#352744] hover:border-[#352744] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#334E41]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{PROFILE.links.email}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="h-[1px] w-full bg-[#514064]/15" />

                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] border border-[#514064] bg-[#FAF7F2] text-[15px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
                    >
                      LinkedIn
                    </a>

                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] border border-[#514064] bg-[#FAF7F2] text-[15px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}
