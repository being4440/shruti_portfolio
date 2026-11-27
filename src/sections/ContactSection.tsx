import {FormEvent, useState} from 'react';
import {Check, Copy, Github, Linkedin, Mail, Send} from 'lucide-react';
import {PROFILE} from '../data/profile';
import {SectionHeading} from '../components/SectionHeading';
import {Footer} from '../components/Footer';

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
      className="spread-parchment border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 pt-20 sm:pt-24 pb-28 md:pb-14"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          kicker="08 · Contact"
          title="Let's Explore Something Together."
          headingId="contact-heading"
          annotation="always glad to talk"
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Closing Message & Direct Links */}
          <div className="lg:col-span-6">
            <p className="text-base sm:text-[17.5px] leading-[1.85] text-[#4A4752] max-w-lg">
              Whether you want to collaborate on a machine learning or backend
              project, talk about CubeSats and geospatial data, play a game of
              chess, or swap sketchbook and origami ideas—feel free to reach out.
            </p>

            {/* Small decorative origami butterfly note line */}
            <div className="mt-6 flex items-center gap-3 text-[#735BA3]">
              <svg viewBox="0 0 80 28" className="w-20 h-7" aria-hidden="true">
                <polygon
                  points="14,14 4,6 3,14 10,22"
                  fill="#C8B6E2"
                  stroke="#1E1D24"
                  strokeWidth="1"
                />
                <polygon
                  points="14,14 24,6 25,14 18,22"
                  fill="#E7C5D3"
                  stroke="#1E1D24"
                  strokeWidth="1"
                />
                <line
                  x1="32"
                  y1="14"
                  x2="74"
                  y2="14"
                  stroke="#3D5A4C"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              </svg>
              <span
                style={{fontFamily: 'var(--font-note)'}}
                className="text-xl"
              >
                send a note across the board
              </span>
            </div>

            <div className="mt-7 space-y-4 pt-6 border-t border-[#1E1D24]/15 max-w-md">
              <div className="flex items-center justify-between gap-4 py-1">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="inline-flex items-center gap-2.5 text-base text-[#1E1D24] hover:text-[#735BA3] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#735BA3] shrink-0" />
                  <span className="truncate">{PROFILE.links.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#1E1D24]/35 text-xs font-medium uppercase tracking-[0.1em] text-[#1E1D24] hover:bg-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3D5A4C]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-base">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#1E1D24] hover:text-[#735BA3] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#735BA3]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#1E1D24] hover:text-[#735BA3] transition-colors"
                >
                  <Github className="w-4 h-4 text-[#735BA3]" />
                  <span>GitHub</span>
                </a>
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
              <div className="flex items-center justify-between pb-4 border-b border-[#514064]/15">
                <span className="text-xs uppercase tracking-[0.18em] text-[#3D5A4C] font-semibold">
                  Postcard Note
                </span>
                <span
                  style={{fontFamily: 'var(--font-note)'}}
                  className="text-lg text-[#735BA3]"
                >
                  mumbai · vesit
                </span>
              </div>

              {sent ? (
                <div className="py-10 space-y-4">
                  <p className="font-serif text-3xl text-[#514064]">
                    Thank you, {senderName}.
                  </p>
                  <p className="text-base leading-relaxed text-[#4A4752]">
                    Your note is ready. Open it in your mail application to send
                    directly to{' '}
                    <span className="text-[#1E1D24] font-medium">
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
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#514064] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#3F3150] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-medium uppercase tracking-[0.12em] text-[#4A4752] hover:text-[#1E1D24] cursor-pointer"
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
                        className="block text-xs uppercase tracking-[0.14em] text-[#4A4752] font-medium mb-1.5"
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
                        className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#FAF7F2] border border-[#514064]/20 text-base text-[#1E1D24] placeholder:text-[#6E6A75]/70 focus:outline-none focus:border-[#735BA3]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-[0.14em] text-[#4A4752] font-medium mb-1.5"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#FAF7F2] border border-[#514064]/20 text-base text-[#1E1D24] placeholder:text-[#6E6A75]/70 focus:outline-none focus:border-[#735BA3]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-[0.14em] text-[#4A4752] font-medium mb-1.5"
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
                      className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#FAF7F2] border border-[#514064]/20 text-base text-[#1E1D24] placeholder:text-[#6E6A75]/70 focus:outline-none focus:border-[#735BA3] resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#514064] text-white text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#3F3150] transition-colors cursor-pointer"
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
