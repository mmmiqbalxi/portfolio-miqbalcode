import { useState } from 'react'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const About = () => {
  const [selectedImg, setSelectedImg] = useState(null);

    const [formData, setFormData] = useState({
      nama: '',
      email: '',
      pesan: ''
    });

    const handleInputChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const kirimWhatsApp = (e) => {
      e.preventDefault();
      const pesanWA = `Halo Iqbal, nama saya ${formData.nama}. %0A%0A${formData.pesan} %0A%0AEmail saya: ${formData.email}`;
      window.open(`https://wa.me/6283103208436?text=${pesanWA}`, '_blank'); 
    };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900">
      <div className="max-w-5xl mx-auto py-5 px-5">

        <Link to="/" className="inline-flex items-center gap-2 text-white hover-shadow bg-slate-800 px-6 py-2 rounded-lg mb-8 text-sm font-medium">
          <i className="bx bx-arrow-back text-lg"></i>
          Kembali
        </Link>

        <section className="mb-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center md:items-start text-center md:text-left">

                <div className="md:col-span-4 flex justify-center md:justify-start">
                    <img src="/assets/img/profile.jpeg" className="w-48 h-48 object-cover" alt="Muhamad Iqbal" />
                </div>

                <div className="md:col-span-8">
                    <h1 className="text-2xl md:text-4xl font-bold mb-4 tracking-tight text-slate-900">
                        Hi, I'm Muhamad Iqbal.
                    </h1>
                    <p className="text-slate-800 leading-relaxed max-w-xl mx-auto md:mx-0">Biasa di Panggil Iqbal, Pelajar SMK Jurusan Rekayasa Perangkat Lunak/RPL dengan pengalaman praktik di industri IT. Berfokus pada pengembangan aplikasi web, saya terbiasa menangani alur pengembangan mulai dari perancangan hingga implementasi.
                    </p>
                </div>

            </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16">
          <div className="md:col-span-4 text-slate-800 font-bold text-sm uppercase">
            My Story <i className="bx bx-arrow text-lg"></i>
          </div>
          <div className="md:col-span-8 text-slate-800 leading-relaxed space-y-6">
            <p>
              Perjalanan saya dimulai dari pendidikan vokasi di mana saya pertama kali mengenal komputer dan pemrograman dasar. Pengalaman praktik kerja lapangan/PKL di industri IT semakin mengasah kemampuan saya dalam bidang IT dan bekerja secara profesional dalam tim.
            </p>
            <p>
              Saya memiliki minat besar untuk menjadi Full-Stack Developer. Bagi saya, setiap project adalah kesempatan untuk menguji kemampuan saya. Di luar sekolah, saya sering meluangkan waktu 
              untuk membantu teman atau project mandiri untuk mengasah skills dan juga untuk portfolio saya.
            </p>

            <div className="pt-6 border-t border-slate-400">
                <p className="text-base italic mb-3 text-slate-800">
                  "Butuh bantuan atau sekadar ingin berdiskusi mengenai teknologi? 
                  Saya selalu terbuka untuk kolaborasi."
                </p>
                <div className="text-slate-800 italic">
                  Hubungi saya via {' '}
                  <a href="https://wa.me/6283103208436" className="border-b-2 border-slate-900 hover:text-indigo-600 hover:border-indigo-600 transition-all pb-0.5 font-bold">WhatsApp</a>
                  {' '} atau {' '}
                  <a href="mailto:muhamadiqbalcode@gmail.com" className="border-b-2 border-slate-900 hover:text-indigo-600 hover:border-indigo-600 transition-all pb-0.5 font-bold">Email</a>
                </div>
              </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-14">
          <div className="md:col-span-4 text-slate-800 font-bold text-sm uppercase">
            Technologies I Use
          </div>
          <div className="md:col-span-8">
            <div className="flex flex-wrap gap-2">
              {['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'Node JS', 'React JS', 'PHP', 'Laravel', 'Breeze', 'Filament', 'Livewire', 'MySQL', 'Git', 'Vercel'].map(skill => (
                <span key={skill} className="px-4 py-2 bg-slate-800 rounded-lg text-sm font-medium text-white">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
        <div className="md:col-span-4 text-slate-800 font-bold text-sm uppercase">
            Contact Me
        </div>
        <div className="md:col-span-8">
            <form action="https://formspree.io/f/id-formspree-mu" method="POST" className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" name="nama" placeholder="Nama Lengkap" required onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-400 transition-all " />
                <input type="email" name="email" placeholder="Alamat Email" required onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-400 transition-all" />
            </div>

            <textarea name="pesan" rows="4" placeholder="Tulis pesan atau tawaran project di sini..." required onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-400 transition-all resize-none"></textarea>

            <div className="flex flex-col md:flex-row gap-3">
                <button type="submit" className="flex-1 bg-slate-800 text-white font-bold py-3 rounded-xl hover:bg-slate-700 transition-all text-sm flex items-center justify-center gap-2 shadow-sm">
                  <i className="bx bx-envelope text-lg"></i> Kirim Pesannya via Email
                </button>

                <button type="button" onClick={kirimWhatsApp} className="flex-1 bg-slate-800 text-white font-bold py-3 rounded-xl hover:bg-slate-700 transition-all text-sm flex items-center justify-center gap-2">
                  <i className="bx bxl-whatsapp text-lg"></i> Kirim Pesannya via WhatsApp
                </button>
            </div>

            </form>
        </div>
        </section>

        <section className="mb-16 px-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div onClick={() => setSelectedImg('/assets/img/certs/pkl-1.jpeg')} className="aspect-video overflow-hidden cursor-zoom-in group border border-slate-100 relative">
                    <img src="/assets/img/certs/pkl-1.jpeg" className="w-full h-full object-cover" alt="Visual 1" />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                        Lihat Detail
                    </div>
                </div>

                <div onClick={() => setSelectedImg('/assets/img/certs/pkl-2.jpg')} className="aspect-video overflow-hidden cursor-zoom-in group border border-slate-100 relative">
                    <img src="/assets/img/banner.jpg" className="w-full h-full object-cover" alt="Visual 2" />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                        Lihat Detail
                    </div>
                </div>

                <div onClick={() => setSelectedImg('/assets/img/certs/muhamad-iqbal.png')} className="aspect-video overflow-hidden cursor-zoom-in group border border-slate-100 relative">
                    <img src="/assets/img/certs/muhamad-iqbal.png" className="w-full h-full object-cover" alt="Visual 3" />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-slate-800 text-sm pointer-events-none">
                      <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                        Klik untuk memperbesar
                      </div>
                    </div>
                </div>

            </div>
        </section>

        <Footer />

        {selectedImg && (
          <div onClick={() => setSelectedImg(null)} className="fixed inset-0 bg-white/95 z-50 flex items-center justify-center p-6 cursor-zoom-out animate-fadeIn">
            <img src={selectedImg} className="max-w-full max-h-full shadow-2xl border border-slate-100" alt="Enlarged Visual" />
          </div>
        )}

      </div>
    </div>
  )
}

export default About