import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { projects, certificates, modules } from '../data/portfolioData';

function ProjectDetail() {
  const { slug } = useParams();

  const [selectedImg, setSelectedImg] = useState(null);

  const allData = [...projects, ...certificates, ...modules];
  const item = allData.find((p) => p.slug === slug);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-5">
        <h1 className="text-4xl font-black mb-4">404</h1>
        <p className="mb-8">Maaf, konten nya masih proses, soon!</p>
        <Link to="/" className="bg-slate-800 text-white rounded-lg px-6 py-2 font-bold hover-shadow">
          Balik ke Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-5xl mx-auto py-5 px-5">

      <div className="flex justify-between items-center pb-5">
        <Link to="/" className="text-sm hover-shadow hover-color px-6 py-2 rounded-lg bg-slate-800 text-white">
          <i className="bx bx-undo"></i> Kembali
        </Link>

        {item.link && item.link !== "#" && (
          <a href={item.link} target="_blank" rel="noreferrer" className="text-sm px-4 py-2 rounded-lg flex items-center gap-2 hover-shadow hover-color bg-slate-800 text-white">
            Kunjungi <i className='bx bx-link-external'></i>
          </a>
        )}
      </div>

      <div 
        className="overflow-hidden mb-6 cursor-zoom-in group relative border border-slate-300 shadow-sm"
        onClick={() => setSelectedImg(item.image)}
      >
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-auto aspect-video bg-slate-400 object-contain mx-auto" 
        />

        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-slate-800 text-sm pointer-events-none">
          <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
            Klik untuk memperbesar
          </div>
        </div>
      </div>

        <section className="mb-2">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2 tracking-tight">
            {item.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag, index) => (
              <span key={index} className="bg-indigo-600 text-white px-1.5 py-0.5 text-sm mt-5 rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </section>


        <div className="mt-6 space-y-6">
          <div className="bg-white border border-slate-400 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Deskripsi</h3>
            <p className="text-sm lg:text-base text-slate-600">
              {item.description}
            </p>
          </div>

          {item.features && (
            <div className="bg-white border border-slate-400 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Apa saja fitur utamanya?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {item.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-600">
                    <i className='bx bx-check text-blue-500 text-xl'></i>
                    <span className="text-sm lg:text-base">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.tools && (
            <div className="bg-white border border-slate-400 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Tools & Tech Stack</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {item.tools.map((tool, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-600">
                    <i className='bx bx-check text-blue-500 text-xl'></i>
                    <span className="text-sm lg:text-base">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.outcomes && (
            <div className="bg-white border border-slate-400 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Apa yang saya pelajari?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {item.outcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-600">
                    <i className='bx bx-check text-blue-500 text-xl'></i>
                    <span className="text-sm lg:text-base">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {(item.youtubeId || (item.gallery && item.gallery.length > 0)) && (
          <section className="mt-12">
            <div className="flex items-center gap-2 font-bold mb-6 text-lg lg:text-xl">
              Preview <i className="bx bx-play-circle" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {item.youtubeId && (
                <div className="aspect-video w-full overflow-hidden hover-shadow bg-slate-100">
                  <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${item.youtubeId}`} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </div>
              )}

              {item.gallery && item.gallery.map((img, index) => (
                <div key={index} className="aspect-video overflow-hidden bg-slate-100 cursor-zoom-in group relative hover-shadow" onClick={() => setSelectedImg(img)}>
                  <img src={img} alt={`Preview ${index + 1}`} className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-slate-800 text-sm pointer-events-none">
                    <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                      Klik untuk memperbesar
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {selectedImg && (
        <div 
          onClick={() => setSelectedImg(null)} 
          className="fixed inset-0 bg-white/95 z-[999] flex items-center justify-center p-6 cursor-zoom-out animate-fadeIn"
        >
          <img 
            src={selectedImg} 
            className="max-w-full max-h-full shadow-2xl border border-slate-100 object-contain" 
            alt="Enlarged Visual" 
          />
        </div>
      )}
    </div>
  );
}

export default ProjectDetail;