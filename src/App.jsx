import { useState } from 'react'
import Card from './components/Card'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop';
import { Routes, Route, Link } from 'react-router-dom';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import { projects, certificates, modules } from './data/portfolioData'

function App() {
  const [activeTab, setActiveTab] = useState('tab1');

  return (
  <>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={
          <div className="bg-[#f6f8fd] min-h-screen">

            <div className="max-w-7xl mx-auto py-5 px-5">

              <img src="/assets/img/banner.jpg" className="rounded-xl h-48 w-full object-cover" alt="background" />

              <section className="mb-2 -mt-12">
                <div className="flex">
                  <img src="/assets/img/profile.jpeg" className="w-32 h-32 lg:w-40 lg:h-40 block mx-auto border-4 border-white rounded-full" alt="profile" />
                </div>
                <h1 className="mt-2 text-center text-black text-xl lg:text-2xl font-bold mb-1">Muhamad Iqbal</h1>
                <p className="text-center text-sm lg:text-base font-semibold text-slate-600">Junior Web Developer</p>
              </section>

              <section className="mb-3">
                <div className="flex justify-center gap-2">
                  <a href="https://linkedin.com/in/muhamad-iqbal-code" className='social-media-btn' target="_blank">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                  <a href="https://github.com/mmmiqbalxi" className='social-media-btn' target="_blank">
                    <i className="bx bxl-github"></i>
                  </a>
                  <a href="mailto:muhamadiqbalcode@gmail.com" className='social-media-btn' target="_blank">
                    <i className="bx bx-envelope"></i>
                  </a>
                  <a href="https://instagram.com/iqbalm11_" className='social-media-btn' target="_blank">
                    <i className="bx bxl-instagram"></i>
                  </a>
                  <a href="https://youtube.com/@muhamadiqbalcode" className='social-media-btn' target="_blank">
                    <i className="bx bxl-youtube"></i>
                  </a>
                </div>
              </section>

              <section className="mt-5 mb-5">
                <div className="flex justify-center gap-2">
                  <Link to="/about" className="bg-slate-800 text-white px-10 py-2 flex items-center justify-center rounded-full gap-2 text-sm font-semibold hover-shadow hover-color whitespace-nowrap flex-shrink-0">
                    <i className="bx bx-user text-xl"></i>
                    About Me!
                  </Link>
                  <a href="/assets/doc/CV_MuhamadIqbal_WebDeveloper.pdf" className="bg-slate-800 text-white px-8 py-2 flex items-center justify-center rounded-full gap-2 text-sm font-semibold hover-shadow hover-color whitespace-nowrap flex-shrink-0" target="_blank">
                    <i className="bx bx-file text-xl"></i>
                    CV
                  </a>
                </div>
              </section>

              <section className="mx-auto lg:w-7/12 w-full">
                <div className="grid grid-cols-3 justify-center gap-2">
                  <button onClick={() => setActiveTab('tab1')} className={`rounded-lg px-4 py-2 hover-shadow text-sm font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === 'tab1' ? 'bg-indigo-800 text-white' : 'bg-slate-800 text-white hover-color'}`}>
                    <span>Projects</span>
                    <span className={`flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-lg text-xs font-black ${activeTab === 'tab1' ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'}`}>
                      {projects.length}
                    </span>
                  </button>
                  <button onClick={() => setActiveTab('tab2')} className={`rounded-lg px-4 py-[12px] hover-shadow text-sm font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === 'tab2' ? 'bg-indigo-800 text-white' : 'bg-slate-800 text-white hover-color'}`}>
                    <span>Certs</span>
                    <span className={`flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-lg text-xs font-black ${activeTab === 'tab2' ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'}`}>
                      {certificates.length}
                    </span>
                  </button>
                  <button onClick={() => setActiveTab('tab3')} className={`rounded-lg px-4 py-2 hover-shadow text-sm font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === 'tab3' ? 'bg-indigo-800 text-white' : 'bg-slate-800 text-white hover-color'}`}>
                    <span>Modules</span>
                    <span className={`flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-lg text-xs font-black ${activeTab === 'tab3' ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'}`}>
                      {modules.length}
                    </span>
                  </button>
                </div>
              </section>

              <main className="mt-5">

                {activeTab === 'tab1' && (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((item) => (
                      <Card key={item.id} folder="projects" {...item} />
                    ))}
                  </div>
                )}

                {activeTab === 'tab2' && (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
                    {certificates.map((item) => (
                      <Card key={item.id} folder="certs" {...item} />
                    ))}
                  </div>
                )}

                {activeTab === 'tab3' && (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
                    {modules.map((item) => (
                      <Card key={item.id} folder="modules" {...item} />
                    ))}
                  </div>
                )}

              </main>

              <Footer />

            </div>
          </div>
        } />

        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/certs/:slug" element={<ProjectDetail />} />
        <Route path="/modules/:slug" element={<ProjectDetail />} />

        <Route path="/about" element={<About />} />

      </Routes>
  </>
  );
}

export default App