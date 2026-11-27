import {FormEvent, useState} from 'react';
import {Check, Copy, Github, Linkedin, Mail, Send} from 'lucide-react';
import {PROFILE} from '../data/profile';
import {SectionHeading} from '../components/SectionHeading';
import {Footer} from '../components/Footer';
import {MiniOrigamiButterfly} from '../components/MiniOrigamiButterfly';
import {PortfolioPdfButton} from '../components/PortfolioPdfButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSent(true);
  };

  const handleReset = () => {
    setSenderName('');
    setSenderEmail('');
    setMessage('');
    setSent(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="spread-parchment border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 pt-20 sm:pt-24 pb-28 md:pb-14"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker="08 · Contact"
          title="Let's Explore Something Together."
          headingId="contact-heading"
          annotation="always glad to talk"
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Closing Message, Portfolio PDF Export & Direct Links */}
          <div className="lg:col-span-6">
            <p className="text-[clamp(1.0625rem,1.15vw,1.1875rem)] leading-[1.82] text-[#352744] max-w-xl">
              Whether you want to collaborate on a machine learning or backend
              project, talk about CubeSats and geospatial data, play a game of
              chess, or swap sketchbook and origami ideas—feel free to reach out.
            </p>

            {/* Viewport-aware mini origami butterfly note line */}
            <div className="mt-6 flex items-center gap-3 text-[#5E478C]">
              <MiniOrigamiButterfly variant="contact" />
              <span
                style={{fontFamily: 'var(--font-note)'}}
                className="text-2xl"
              >
                send a note across the board
              </span>
            </div>

            <div className="mt-7 space-y-5 pt-6 border-t border-[#352744]/20 max-w-lg">
              <div className="flex items-center justify-between gap-4 py-1">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="inline-flex items-center gap-2.5 text-[clamp(1rem,1.1vw,1.125rem)] font-medium text-[#352744] hover:text-[#5E478C] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#5E478C] shrink-0" />
                  <span className="truncate">{PROFILE.links.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#514064]/45 text-[14px] font-medium text-[#352744] hover:bg-[#FFFFFF] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#352744]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#334E41]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-[clamp(1rem,1.08vw,1.125rem)] font-medium">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#352744] hover:text-[#5E478C] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#5E478C]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#352744] hover:text-[#5E478C] transition-colors"
                >
                  <Github className="w-4 h-4 text-[#5E478C]" />
                  <span>GitHub</span>
                </a>
              </div>

              {/* Complete Portfolio PDF Download CTA */}
              <div className="pt-4 border-t border-[#352744]/15 space-y-2.5">
                <PortfolioPdfButton variant="primary" />
                <p className="text-[13.5px] sm:text-[14px] text-[#514064] leading-relaxed">
                  Exports a typeset A4 edition of the complete portfolio with
                  the fully unfolded origami butterfly and clickable project
                  links.
                </p>
              </div>
            </div>
          </div>

          {/* Right Postcard Note Form */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2.5 stationery-card card-blush elevation-1 rotate-[1.1deg] pointer-events-none"
            />
            <div className="relative stationery-card card-ivory elevation-2 p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#514064]/20">
                <span className="text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-[#334E41] font-semibold">
                  Postcard Note
                </span>
                <span
                  style={{fontFamily: 'var(--font-note)'}}
                  className="text-xl text-[#5E478C]"
                >
                  mumbai · vesit
                </span>
              </div>

              {sent ? (
                <div className="py-10 space-y-4">
                  <p className="font-serif text-3xl font-semibold text-[#352744]">
                    Thank you, {senderName}.
                  </p>
                  <p className="text-[clamp(1.0625rem,1.12vw,1.125rem)] leading-relaxed text-[#514064]">
                    Your note is ready. Open it in your mail application to send
                    directly to{' '}
                    <span className="text-[#352744] font-medium">
                      {PROFILE.links.email}
                    </span>
                    .
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${PROFILE.links.email}?subject=${encodeURIComponent(
                        `Portfolio Note from ${senderName}`,
                      )}&body=${encodeURIComponent(
                        `${message}\n\n— ${senderName}${senderEmail ? ` (${senderEmail})` : ''}`,
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#514064] text-white text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium hover:bg-[#352744] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-[15px] font-medium text-[#514064] hover:text-[#352744] cursor-pointer px-2 py-1"
                    >
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] sm:text-[14px] uppercase tracking-[0.12em] text-[#514064] font-semibold mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#FAF7F2] border border-[#514064]/30 text-[16px] text-[#352744] placeholder:text-[#72627F] focus:outline-none focus:border-[#5E478C]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] sm:text-[14px] uppercase tracking-[0.12em] text-[#514064] font-semibold mb-1.5"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#FAF7F2] border border-[#514064]/30 text-[16px] text-[#352744] placeholder:text-[#72627F] focus:outline-none focus:border-[#5E478C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] sm:text-[14px] uppercase tracking-[0.12em] text-[#514064] font-semibold mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="An idea, a project, a chess match, or a shared curiosity..."
                      className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#FAF7F2] border border-[#514064]/30 text-[16px] text-[#352744] placeholder:text-[#72627F] focus:outline-none focus:border-[#5E478C] resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#514064] text-white text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] hover:bg-[#352744] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Note</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}
