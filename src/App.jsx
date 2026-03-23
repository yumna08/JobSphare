import React, { useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Navbar, Hero } from './components/Header';
import { JobCard, JobFilters } from './components/JobComponents';
import SavedJobsSidebar from './components/SavedJobsSidebar';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import JobDetailsPage from './pages/JobDetailsPage';
import useJobStore from './store/useJobStore';

const Dashboard = () => {
  const { jobs, filters } = useJobStore();

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const categoryMatch = filters.category === 'All' || job.category === filters.category;
      const typeMatch = filters.type === 'All' || job.type === filters.type;
      return categoryMatch && typeMatch;
    });
  }, [jobs, filters]);

  return (
    <div className="min-h-screen font-inter bg-[#F8F9FB] pb-20">
      <Navbar />
      <Hero />

      <main className="max-w-[1440px] mx-auto px-12 lg:px-24 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          <section className="lg:col-span-3 hidden lg:block bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm h-fit sticky top-24">
            <JobFilters />
          </section>

          <section className="lg:col-span-6 space-y-8">
            <div className="flex items-center justify-between mb-4 px-2">

              <div className="flex items-center gap-3 text-xs font-extrabold text-slate-400 bg-white px-6 py-3 rounded-xl border border-slate-100 shadow-sm uppercase tracking-wider">
                Sort by: <span className="text-[#0034D1] cursor-pointer">Newest</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {filteredJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}

              {filteredJobs.length === 0 && (
                <div className="bg-white p-20 rounded-[40px] border border-slate-100 text-center shadow-sm">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-dashed border-slate-200">
                    <span className="text-5xl text-slate-300">🔍</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-800 mb-4">No jobs matched your filters</h3>
                  <p className="text-slate-500 font-medium">Try adjusting your search or filters to find more opportunities.</p>
                </div>
              )}
            </div>
          </section>

          <aside className="lg:col-span-3">
            <SavedJobsSidebar />
          </aside>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/job/:id" element={<JobDetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
