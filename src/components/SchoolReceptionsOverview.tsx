import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from './PageHeader';
import receptions12January2027 from '../data/receptions-12-january-2027.json';
import receptions13January2027 from '../data/receptions-13-january-2027.json';
import receptions14January2027 from '../data/receptions-14-january-2027.json';

const RECEPTION_PAGES = [
  { date: receptions12January2027.date, path: '/receptions/12-january-2027' },
  { date: receptions13January2027.date, path: '/receptions/13-january-2027' },
  { date: receptions14January2027.date, path: '/receptions/14-january-2027' },
];

const SchoolReceptionsOverview: React.FC = () => {
  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden text-white"
      style={{ backgroundColor: '#24135F' }}
    >
      <header className="w-full flex-shrink-0 px-14 pt-14">
        <PageHeader backTo="/menu" backLabel="Back to menu" />
        <div className="mb-8 mt-12">
          <h1 className="break-words text-[2.8125rem] font-source-serif-pro font-bold leading-tight">
            School receptions
          </h1>
        </div>
      </header>

      <main className="min-h-0 w-full flex-1 overflow-x-hidden overflow-y-auto px-14 py-4">
        <nav aria-label="School reception dates">
          <ul className="flex w-full flex-col">
            {RECEPTION_PAGES.map((reception, index) => (
              <li
                key={reception.path}
                className={index < RECEPTION_PAGES.length - 1 ? 'mb-8 border-b border-white pb-8' : 'pb-2'}
              >
                <Link
                  to={reception.path}
                  className="break-words text-[2.34375rem] font-source-serif-pro font-bold text-white underline-offset-4 transition-opacity hover:opacity-80 hover:underline"
                >
                  {reception.date}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <footer className="w-full flex-shrink-0" style={{ backgroundColor: '#7100FF' }}>
        <Link
          to="/menu"
          className="flex w-full items-center gap-5 px-14 py-8 text-[2.34375rem] font-source-serif-pro font-bold text-white transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-[3.125rem] w-[3.125rem] flex-shrink-0" aria-hidden="true" />
          <span>Back to menu</span>
        </Link>
      </footer>
    </div>
  );
};

export default SchoolReceptionsOverview;
