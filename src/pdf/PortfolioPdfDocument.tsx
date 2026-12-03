import {
  Document,
  Font,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import {ABOUT_CONTENT, PROFILE} from '../data/profile';
import {WORK_EXPERIENCE} from '../data/experience';
import {SKILL_CATEGORIES, SKILLS_SECTION_META} from '../data/skills';
import {PROJECTS} from '../data/projects';
import {
  CERTIFICATE_ARCHIVE,
  EXPANDED_ACHIEVEMENTS_AND_CERTIFICATES,
  MAJOR_RECOGNITIONS,
  SELECTED_CERTIFICATIONS,
} from '../data/achievements';
import {LEADERSHIP_ENTRIES, LEADERSHIP_INTRO} from '../data/leadership';
import {EXPLORING_ENTRIES} from '../data/exploring';
import {MAKING_OF_ME_CHAPTERS} from '../data/timeline';
import {PdfOrigamiButterfly} from './PdfOrigamiButterfly';

let fontsRegistered = false;

export function registerPortfolioPdfFonts(origin: string) {
  if (fontsRegistered) return;
  fontsRegistered = true;

  Font.register({
    family: 'CormorantGaramond',
    fonts: [
      {
        src: `${origin}/fonts/CormorantGaramond-400-normal.ttf`,
        fontWeight: 400,
        fontStyle: 'normal',
      },
      {
        src: `${origin}/fonts/CormorantGaramond-600-normal.ttf`,
        fontWeight: 600,
        fontStyle: 'normal',
      },
      {
        src: `${origin}/fonts/CormorantGaramond-400-italic.ttf`,
        fontWeight: 400,
        fontStyle: 'italic',
      },
    ],
  });

  Font.register({
    family: 'DMSans',
    fonts: [
      {
        src: `${origin}/fonts/DMSans-400-normal.ttf`,
        fontWeight: 400,
        fontStyle: 'normal',
      },
      {
        src: `${origin}/fonts/DMSans-500-normal.ttf`,
        fontWeight: 500,
        fontStyle: 'normal',
      },
      {
        src: `${origin}/fonts/DMSans-700-normal.ttf`,
        fontWeight: 700,
        fontStyle: 'normal',
      },
      {
        src: `${origin}/fonts/DMSans-400-italic.ttf`,
        fontWeight: 400,
        fontStyle: 'italic',
      },
    ],
  });

  Font.registerHyphenationCallback((word) => [word]);
}

const C = {
  cream: '#F4ECFA',
  ivory: '#FAF6FD',
  lavender: '#E8D9F5',
  lavenderBase: '#E9E1F5',
  blush: '#F3E5F4',
  plum: '#30243D',
  darkViolet: '#76518F',
  mutedViolet: '#594B68',
  accentViolet: '#76518F',
  sageInk: '#6D4E8E',
  terracotta: '#8A4A7C',
  border: '#C9B6DC',
  borderLight: '#DDD0EF',
  white: '#FFFFFF',
};

const s = StyleSheet.create({
  coverPage: {
    backgroundColor: C.lavenderBase,
    fontFamily: 'DMSans',
    color: C.plum,
    padding: 28,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  coverFrame: {
    flex: 1,
    backgroundColor: C.cream,
    borderWidth: 1,
    borderColor: C.darkViolet,
    borderRadius: 6,
    padding: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  coverLeft: {
    width: '51%',
    justifyContent: 'space-between',
    height: '100%',
  },
  coverRight: {
    width: '47%',
    height: '100%',
    backgroundColor: C.lavender,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 6,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverKicker: {
    fontSize: 9,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: C.darkViolet,
    fontWeight: 700,
  },
  coverName: {
    fontFamily: 'CormorantGaramond',
    fontWeight: 600,
    fontSize: 38,
    lineHeight: 1.05,
    color: C.plum,
    marginTop: 10,
  },
  coverTheme: {
    fontFamily: 'CormorantGaramond',
    fontStyle: 'italic',
    fontSize: 19,
    color: C.accentViolet,
    marginTop: 6,
  },
  coverRule: {
    width: 64,
    height: 1.5,
    backgroundColor: C.darkViolet,
    marginVertical: 12,
  },
  coverRole: {
    fontSize: 9.5,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: C.sageInk,
    fontWeight: 700,
    marginBottom: 8,
  },
  coverBody: {
    fontSize: 10.5,
    lineHeight: 1.65,
    color: C.plum,
    marginBottom: 8,
  },
  coverMetaBox: {
    backgroundColor: C.ivory,
    borderWidth: 1,
    borderColor: C.borderLight,
    borderRadius: 4,
    padding: 10,
    marginTop: 12,
  },
  coverMetaTitle: {
    fontSize: 8.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: C.darkViolet,
    fontWeight: 700,
    marginBottom: 3,
  },
  coverMetaText: {
    fontSize: 9.5,
    lineHeight: 1.45,
    color: C.plum,
  },
  coverLinksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 0.75,
    borderTopColor: C.border,
  },
  coverLink: {
    fontSize: 9,
    color: C.accentViolet,
    textDecoration: 'underline',
    fontWeight: 500,
  },
  butterflyCaption: {
    fontFamily: 'CormorantGaramond',
    fontStyle: 'italic',
    fontSize: 12,
    color: C.darkViolet,
    marginTop: 8,
  },
  page: {
    backgroundColor: C.cream,
    fontFamily: 'DMSans',
    color: C.plum,
    paddingTop: 52,
    paddingBottom: 48,
    paddingHorizontal: 40,
  },
  runningHeader: {
    position: 'absolute',
    top: 22,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 6,
    borderBottomWidth: 0.6,
    borderBottomColor: C.border,
  },
  runningHeaderText: {
    fontSize: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: C.mutedViolet,
  },
  runningFooter: {
    position: 'absolute',
    bottom: 20,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
    borderTopWidth: 0.6,
    borderTopColor: C.border,
  },
  runningFooterText: {
    fontSize: 8,
    color: C.mutedViolet,
  },
  sectionHeader: {
    marginBottom: 12,
    paddingBottom: 7,
    borderBottomWidth: 1,
    borderBottomColor: C.darkViolet,
  },
  sectionHeaderSpaced: {
    marginTop: 18,
    marginBottom: 12,
    paddingBottom: 7,
    borderBottomWidth: 1,
    borderBottomColor: C.darkViolet,
  },
  sectionKicker: {
    fontSize: 8.5,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: C.sageInk,
    fontWeight: 700,
  },
  sectionTitle: {
    fontFamily: 'CormorantGaramond',
    fontWeight: 600,
    fontSize: 22,
    color: C.plum,
    marginTop: 2,
  },
  sectionSubtitle: {
    fontSize: 9.5,
    color: C.darkViolet,
    marginTop: 3,
    lineHeight: 1.45,
  },
  cardIvory: {
    backgroundColor: C.ivory,
    borderWidth: 0.75,
    borderColor: C.border,
    borderRadius: 4,
    padding: 12,
    marginBottom: 9,
  },
  cardLavender: {
    backgroundColor: C.lavender,
    borderWidth: 0.75,
    borderColor: C.border,
    borderRadius: 4,
    padding: 12,
    marginBottom: 9,
  },
  cardBlush: {
    backgroundColor: C.blush,
    borderWidth: 0.75,
    borderColor: C.border,
    borderRadius: 4,
    padding: 12,
    marginBottom: 9,
  },
  cardPlum: {
    backgroundColor: C.darkViolet,
    borderRadius: 4,
    padding: 13,
    marginBottom: 9,
  },
  h3: {
    fontFamily: 'CormorantGaramond',
    fontWeight: 600,
    fontSize: 15,
    color: C.plum,
    marginBottom: 2,
  },
  h4: {
    fontFamily: 'CormorantGaramond',
    fontWeight: 600,
    fontSize: 13,
    color: C.darkViolet,
    marginBottom: 2,
  },
  italicSub: {
    fontFamily: 'CormorantGaramond',
    fontStyle: 'italic',
    fontSize: 11.5,
    color: C.darkViolet,
    marginBottom: 4,
  },
  kickerSmall: {
    fontSize: 8,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: C.accentViolet,
    fontWeight: 700,
  },
  body: {
    fontSize: 9.3,
    lineHeight: 1.5,
    color: C.plum,
  },
  bodyMuted: {
    fontSize: 8.8,
    lineHeight: 1.45,
    color: C.darkViolet,
  },
  stackLine: {
    fontSize: 8.3,
    fontWeight: 500,
    color: C.sageInk,
    marginTop: 4,
  },
  noteItalic: {
    fontSize: 8.2,
    fontStyle: 'italic',
    color: C.mutedViolet,
    marginTop: 4,
    lineHeight: 1.4,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 2,
  },
  bulletDot: {
    width: 10,
    fontSize: 9,
    color: C.accentViolet,
    fontWeight: 700,
  },
  bulletText: {
    flex: 1,
    fontSize: 8.9,
    lineHeight: 1.42,
    color: C.plum,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 2,
  },
  rowLeft: {
    flex: 1,
  },
  rowRight: {
    maxWidth: '44%',
    textAlign: 'right',
    flexShrink: 0,
  },
  linkRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 5,
    paddingTop: 5,
    borderTopWidth: 0.5,
    borderTopColor: C.borderLight,
  },
  linkText: {
    fontSize: 8.4,
    color: C.accentViolet,
    textDecoration: 'underline',
    fontWeight: 500,
  },
  privateTag: {
    fontSize: 8.2,
    color: C.mutedViolet,
    fontStyle: 'italic',
    marginTop: 4,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  colHalf: {
    flex: 1,
  },
  portraitImg: {
    width: 90,
    height: 118,
    borderRadius: 45,
    objectFit: 'cover',
    borderWidth: 2,
    borderColor: C.white,
  },
  principleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    paddingVertical: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: C.borderLight,
  },
});

export interface PortfolioPdfDocumentProps {
  portraitDataUrl?: string | null;
}

export function PortfolioPdfDocument({
  portraitDataUrl,
}: PortfolioPdfDocumentProps) {
  const featured = PROJECTS.filter((p) => p.featured);
  const moreProjects = PROJECTS.filter((p) => !p.featured);
  const winners = MAJOR_RECOGNITIONS.filter((item) => item.kind === 'winner');
  const otherMajor = MAJOR_RECOGNITIONS.filter((item) => item.kind !== 'winner');

  return (
    <Document
      title="Shruti Awasthi — Portfolio"
      author="Shruti Awasthi"
      subject="Portfolio Edition 2026 — Beyond the Expected"
      creator="Shruti Awasthi"
    >
      {/* COVER PAGE */}
      <Page size="A4" orientation="landscape" style={s.coverPage}>
        <View style={s.coverFrame}>
          <View style={s.coverLeft}>
            <View>
              <Text style={s.coverKicker}>Personal Portfolio · Edition 2026</Text>
              <Text style={s.coverName}>{PROFILE.name}</Text>
              <Text style={s.coverTheme}>
                {PROFILE.themeTitle} — &ldquo;{PROFILE.tagline}&rdquo;
              </Text>
              <View style={s.coverRule} />
              <Text style={s.coverRole}>Engineer · Strategist · Explorer</Text>
              <Text style={s.coverBody}>{PROFILE.supportingIntro}</Text>

              <View style={s.coverMetaBox}>
                <Text style={s.coverMetaTitle}>Edition Contents</Text>
                <Text style={s.coverMetaText}>
                  About · Personal Timeline · Academic Foundation · Work
                  Experience · Skills · Selected &amp; Additional Projects ·
                  Achievements &amp; Certifications · Leadership · Exploring ·
                  Contact
                </Text>
              </View>
            </View>

            <View style={s.coverLinksRow}>
              <Link src={`mailto:${PROFILE.links.email}`} style={s.coverLink}>
                {PROFILE.links.email}
              </Link>
              <Link src={PROFILE.links.github} style={s.coverLink}>
                GitHub (being4440)
              </Link>
              <Link src={PROFILE.links.linkedin} style={s.coverLink}>
                LinkedIn Profile
              </Link>
              <Link src={CERTIFICATE_ARCHIVE.url} style={s.coverLink}>
                Certificate Archive
              </Link>
            </View>
          </View>

          <View style={s.coverRight}>
            <PdfOrigamiButterfly width={332} height={265} />
            <Text style={s.butterflyCaption}>
              lavender paper · folded sculpture (fully unfolded)
            </Text>
          </View>
        </View>
      </Page>

      {/* PORTRAIT PAGES */}
      <Page size="A4" orientation="portrait" style={s.page} wrap>
        <View fixed style={s.runningHeader}>
          <Text style={s.runningHeaderText}>
            SHRUTI AWASTHI · BEYOND THE EXPECTED
          </Text>
          <Text style={s.runningHeaderText}>PORTFOLIO EDITION 2026</Text>
        </View>

        <View fixed style={s.runningFooter}>
          <Text style={s.runningFooterText}>
            Made with curiosity, creativity and a little bit of strategy.
          </Text>
          <Text
            style={s.runningFooterText}
            render={({pageNumber, totalPages}) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>

        {/* ABOUT ME */}
        <View style={s.sectionHeader} minPresenceAhead={80}>
          <Text style={s.sectionKicker}>{ABOUT_CONTENT.kicker}</Text>
          <Text style={s.sectionTitle}>{ABOUT_CONTENT.title}</Text>
          <Text style={s.sectionSubtitle}>{PROFILE.secondaryNote}</Text>
        </View>

        <View style={s.cardIvory} wrap={false}>
          <View
            style={{flexDirection: 'row', gap: 14, alignItems: 'flex-start'}}
          >
            {portraitDataUrl && (
              <View style={{alignItems: 'center'}}>
                <Image src={portraitDataUrl} style={s.portraitImg} />
                <Text
                  style={[s.noteItalic, {textAlign: 'center', marginTop: 4}]}
                >
                  {PROFILE.portraitCaption}
                </Text>
              </View>
            )}
            <View style={{flex: 1}}>
              <Text
                style={[
                  s.italicSub,
                  {fontSize: 13, color: C.plum, marginBottom: 5},
                ]}
              >
                {ABOUT_CONTENT.openingQuote}
              </Text>
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <Text key={para} style={[s.body, {marginBottom: 4}]}>
                  {para}
                </Text>
              ))}
              <Text
                style={[
                  s.italicSub,
                  {
                    fontSize: 12,
                    color: C.accentViolet,
                    marginTop: 3,
                    marginBottom: 0,
                  },
                ]}
              >
                {ABOUT_CONTENT.closingQuote}
              </Text>
            </View>
          </View>
        </View>

        <View style={s.cardLavender} wrap={false}>
          <Text style={[s.kickerSmall, {marginBottom: 3}]}>
            Guiding Approach
          </Text>
          {ABOUT_CONTENT.principles.map((p, idx) => (
            <View
              key={p.number}
              style={[
                s.principleRow,
                idx === ABOUT_CONTENT.principles.length - 1
                  ? {borderBottomWidth: 0, paddingBottom: 0}
                  : {},
              ]}
            >
              <Text
                style={{
                  fontFamily: 'CormorantGaramond',
                  fontWeight: 600,
                  fontSize: 13.5,
                  color: C.darkViolet,
                  width: 24,
                }}
              >
                {p.number}
              </Text>
              <Text style={[s.h4, {color: C.plum, marginBottom: 0, flex: 1}]}>
                {p.statement}
              </Text>
            </View>
          ))}
        </View>

        {/* TIMELINE */}
        <View style={s.cardBlush} wrap={false}>
          <Text style={[s.kickerSmall, {marginBottom: 4}]}>
            The Making of Me · Personal Timeline
          </Text>
          {MAKING_OF_ME_CHAPTERS.map((m, idx) => (
            <View
              key={m.id}
              style={{
                paddingVertical: 4,
                borderTopWidth: idx === 0 ? 0.5 : 0.4,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text
                  style={[
                    s.rowLeft,
                    {fontSize: 9.2, fontWeight: 700, color: C.plum},
                  ]}
                >
                  {m.title}
                </Text>
                <Text
                  style={[s.rowRight, {fontSize: 8.2, color: C.accentViolet}]}
                >
                  {m.year}
                </Text>
              </View>
              <Text style={[s.bodyMuted, {fontSize: 8.5}]}>{m.summary}</Text>
            </View>
          ))}
        </View>

        {/* ACADEMIC FOUNDATION */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={80}>
          <Text style={s.sectionKicker}>02c · Academic Foundation</Text>
          <Text style={s.sectionTitle}>Education &amp; Disciplines.</Text>
        </View>

        <View style={s.cardIvory} wrap={false}>
          <View style={s.rowBetween}>
            <Text style={[s.h3, s.rowLeft]}>{PROFILE.academic.degree}</Text>
            <Text style={[s.kickerSmall, s.rowRight, {color: C.sageInk}]}>
              CGPA {PROFILE.academic.cgpa}
            </Text>
          </View>
          <Text style={[s.bodyMuted, {fontWeight: 500}]}>
            {PROFILE.academic.college} ({PROFILE.academic.cgpaNote})
          </Text>
          <View style={{marginTop: 5}}>
            {PROFILE.academic.schooling.map((line) => (
              <View key={line} style={s.bulletRow}>
                <Text style={s.bulletDot}>—</Text>
                <Text style={s.bulletText}>{line}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* WORK EXPERIENCE */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={90}>
          <Text style={s.sectionKicker}>03 · Work Experience</Text>
          <Text style={s.sectionTitle}>Where I&rsquo;ve Worked.</Text>
        </View>

        {WORK_EXPERIENCE.map((entry) => (
          <View key={entry.id} style={s.cardIvory} wrap={false}>
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft]}>
                {entry.duration} · {entry.statusBadge}
              </Text>
              <Text style={[s.bodyMuted, s.rowRight]}>{entry.location}</Text>
            </View>
            <Text style={s.h3}>{entry.role}</Text>
            <Text
              style={[
                s.body,
                {fontWeight: 500, color: C.darkViolet, marginBottom: 4},
              ]}
            >
              {entry.organisation}
              {entry.department ? ` · ${entry.department}` : ''}
            </Text>
            {entry.responsibilities.map((r) => (
              <View key={r} style={s.bulletRow}>
                <Text style={s.bulletDot}>•</Text>
                <Text style={s.bulletText}>{r}</Text>
              </View>
            ))}
            <Text style={s.stackLine}>{entry.technologies.join(' · ')}</Text>
          </View>
        ))}

        {/* SKILLS */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={80}>
          <Text style={s.sectionKicker}>{SKILLS_SECTION_META.kicker}</Text>
          <Text style={s.sectionTitle}>{SKILLS_SECTION_META.title}.</Text>
          <Text style={s.sectionSubtitle}>{SKILLS_SECTION_META.subtitle}</Text>
        </View>

        <View style={s.cardLavender} wrap={false}>
          {SKILL_CATEGORIES.map((cat, idx) => (
            <View
              key={cat.id}
              style={{
                paddingVertical: 4,
                borderTopWidth: idx === 0 ? 0 : 0.5,
                borderTopColor: C.borderLight,
              }}
            >
              <Text style={s.kickerSmall}>{cat.category}</Text>
              <Text style={[s.body, {marginTop: 1}]}>
                {cat.skills.join(' · ')}
              </Text>
            </View>
          ))}
        </View>

        {/* SELECTED PROJECTS (4) */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={140}>
          <Text style={s.sectionKicker}>04 · Selected Work</Text>
          <Text style={s.sectionTitle}>Major Projects.</Text>
        </View>

        {featured.map((project, idx) => (
          <View
            key={project.id}
            style={idx % 2 === 0 ? s.cardLavender : s.cardBlush}
            wrap={false}
          >
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft]}>
                Plate {project.index}
                {project.badge ? ` · ${project.badge}` : ''}
              </Text>
              <Text style={[s.bodyMuted, s.rowRight]}>{project.subtitle}</Text>
            </View>
            <Text style={s.h3}>{project.title}</Text>
            <Text style={s.body}>{project.description}</Text>
            <Text style={s.stackLine}>{project.stack.join(' · ')}</Text>

            {project.privateStatusLabel && !project.githubUrl && !project.demoUrl ? (
              <Text style={s.privateTag}>{project.privateStatusLabel}</Text>
            ) : (
              <View style={s.linkRow}>
                {project.githubUrl && (
                  <Link src={project.githubUrl} style={s.linkText}>
                    GitHub Repository
                  </Link>
                )}
                {project.demoUrl && (
                  <Link src={project.demoUrl} style={s.linkText}>
                    Live Demo
                  </Link>
                )}
              </View>
            )}
          </View>
        ))}

        {/* MORE PROJECTS */}
        <View style={s.cardIvory}>
          <View wrap={false} minPresenceAhead={60}>
            <Text style={[s.h4, {marginBottom: 4}]}>More Projects</Text>
          </View>
          {moreProjects.map((project, idx) => (
            <View
              key={project.id}
              wrap={false}
              style={{
                paddingVertical: 4,
                borderTopWidth: idx === 0 ? 0.5 : 0.4,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text
                  style={[
                    s.rowLeft,
                    {fontSize: 9.3, fontWeight: 700, color: C.plum},
                  ]}
                >
                  {project.title}
                </Text>
                <Text style={[s.rowRight, {fontSize: 8.2, color: C.sageInk}]}>
                  {project.stack.join(' · ')}
                </Text>
              </View>
              <Text style={[s.bodyMuted, {fontSize: 8.5}]}>
                {project.description}
              </Text>
            </View>
          ))}
        </View>

        {/* ACHIEVEMENTS & CERTIFICATIONS */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={90}>
          <Text style={s.sectionKicker}>
            05 · Achievements &amp; Certifications
          </Text>
          <Text style={s.sectionTitle}>Milestones &amp; Credentials.</Text>
        </View>

        {winners.map((winItem) => (
          <View key={winItem.id} style={s.cardPlum} wrap={false}>
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft, {color: '#DCCEF0'}]}>
                {winItem.badge}
              </Text>
              <Text style={[s.rowRight, {fontSize: 8.5, color: '#E9DFF5'}]}>
                {winItem.date}
              </Text>
            </View>
            <Text
              style={{
                fontFamily: 'CormorantGaramond',
                fontWeight: 600,
                fontSize: 16,
                color: '#FAF7F2',
                marginTop: 2,
              }}
            >
              {winItem.title}
            </Text>
            <Text style={{fontSize: 8.8, color: '#E9DFF5', marginTop: 2}}>
              {winItem.organisation} · {winItem.detail}
            </Text>
          </View>
        ))}

        <View style={s.cardIvory} wrap={false}>
          {otherMajor.map((item, idx) => (
            <View
              key={item.id}
              style={{
                paddingVertical: 4,
                borderTopWidth: idx === 0 ? 0 : 0.5,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text
                  style={[
                    s.rowLeft,
                    {fontSize: 9.3, fontWeight: 700, color: C.plum},
                  ]}
                >
                  {item.title}
                </Text>
                <Text
                  style={[s.rowRight, {fontSize: 8.2, color: C.darkViolet}]}
                >
                  {item.organisation} · {item.date}
                </Text>
              </View>
              <Text style={s.bodyMuted}>{item.detail}</Text>
            </View>
          ))}
        </View>

        <View style={s.cardLavender} wrap={false}>
          <View style={s.rowBetween}>
            <Text style={[s.h4, s.rowLeft]}>Selected Certifications</Text>
            <Link src={CERTIFICATE_ARCHIVE.url} style={s.linkText}>
              Certificate Archive
            </Link>
          </View>
          {SELECTED_CERTIFICATIONS.map((cert, idx) => (
            <View
              key={cert.id}
              style={{
                paddingVertical: 3.5,
                borderTopWidth: idx === 0 ? 0.5 : 0.4,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text
                  style={[
                    s.rowLeft,
                    {fontSize: 9, fontWeight: 700, color: C.plum},
                  ]}
                >
                  {cert.title}
                </Text>
                <Text
                  style={[s.rowRight, {fontSize: 8, color: C.accentViolet}]}
                >
                  {cert.provider} · {cert.date}
                </Text>
              </View>
              {cert.note && <Text style={s.bodyMuted}>{cert.note}</Text>}
            </View>
          ))}
        </View>

        <View style={s.cardIvory}>
          <View wrap={false} minPresenceAhead={50}>
            <Text style={[s.kickerSmall, {marginBottom: 4}]}>
              Additional Workshops, Hackathons &amp; Extracurriculars
            </Text>
          </View>
          {EXPANDED_ACHIEVEMENTS_AND_CERTIFICATES.map((item) => (
            <View
              key={item.id}
              wrap={false}
              style={{
                paddingVertical: 3,
                borderTopWidth: 0.4,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text style={[s.rowLeft, {fontSize: 8.6, color: C.plum}]}>
                  {item.category} · {item.title}
                </Text>
                <Text
                  style={[s.rowRight, {fontSize: 8, color: C.mutedViolet}]}
                >
                  {item.issuer} · {item.date}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* LEADERSHIP */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={90}>
          <Text style={s.sectionKicker}>06 · Leadership &amp; Community</Text>
          <Text style={s.sectionTitle}>{LEADERSHIP_INTRO.title}</Text>
        </View>

        <View style={s.cardIvory} wrap={false}>
          {LEADERSHIP_ENTRIES.map((item, idx) => (
            <View
              key={item.id}
              style={{
                paddingVertical: 4,
                borderTopWidth: idx === 0 ? 0 : 0.5,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text
                  style={[
                    s.rowLeft,
                    {fontSize: 9.3, fontWeight: 700, color: C.plum},
                  ]}
                >
                  {item.title}
                </Text>
                <Text
                  style={[s.rowRight, {fontSize: 8.2, color: C.accentViolet}]}
                >
                  {item.context}
                </Text>
              </View>
              <Text style={s.bodyMuted}>{item.detail}</Text>
            </View>
          ))}
        </View>

        {/* CURRENTLY EXPLORING */}
        <View wrap={false}>
          <View style={s.sectionHeaderSpaced}>
            <Text style={s.sectionKicker}>07 · Currently Exploring</Text>
            <Text style={s.sectionTitle}>Active Curiosities.</Text>
          </View>

          <View style={s.twoCol}>
            <View style={s.colHalf}>
              {EXPLORING_ENTRIES.filter((_, i) => i % 2 === 0).map((entry) => (
                <View key={entry.id} style={s.cardIvory}>
                  <Text style={s.kickerSmall}>{entry.tag}</Text>
                  <Text style={[s.h4, {marginTop: 2}]}>{entry.topic}</Text>
                  <Text style={s.body}>{entry.note}</Text>
                </View>
              ))}
            </View>
            <View style={s.colHalf}>
              {EXPLORING_ENTRIES.filter((_, i) => i % 2 === 1).map((entry) => (
                <View key={entry.id} style={s.cardLavender}>
                  <Text style={s.kickerSmall}>{entry.tag}</Text>
                  <Text style={[s.h4, {marginTop: 2}]}>{entry.topic}</Text>
                  <Text style={s.body}>{entry.note}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* CONTACT */}
        <View wrap={false}>
          <View style={s.sectionHeaderSpaced}>
            <Text style={s.sectionKicker}>08 · Contact &amp; Links</Text>
            <Text style={s.sectionTitle}>
              A note, a question, or an interesting idea?
            </Text>
          </View>

          <View style={s.cardBlush}>
            <View style={{gap: 4}}>
              <Text style={s.body}>
                <Text style={{fontWeight: 700}}>Email: </Text>
                <Link src={`mailto:${PROFILE.links.email}`} style={s.linkText}>
                  {PROFILE.links.email}
                </Link>
              </Text>
              <Text style={s.body}>
                <Text style={{fontWeight: 700}}>GitHub: </Text>
                <Link src={PROFILE.links.github} style={s.linkText}>
                  {PROFILE.links.github}
                </Link>
              </Text>
              <Text style={s.body}>
                <Text style={{fontWeight: 700}}>LinkedIn: </Text>
                <Link src={PROFILE.links.linkedin} style={s.linkText}>
                  {PROFILE.links.linkedin}
                </Link>
              </Text>
              <Text style={s.body}>
                <Text style={{fontWeight: 700}}>Certificate Archive: </Text>
                <Link src={CERTIFICATE_ARCHIVE.url} style={s.linkText}>
                  {CERTIFICATE_ARCHIVE.url}
                </Link>
              </Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
