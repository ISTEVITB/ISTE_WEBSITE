import vijethaPortrait from './i-v-v-vijetha.optimized.webp';
import bharathKumarPortrait from './r-bharath-kumar.optimized.webp';
import kiranVarmaPortrait from './kiran-varma.optimized.webp';
import srideviPortrait from './m-sridevi.optimized.webp';
import anushaPortrait from './s-anusha.optimized.webp';
import harshaPortrait from './g-harsha-vardhan.optimized.webp';
import civilPortrait from './ch-bharath-chandra.optimized.webp';
import mechanicalPortrait from './j-chandra-sekhar.optimized.webp';
import suriBabuPortrait from './suri-babu-joga.webp';
import AccordionGallery from './AccordionGallery';
import './FacultySection.css';

const branches = [
  ['CSE', anushaPortrait, 'S.Anusha', 'Assistant Professor'], ['AI&ML', srideviPortrait, 'M.Sridevi', 'Assistant Professor'], ['AI&DS', kiranVarmaPortrait, 'Kiran Varma', 'Assistant Professor'],
  ['IT & CSBS', harshaPortrait, 'G Harsha Vardhan', 'Assistant Professor'], ['ECE', bharathKumarPortrait, 'R. BHARATH KUMAR', 'Assistant Professor'],
  ['EEE', vijethaPortrait, 'I.V.V. VIJETHA', 'Assistant Professor'], ['Mechanical', mechanicalPortrait, 'J Chandra Sekhar', 'Assistant Professor'], ['Civil', civilPortrait, 'Ch.Bharath Chandra', 'Assistant Professor'],
  ['Basic Science department', suriBabuPortrait, 'Dr. SURI BABU JOGA', 'Assistant Professor'],
];
const items = branches.map(([label, photo, name, designation]) => ({
  label,
  name,
  designation,
  portrait: typeof photo !== "number",
  image: typeof photo === 'number' ? 'https://picsum.photos/id/' + photo + '/900/1200' : photo,
  alt: typeof photo === 'number' ? 'Landscape backdrop for ' + label : 'Portrait of ' + name,
}));

export default function FacultySection() {
  return (
    <section className="chapter-section" id="faculty-coordinators" aria-labelledby="faculty-title">
      <h2 id="faculty-title">Faculty Coordinators</h2>
      <AccordionGallery items={items} defaultIndex={2} expandRatio={0.52}
        trigger="hover" accentColor="#C6D3FF" overlayColor="#000000" />
    </section>
  );
}
