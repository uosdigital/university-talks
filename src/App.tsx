import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UniversityTalks from './components/UniversityTalks';
import GraduationMenu from './components/GraduationMenu';
import GraduationCeremoniesOverview from './components/GraduationCeremoniesOverview';
import GraduationSchedule from './components/GraduationSchedule';
import SchoolReceptions from './components/SchoolReceptions';
import SchoolReceptionsOverview from './components/SchoolReceptionsOverview';
import GraduationFurtherInfo from './components/GraduationFurtherInfo';
import GraduationPlanYourDay from './components/GraduationPlanYourDay';
import ceremonies12January2027 from './data/ceremonies-12-january-2027.json';
import ceremonies13January2027 from './data/ceremonies-13-january-2027.json';
import ceremonies14January2027 from './data/ceremonies-14-january-2027.json';
import receptions12January2027 from './data/receptions-12-january-2027.json';
import receptions13January2027 from './data/receptions-13-january-2027.json';
import receptions14January2027 from './data/receptions-14-january-2027.json';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UniversityTalks />} />
        <Route path="/menu" element={<GraduationMenu />} />
        <Route path="/ceremonies" element={<GraduationCeremoniesOverview />} />
        <Route path="/ceremonies/12-january-2027" element={<GraduationSchedule day={ceremonies12January2027} />} />
        <Route path="/ceremonies/13-january-2027" element={<GraduationSchedule day={ceremonies13January2027} />} />
        <Route path="/ceremonies/14-january-2027" element={<GraduationSchedule day={ceremonies14January2027} />} />
        <Route path="/receptions" element={<SchoolReceptionsOverview />} />
        <Route path="/receptions/12-january-2027" element={<SchoolReceptions day={receptions12January2027} />} />
        <Route path="/receptions/13-january-2027" element={<SchoolReceptions day={receptions13January2027} />} />
        <Route path="/receptions/14-january-2027" element={<SchoolReceptions day={receptions14January2027} />} />
        <Route path="/plan-your-day" element={<GraduationPlanYourDay />} />
        <Route path="/further-information" element={<GraduationFurtherInfo />} />
      </Routes>
    </BrowserRouter>
  );
}
