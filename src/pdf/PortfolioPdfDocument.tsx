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
import {PROJECTS} from '../data/projects';
import {
  ACADEMIC_ACHIEVEMENTS,
  ADDITIONAL_ACHIEVEMENTS,
  CERTIFICATE_ARCHIVE,
  CERTIFICATIONS_AND_LEARNING,
  COMPETITIONS_AND_RECOGNITION,
} from '../data/achievements';
import {LEADERSHIP_BLOCKS, LEADERSHIP_INTRO} from '../data/leadership';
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
  cream: '#FAF7F2',
  ivory: '#F5F0E9',
  lavender: '#F0E9F8',
  lavenderBase: '#E9DFF5',
  blush: '#F6EAF0',
  plum: '#352744',
  darkViolet: '#514064',
  mutedViolet: '#72627F',
  accentViolet: '#5E478C',
  sageInk: '#334E41',
  terracotta: '#8F4A3C',
  border: '#C9BBD8',
  borderLight: '#E1D8EC',
  white: '#FFFFFF',
};

const s = StyleSheet.create({
  // Cover Page (A4 Landscape)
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

  // Portrait Content Pages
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

  // Section Headings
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

  // Cards & Boxes
  cardIvory: {
    backgroundColor: C.ivory,
    borderWidth: 0.75,
    borderColor: C.border,
    borderRadius: 4,
    padding: 13,
    marginBottom: 10,
  },
  cardLavender: {
    backgroundColor: C.lavender,
    borderWidth: 0.75,
    borderColor: C.border,
    borderRadius: 4,
    padding: 13,
    marginBottom: 10,
  },
  cardBlush: {
    backgroundColor: C.blush,
    borderWidth: 0.75,
    borderColor: C.border,
    borderRadius: 4,
    padding: 13,
    marginBottom: 10,
  },
  cardPlum: {
    backgroundColor: C.darkViolet,
    borderRadius: 4,
    padding: 14,
    marginBottom: 10,
  },

  // Typography Helpers
  h3: {
    fontFamily: 'CormorantGaramond',
    fontWeight: 600,
    fontSize: 15.5,
    color: C.plum,
    marginBottom: 2,
  },
  h4: {
    fontFamily: 'CormorantGaramond',
    fontWeight: 600,
    fontSize: 13.5,
    color: C.darkViolet,
    marginBottom: 2,
  },
  italicSub: {
    fontFamily: 'CormorantGaramond',
    fontStyle: 'italic',
    fontSize: 12,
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
    fontSize: 9.5,
    lineHeight: 1.55,
    color: C.plum,
  },
  bodyMuted: {
    fontSize: 9,
    lineHeight: 1.5,
    color: C.darkViolet,
  },
  stackLine: {
    fontSize: 8.5,
    fontWeight: 500,
    color: C.sageInk,
    marginTop: 5,
  },
  noteItalic: {
    fontSize: 8.2,
    fontStyle: 'italic',
    color: C.mutedViolet,
    marginTop: 4,
    lineHeight: 1.4,
  },
  evidenceText: {
    fontSize: 8.3,
    fontWeight: 500,
    color: C.sageInk,
    marginTop: 4,
    lineHeight: 1.4,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 2.5,
  },
  bulletDot: {
    width: 10,
    fontSize: 9,
    color: C.accentViolet,
    fontWeight: 700,
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.45,
    color: C.plum,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 3,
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
    marginTop: 6,
    paddingTop: 5,
    borderTopWidth: 0.5,
    borderTopColor: C.borderLight,
  },
  linkText: {
    fontSize: 8.5,
    color: C.accentViolet,
    textDecoration: 'underline',
    fontWeight: 500,
  },
  privateTag: {
    fontSize: 8.3,
    color: C.mutedViolet,
    fontStyle: 'italic',
    marginTop: 5,
  },

  twoCol: {
    flexDirection: 'row',
    gap: 12,
  },
  colHalf: {
    flex: 1,
  },
  portraitImg: {
    width: 96,
    height: 126,
    borderRadius: 48,
    objectFit: 'cover',
    borderWidth: 2,
    borderColor: C.white,
  },
  principleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    paddingVertical: 6,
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
  const featuredThree = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  const featuredWinner = COMPETITIONS_AND_RECOGNITION.find(
    (item) => item.kind === 'winner',
  );
  const otherRecognitionEntries = COMPETITIONS_AND_RECOGNITION.filter(
    (item) => item.kind !== 'winner',
  );

  return (
    <Document
      title="Shruti Awasthi — Portfolio"
      author="Shruti Awasthi"
      subject="Portfolio Edition 2026 — Beyond the Expected"
      creator="Shruti Awasthi"
    >
      {/* ============================================================
          1. COVER PAGE (A4 LANDSCAPE — accommodates fully unfolded butterfly)
         ============================================================ */}
      <Page size="A4" orientation="landscape" style={s.coverPage}>
        <View style={s.coverFrame}>
          <View style={s.coverLeft}>
            <View>
              <Text style={s.coverKicker}>
                Personal Portfolio · Edition 2026
              </Text>
              <Text style={s.coverName}>{PROFILE.name}</Text>
              <Text style={s.coverTheme}>
                {PROFILE.themeTitle} — &ldquo;{PROFILE.tagline}&rdquo;
              </Text>
              <View style={s.coverRule} />
              <Text style={s.coverRole}>
                Engineer · Strategist · Explorer
              </Text>
              <Text style={s.coverBody}>{PROFILE.supportingIntro}</Text>

              <View style={s.coverMetaBox}>
                <Text style={s.coverMetaTitle}>Edition Contents</Text>
                <Text style={s.coverMetaText}>
                  About · Education · Work Experience · Featured &amp; Personal
                  Projects · Academic Achievements · Competitions ·
                  Certifications · Leadership · Currently Exploring · Contact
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

      {/* ============================================================
          PORTRAIT EDITION PAGES
         ============================================================ */}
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

        {/* SECTION 2: ABOUT ME */}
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
                  {fontSize: 13.5, color: C.plum, marginBottom: 6},
                ]}
              >
                {ABOUT_CONTENT.openingQuote}
              </Text>
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <Text key={para} style={[s.body, {marginBottom: 5}]}>
                  {para}
                </Text>
              ))}
              <Text
                style={[
                  s.italicSub,
                  {
                    fontSize: 12.5,
                    color: C.accentViolet,
                    marginTop: 4,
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
          <Text style={[s.kickerSmall, {marginBottom: 4}]}>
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
                  fontSize: 14,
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

        <View style={s.cardBlush} wrap={false}>
          <Text style={[s.kickerSmall, {marginBottom: 4}]}>
            The Making of Me · Personal Growth Timeline
          </Text>
          {MAKING_OF_ME_CHAPTERS.map((ch, idx) => (
            <View
              key={ch.id}
              style={{
                paddingVertical: 4,
                borderTopWidth: idx === 0 ? 0.5 : 0.4,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text style={[s.rowLeft, {fontSize: 9.2, fontWeight: 700, color: C.plum}]}>
                  {ch.phaseTitle}
                </Text>
                <Text style={[s.rowRight, {fontSize: 8, color: C.accentViolet}]}>
                  {ch.era} · {ch.disciplines.join(' · ')}
                </Text>
              </View>
              <Text style={[s.bodyMuted, {fontSize: 8.6}]}>
                {ch.turningPoint}
              </Text>
            </View>
          ))}
        </View>

        {/* SECTION 3: ACADEMIC BACKGROUND */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={80}>
          <Text style={s.sectionKicker}>03 · Academic Background</Text>
          <Text style={s.sectionTitle}>
            Academic Foundation &amp; Disciplines.
          </Text>
        </View>

        <View style={s.cardIvory} wrap={false}>
          <View style={s.rowBetween}>
            <Text style={[s.h3, s.rowLeft]}>{PROFILE.academic.degree}</Text>
            <Text style={[s.kickerSmall, s.rowRight, {color: C.sageInk}]}>
              CGPA {PROFILE.academic.cgpa}
            </Text>
          </View>
          <Text style={[s.bodyMuted, {fontWeight: 500}]}>
            {PROFILE.academic.college}
          </Text>
          <Text style={[s.body, {marginTop: 3}]}>
            Academic Record: CGPA {PROFILE.academic.cgpa} (
            {PROFILE.academic.cgpaNote})
          </Text>

          <View
            style={{
              marginTop: 7,
              paddingTop: 6,
              borderTopWidth: 0.5,
              borderTopColor: C.borderLight,
            }}
          >
            <Text style={[s.kickerSmall, {marginBottom: 3}]}>
              Prior Schooling
            </Text>
            {PROFILE.academic.schooling.map((line) => (
              <View key={line} style={s.bulletRow}>
                <Text style={s.bulletDot}>—</Text>
                <Text style={s.bulletText}>{line}</Text>
              </View>
            ))}
          </View>

          <View
            style={{
              marginTop: 6,
              paddingTop: 6,
              borderTopWidth: 0.5,
              borderTopColor: C.borderLight,
            }}
          >
            <Text
              style={[s.kickerSmall, {color: C.terracotta, marginBottom: 3}]}
            >
              Disciplines &amp; Curiosities
            </Text>
            <Text style={s.bodyMuted}>{PROFILE.interests.join(' · ')}</Text>
          </View>
        </View>

        {/* SECTION 4: WORK EXPERIENCE */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={90}>
          <Text style={s.sectionKicker}>04 · Work Experience</Text>
          <Text style={s.sectionTitle}>Where I&rsquo;ve Worked.</Text>
          <Text style={s.sectionSubtitle}>
            Industrial engineering traineeship and ongoing web development
            internship, kept separate from coursework and personal projects.
          </Text>
        </View>

        {WORK_EXPERIENCE.map((entry) => (
          <View key={entry.id} style={s.cardIvory} wrap={false}>
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft]}>
                {entry.duration}
                {entry.statusBadge ? ` · ${entry.statusBadge}` : ''}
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
            <Text style={[s.body, {marginBottom: 5}]}>{entry.description}</Text>

            <Text style={[s.kickerSmall, {marginBottom: 3, marginTop: 2}]}>
              {entry.responsibilitiesHeading}
            </Text>
            {entry.responsibilities.map((r) => (
              <View key={r} style={s.bulletRow}>
                <Text style={s.bulletDot}>•</Text>
                <Text style={s.bulletText}>{r}</Text>
              </View>
            ))}

            {entry.projectReferenceNote && (
              <Text style={s.noteItalic}>{entry.projectReferenceNote}</Text>
            )}

            <Text style={s.stackLine}>{entry.technologies.join(' · ')}</Text>
          </View>
        ))}

        {/* SECTION 5: THREE FEATURED PROJECTS */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={240}>
          <Text style={s.sectionKicker}>05 · Three Featured Projects</Text>
          <Text style={s.sectionTitle}>Featured Technical Works.</Text>
          <Text style={s.sectionSubtitle}>
            Applied machine learning, sustainability platform architecture, and
            full-stack e-commerce engineering.
          </Text>
        </View>

        {featuredThree.map((project, idx) => (
          <View
            key={project.id}
            style={idx % 2 === 0 ? s.cardLavender : s.cardBlush}
            wrap={false}
          >
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft]}>
                {project.index} · {project.category}
              </Text>
              {project.developed && (
                <Text style={[s.bodyMuted, s.rowRight]}>
                  {project.developed}
                </Text>
              )}
            </View>
            <Text style={s.h3}>{project.title}</Text>
            <Text style={s.italicSub}>{project.subtitle}</Text>
            <Text style={s.body}>{project.description}</Text>
            <Text style={[s.bodyMuted, {marginTop: 3}]}>
              <Text style={{fontWeight: 700, color: C.plum}}>
                Implementation:{' '}
              </Text>
              {project.contribution}
            </Text>
            {project.evidenceNote && (
              <Text style={s.evidenceText}>{project.evidenceNote}</Text>
            )}
            {project.accuracyNote && (
              <Text style={s.noteItalic}>{project.accuracyNote}</Text>
            )}
            <Text style={s.stackLine}>{project.stack.join(' · ')}</Text>

            {project.privateStatusLabel &&
            !project.githubUrl &&
            !project.demoUrl &&
            !project.videoUrl ? (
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
                {project.videoUrl && (
                  <Link src={project.videoUrl} style={s.linkText}>
                    Watch Demo Video
                  </Link>
                )}
              </View>
            )}
          </View>
        ))}

        {/* SECTION 6: OTHER PROJECTS */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={220}>
          <Text style={s.sectionKicker}>06 · Other Projects</Text>
          <Text style={s.sectionTitle}>
            Analytics, 3D Web, Systems &amp; Personal Builds.
          </Text>
        </View>

        {otherProjects.map((project, idx) => (
          <View
            key={project.id}
            style={idx % 2 === 0 ? s.cardIvory : s.cardLavender}
            wrap={false}
          >
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft]}>
                {project.index} · {project.category}
              </Text>
              {(project.developed || project.classificationLabel) && (
                <Text style={[s.bodyMuted, s.rowRight]}>
                  {project.developed || project.classificationLabel}
                </Text>
              )}
            </View>
            <Text style={s.h3}>{project.title}</Text>
            <Text style={s.italicSub}>{project.subtitle}</Text>
            <Text style={s.body}>{project.description}</Text>
            <Text style={[s.bodyMuted, {marginTop: 3}]}>
              <Text style={{fontWeight: 700, color: C.plum}}>Details: </Text>
              {project.fullDescription}
            </Text>
            {project.accuracyNote && (
              <Text style={s.noteItalic}>{project.accuracyNote}</Text>
            )}
            <Text style={s.stackLine}>{project.stack.join(' · ')}</Text>

            {project.privateStatusLabel &&
            !project.githubUrl &&
            !project.demoUrl &&
            !project.videoUrl ? (
              <Text style={s.privateTag}>{project.privateStatusLabel}</Text>
            ) : (
              <View style={s.linkRow}>
                {project.githubUrl && (
                  <Link src={project.githubUrl} style={s.linkText}>
                    {project.githubLabel === 'GitHub Profile'
                      ? 'GitHub Profile'
                      : 'GitHub Repository'}
                  </Link>
                )}
                {project.demoUrl && (
                  <Link src={project.demoUrl} style={s.linkText}>
                    Live Demo
                  </Link>
                )}
                {project.videoUrl && (
                  <Link src={project.videoUrl} style={s.linkText}>
                    Watch Demo Video
                  </Link>
                )}
              </View>
            )}
          </View>
        ))}

        {/* SECTION 7: ACHIEVEMENTS, CERTIFICATIONS & EXTRACURRICULARS */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={90}>
          <Text style={s.sectionKicker}>
            07 · Achievements &amp; Technical Learning
          </Text>
          <Text style={s.sectionTitle}>
            Academic Honours, Competitions &amp; Certifications.
          </Text>
        </View>

        {/* 7A. Academic Achievements */}
        <View style={s.cardIvory}>
          <View wrap={false} minPresenceAhead={60}>
            <Text style={[s.h3, {marginBottom: 4}]}>Academic Achievements</Text>
          </View>
          {ACADEMIC_ACHIEVEMENTS.map((item, idx) => (
            <View
              key={item.id}
              wrap={false}
              style={{
                paddingVertical: 5,
                borderTopWidth: idx === 0 ? 0.6 : 0.5,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text style={[s.rowLeft, {fontSize: 9.5, fontWeight: 700, color: C.plum}]}>
                  {item.title}
                </Text>
                <Text style={[s.rowRight, {fontSize: 8.3, color: C.darkViolet}]}>
                  {item.badge} · {item.date}
                </Text>
              </View>
              <Text style={{fontSize: 8.5, color: C.sageInk}}>
                {item.organisation}
              </Text>
              <Text style={[s.body, {fontSize: 8.8, marginTop: 2}]}>
                {item.description}
              </Text>
            </View>
          ))}
        </View>

        {/* 7B. Competitions & Recognition */}
        {featuredWinner && (
          <View style={s.cardPlum} wrap={false}>
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft, {color: '#DCCEF0'}]}>
                {featuredWinner.badge}
              </Text>
              <Text style={[s.rowRight, {fontSize: 8.5, color: '#E9DFF5'}]}>
                {featuredWinner.date}
              </Text>
            </View>
            <Text
              style={{
                fontFamily: 'CormorantGaramond',
                fontWeight: 600,
                fontSize: 17,
                color: '#FAF7F2',
                marginTop: 3,
              }}
            >
              {featuredWinner.title}
            </Text>
            {featuredWinner.subtitle && (
              <Text style={{fontSize: 9.2, color: '#DCCEF0', marginTop: 2}}>
                {featuredWinner.subtitle}
              </Text>
            )}
            <Text style={{fontSize: 8.8, color: '#E9DFF5', marginTop: 3}}>
              Organised by: {featuredWinner.organisation}
            </Text>
            {featuredWinner.trackOrProject && (
              <Text style={{fontSize: 8.5, color: '#F5F0FA', marginTop: 3}}>
                {featuredWinner.trackOrProject}
              </Text>
            )}
            <Text
              style={{
                fontSize: 9.2,
                color: '#FAF7F2',
                marginTop: 4,
                lineHeight: 1.5,
              }}
            >
              {featuredWinner.description}
            </Text>
          </View>
        )}

        {otherRecognitionEntries.map((item, idx) => (
          <View
            key={item.id}
            style={idx % 2 === 0 ? s.cardBlush : s.cardLavender}
            wrap={false}
          >
            <View style={s.rowBetween}>
              <Text style={[s.kickerSmall, s.rowLeft, {color: C.terracotta}]}>
                {item.badge}
              </Text>
              <Text style={[s.bodyMuted, s.rowRight]}>{item.date}</Text>
            </View>
            <Text style={s.h4}>{item.title}</Text>
            {item.subtitle && <Text style={s.italicSub}>{item.subtitle}</Text>}
            <Text style={[s.bodyMuted, {fontWeight: 500, color: C.sageInk}]}>
              {item.organisation}
            </Text>
            <Text style={[s.body, {marginTop: 3}]}>{item.description}</Text>
          </View>
        ))}

        {/* 7C. Certifications & Technical Learning */}
        <View style={s.cardIvory}>
          <View wrap={false} minPresenceAhead={70}>
            <View style={s.rowBetween}>
              <Text style={[s.h3, s.rowLeft]}>
                Certifications &amp; Technical Learning
              </Text>
              <Link
                src={CERTIFICATE_ARCHIVE.url}
                style={[s.linkText, {flexShrink: 0}]}
              >
                View Certificate Archive
              </Link>
            </View>
            <Text style={[s.bodyMuted, {marginBottom: 8}]}>
              {CERTIFICATE_ARCHIVE.note}
            </Text>
          </View>
          {CERTIFICATIONS_AND_LEARNING.map((cert, idx) => (
            <View
              key={cert.id}
              wrap={false}
              style={{
                paddingVertical: 5,
                paddingHorizontal: idx % 2 === 0 ? 0 : 4,
                borderTopWidth: 0.5,
                borderTopColor: C.borderLight,
                backgroundColor: idx % 2 === 0 ? 'transparent' : C.cream,
              }}
            >
              <View style={s.rowBetween}>
                <Text
                  style={[
                    s.rowLeft,
                    {fontSize: 9.5, fontWeight: 700, color: C.plum},
                  ]}
                >
                  {cert.title}
                </Text>
                <Text
                  style={[
                    s.rowRight,
                    {fontSize: 8.3, color: C.darkViolet},
                  ]}
                >
                  {cert.kindLabel} · {cert.dateOrSession}
                </Text>
              </View>
              <Text style={{fontSize: 8.6, color: C.sageInk, marginTop: 1}}>
                {cert.provider}
                {cert.recognition ? ` — ${cert.recognition}` : ''}
                {cert.credentialId ? ` · Credential ID: ${cert.credentialId}` : ''}
              </Text>
            </View>
          ))}
        </View>

        {/* 7D. Additional Achievements */}
        <View style={s.cardLavender}>
          <View wrap={false} minPresenceAhead={60}>
            <Text style={[s.h3, {marginBottom: 4}]}>Additional Achievements</Text>
          </View>
          {ADDITIONAL_ACHIEVEMENTS.map((item) => (
            <View
              key={item.id}
              wrap={false}
              style={{
                paddingVertical: 4.5,
                borderTopWidth: 0.5,
                borderTopColor: C.borderLight,
              }}
            >
              <View style={s.rowBetween}>
                <Text style={[s.rowLeft, {fontSize: 9.3, fontWeight: 700, color: C.plum}]}>
                  {item.title}
                </Text>
                <Text style={[s.rowRight, {fontSize: 8.2, color: C.accentViolet}]}>
                  {item.category} · {item.date}
                </Text>
              </View>
              <Text style={{fontSize: 8.4, color: C.sageInk}}>
                {item.organisation} — {item.description}
              </Text>
            </View>
          ))}
        </View>

        {/* SECTION 8: LEADERSHIP & COMMUNITY */}
        <View style={s.sectionHeaderSpaced} minPresenceAhead={90}>
          <Text style={s.sectionKicker}>08 · Leadership &amp; Community</Text>
          <Text style={s.sectionTitle}>{LEADERSHIP_INTRO.title}</Text>
          <Text style={s.sectionSubtitle}>{LEADERSHIP_INTRO.subtitle}</Text>
        </View>

        <Text style={[s.body, {marginBottom: 8}]}>
          {LEADERSHIP_INTRO.openingStatement}
        </Text>

        {LEADERSHIP_BLOCKS.map((block) => (
          <View
            key={block.id}
            style={
              block.surface === 'card-lavender'
                ? s.cardLavender
                : block.surface === 'card-blush'
                  ? s.cardBlush
                  : s.cardIvory
            }
            wrap={false}
          >
            <Text style={s.kickerSmall}>
              {block.numeral} · {block.heading}
            </Text>
            <Text style={[s.bodyMuted, {marginTop: 2, marginBottom: 6}]}>
              {block.summary}
            </Text>
            {block.items.map((item, idx) => (
              <View
                key={item.title}
                style={{
                  paddingTop: 5,
                  marginTop: idx === 0 ? 0 : 5,
                  borderTopWidth: 0.5,
                  borderTopColor: C.borderLight,
                }}
              >
                <View style={s.rowBetween}>
                  <Text
                    style={[
                      s.rowLeft,
                      {fontSize: 9.5, fontWeight: 700, color: C.plum},
                    ]}
                  >
                    {item.title}
                  </Text>
                  {item.meta && (
                    <Text
                      style={[
                        s.rowRight,
                        {fontSize: 8, color: C.accentViolet},
                      ]}
                    >
                      {item.meta}
                    </Text>
                  )}
                </View>
                <Text style={{fontSize: 8.5, color: C.sageInk}}>
                  {item.organisation}
                </Text>
                <Text style={[s.body, {fontSize: 8.8, marginTop: 2}]}>
                  {item.detail}
                </Text>
              </View>
            ))}
          </View>
        ))}

        {/* SECTION 9: CURRENTLY EXPLORING */}
        <View wrap={false}>
          <View style={s.sectionHeaderSpaced}>
            <Text style={s.sectionKicker}>09 · Currently Exploring</Text>
            <Text style={s.sectionTitle}>What&rsquo;s Keeping Me Curious.</Text>
          </View>

          <View style={s.twoCol}>
            <View style={s.colHalf}>
              {EXPLORING_ENTRIES.filter((_, i) => i % 2 === 0).map((entry) => (
                <View key={entry.id} style={s.cardIvory}>
                  <Text style={s.kickerSmall}>{entry.date}</Text>
                  <Text style={[s.h4, {marginTop: 2}]}>{entry.topic}</Text>
                  <Text style={s.body}>{entry.note}</Text>
                  {entry.linkUrl && (
                    <View style={s.linkRow}>
                      <Link src={entry.linkUrl} style={s.linkText}>
                        {entry.linkLabel || 'Explore'}
                      </Link>
                    </View>
                  )}
                </View>
              ))}
            </View>
            <View style={s.colHalf}>
              {EXPLORING_ENTRIES.filter((_, i) => i % 2 === 1).map((entry) => (
                <View key={entry.id} style={s.cardLavender}>
                  <Text style={s.kickerSmall}>{entry.date}</Text>
                  <Text style={[s.h4, {marginTop: 2}]}>{entry.topic}</Text>
                  <Text style={s.body}>{entry.note}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* SECTION 10: CONTACT INFORMATION & RELEVANT LINKS */}
        <View wrap={false}>
          <View style={s.sectionHeaderSpaced}>
            <Text style={s.sectionKicker}>10 · Contact &amp; Links</Text>
            <Text style={s.sectionTitle}>
              A note, a question, or an interesting idea?
            </Text>
          </View>

          <View style={s.cardBlush}>
            <Text style={[s.body, {marginBottom: 8}]}>
              I&rsquo;m always happy to connect with people who enjoy building
              things, exchanging ideas, and exploring something new.
            </Text>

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

            <Text
              style={[
                s.italicSub,
                {
                  marginTop: 10,
                  paddingTop: 8,
                  borderTopWidth: 0.6,
                  borderTopColor: C.border,
                  color: C.plum,
                  marginBottom: 0,
                },
              ]}
            >
              &ldquo;Made with curiosity, creativity and a little bit of
              strategy.&rdquo; — {PROFILE.name} · 2026
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
