import abhinavaLogo from './abhinava-2k26-logo.optimized.webp';
import abhinavaBanner from './abhinava-2k26-banner.optimized.webp';
import vyuha from './vyuha-banner.optimized.webp';
import gitWorkshop from './git-workshop-banner.optimized.webp';
import prayoga from './prayoga-banner.optimized.webp';
import vibeVision from './vibe-vision-banner.optimized.webp';
import mlWorkshop from './ml-workshop-banner.optimized.webp';
import OngoingEventCard from './OngoingEventCard';
import abhinava from './abhinava-banner.optimized.webp';
import { DynamicFrameLayout } from '../../components/ui/dynamic-frame-layout';
import './Events_section.css';

const frames = [
  {
    name: 'ABHINAVA 2K25', logo: abhinava, banner: abhinava, accent: '#aa4016',
    tagline: 'Young Minds, Bold Solutions',
    about: 'The ISTE Student Chapter organized ABHINAVA 2K25, a two-day innovation and hackathon event on 22 and 23 December 2025 at Vishnu Institute of Technology. The event aimed to encourage students to identify real-world challenges, develop innovative ideas, and transform their solutions into practical projects. With 120+ registrations, the event began with an online quiz round conducted through Unstop, attracting participation from 100+ teams. Based on their performance, 40 teams advanced to the final stages, where they presented their ideas through pitching sessions and worked on developing their proposed solutions. The event provided students with an opportunity to demonstrate their technical knowledge, creativity, teamwork, and problem-solving skills.',
    highlights: [
      '120+ registrations',
      '100+ teams in the quiz round',
      '40 finalist teams',
      'Online quiz conducted through Unstop',
      'Idea pitching and project development rounds',
    ],
  },
  {
    name: 'Machine Learning Workshop', logo: mlWorkshop, banner: mlWorkshop, accent: '#951c82',
    tagline: 'Hands-on Learning | Explore. Learn. Build.',
    about: 'The ISTE Student Chapter conducted a two-day Machine Learning Workshop on 7 and 8 January 2026 for second-year students from the School of Computing at Vishnu Institute of Technology. The workshop aimed to introduce students to the fundamentals of Artificial Intelligence and Machine Learning through interactive sessions, practical demonstrations, and hands-on learning. The sessions covered students from IT, AIDS, CSE, CSBS, and AIML departments. Participants were guided through essential machine learning concepts, their real-world applications, and practical approaches to developing machine learning models. Interactive discussions, demonstrations, and doubt-clearing sessions helped students strengthen their understanding of machine learning and encouraged them to explore the field further.',
    highlights: [
      'Two-day technical workshop conducted on 7 and 8 January 2026',
      'Sessions for second-year School of Computing students',
      'Covered IT, AIDS, CSE, CSBS, and AIML departments',
      'Introduction to Artificial Intelligence and Machine Learning fundamentals',
      'Practical demonstrations and hands-on learning',
      'Interactive discussions and doubt-clearing sessions',
    ],
  },
  {
    name: 'Vibe & Vision',
    logo: vibeVision, banner: vibeVision, accent: '#cfe2f6',
    tagline: 'From Idea to Deployment using Antigravity, Firebase & Google AI Studio',
    about: [
      'The ISTE Student Chapter organized a technical session on “Vibe Coding in Full Stack Development: From Idea to Deployment using Antigravity, Firebase & Google AI Studio” for first-year students from AIML, AIDS, CSE, CSBS, ECE, EEE, Mechanical and Civil Engineering departments at Vishnu Institute of Technology.',
      'The session aimed to introduce students to the evolving world of AI-assisted software development and help them understand how innovative ideas can be transformed into functional applications using modern development tools. The session covered the fundamentals of Vibe Coding, an introduction to Full Stack Development, and the role of Google AI Studio, Firebase and Antigravity in building applications.',
      'Students were introduced to the complete development workflow, including idea generation, UI development, backend setup, AI integration and deployment. The session also highlighted the advantages, limitations and future scope of Vibe Coding, encouraging first-year students to explore technology, creativity and practical problem-solving from the beginning of their engineering journey.',
    ].join('\n\n'),
    highlights: [
      'Organized for first-year students from 8 engineering departments.',
      'Introduction to Vibe Coding and Full Stack Development.',
      'Hands-on concepts using Google AI Studio.',
      'Exploring Firebase for backend development.',
      'Introduction to Antigravity for AI-assisted application building.',
      'Understanding the complete workflow from idea generation to deployment.',
      'Exploring the advantages, limitations and future of Vibe Coding.',
    ],
  },
  {
    name: 'PRAYOGA 2K26', logo: prayoga, banner: prayoga, accent: '#192237',
    tagline: 'Turn Your Ideas Into Prototypes',
    about: [
      'The ISTE Student Chapter organized PRAYOGA 2K26, a two-day hackathon for first-year B.Tech students on 11 and 12 March 2026 at Vishnu Institute of Technology. The event aimed to encourage students to transform their innovative ideas into working prototypes that address real-world problems.',
      'The hackathon was conducted in two rounds. In the first round, teams registered through Unstop and completed an online assessment. Based on their performance, 40 teams were shortlisted for the final hackathon. During the final round, students worked in teams to develop real-world projects, applying their creativity and technical knowledge. Many teams utilized Artificial Intelligence tools and Vibe Coding techniques to accelerate their development process.',
      'The event provided first-year students with an excellent opportunity to gain practical experience in prototyping, teamwork, presentation and problem-solving. PRAYOGA successfully fostered innovation, collaboration and hands-on learning among budding engineers.',
    ].join('\n\n'),
    highlights: [
      'Two-day hackathon conducted on 11 and 12 March 2026.',
      'Organized exclusively for first-year B.Tech students.',
      'Online assessment conducted through Unstop.',
      '40 teams shortlisted for the final hackathon.',
      'Real-world project development in teams.',
      'Utilization of Artificial Intelligence tools and Vibe Coding.',
      'Hands-on experience in prototyping, teamwork and presentation.',
    ],
  },
  { name: 'Git & GitHub Workshop', logo: gitWorkshop, banner: gitWorkshop, accent: '#fae28e', about: 'The ISTE Student Chapter conducted a hands-on Git & GitHub Workshop on 19 and 20 August 2026 for students from CSE, IT, CSBS, AI&ML, and AI&DS. Practical demonstrations introduced version control, essential Git commands, and the Git workflow. Participants created and managed GitHub repositories and practised commit, push, pull, and clone operations. Interactive exercises and discussions helped students clarify doubts and strengthen their understanding of version control in software development.' },
  { name: 'Vyuha', logo: vyuha, banner: vyuha, accent: '#f7f1e5', about: 'Vyuha - The Business & Strategy Challenge was a three-day ISTE Student Chapter event held from 28 to 30 September 2026 for second- and third-year students. Day 1 introduced business fundamentals, entrepreneurship, and the Business Model Canvas. Day 2 featured six business case studies and an auction activity focused on competition, negotiation, and decision-making. On Day 3, teams pitched business ideas covering the problem, solution, business model, market opportunity, feasibility, and competitors. Evaluation and prize distribution concluded the event, which helped participants practise strategic thinking, problem-solving, and communication.' },
];

const ongoingEvents = [{ name: 'ABHINAVA 2K26', registrationUrl: './abhinava-2k26.html', tagline: 'Dare to Enter. Think to Conquer', about: 'ABHINAVA 2K26 is a multi-day hackathon presented by the ISTE Student Chapter at Vishnu Institute of Technology. Drawing on the story of Abhimanyu and the Chakravyuha in the Mahabharata, the event challenges teams to make strategic decisions under pressure. The competition revolves around three pillars — BUILD. STRATEGY. MARKET. Teams explore problem statements of varying difficulty and use virtual funds to bid on the challenge they want to tackle. Strategy starts with that first bid as teams weigh the potential of each problem against their budget and strengths. In the 24-hour finale, newcomers and experienced teams alike build a working solution and demonstrate its technical merit, originality, and market relevance.', logo: abhinavaLogo, banner: abhinavaBanner, accent: '#aa4016' }];

function OngoingEvents() {
  return (
    <section className="chapter-ongoing" id="ongoing-events" aria-labelledby="ongoing-title">
      <h3 id="ongoing-title">Ongoing Events</h3>
      {ongoingEvents.length ? ongoingEvents.map(event => (
        <OngoingEventCard key={event.name} event={event} />
      )) : (
        <div className="chapter-ongoing__empty">
          <p>No ongoing events are listed.</p>
          <a href="#past-events">Explore past events <span aria-hidden="true">↓</span></a>
        </div>
      )}
    </section>
  );
}
export default function EventsSection() {
  return (
    <section className="chapter-events" id="events" aria-labelledby="events-title" tabIndex={-1}>
      <div className="chapter-events__content">
        <h2 id="events-title">Events</h2>
        <OngoingEvents />
        <div id="past-events" tabIndex={-1}><DynamicFrameLayout frames={frames} /></div>
      </div>
    </section>
  );
}
