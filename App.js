import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Search, 
  PlusCircle, 
  Clock, 
  MapPin, 
  User, 
  Briefcase, 
  CheckCircle,
  AlertCircle,
  Calendar,
  Filter,
  Info,
  Trash2
} from 'lucide-react';

const App = () => {
  // Data dikosongkan agar pengguna bisa mulai mengisi sendiri
  const [items, setItems] = useState([]);

  const [formData, setFormData] = useState({
    namaBarang: '',
    namaPemilik: '',
    kelas: '',
    deskripsi: '',
    lokasi: '',
    waktu: '',
    opsi: 'Hilang'
  });

  const [filter, setFilter] = useState('Semua');
  const [showForm, setShowForm] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();

  const newItem = {
    ...formData,
    id: Date.now(),
    status: formData.opsi === 'Hilang' ? 'Belum Ditemukan' : 'Tersimpan'
  };

  // 🔵 KIRIM DATA KE GOOGLE SHEET
  await fetch("https://script.google.com/macros/s/AKfycby-m0u7vksAH3kD0ur_xaxPBvjY7GGOp-V185WH1uYXt1J4dc-EW4D7rK3KqiP77Qwy/exec", {
    method: "POST",
    body: JSON.stringify(formData),
    headers: {
      "Content-Type": "application/json"
    }
  });

  // Tampilkan di website
  setItems([newItem, ...items]);

  // Reset form
  setFormData({
    namaBarang: '',
    namaPemilik: '',
    kelas: '',
    deskripsi: '',
    lokasi: '',
    waktu: '',
    opsi: 'Hilang'
  });

  setShowForm(false);
};

    setItems([newItem, ...items]);
    setFormData({
      namaBarang: '',
      namaPemilik: '',
      kelas: '',
      deskripsi: '',
      lokasi: '',
      waktu: '',
      opsi: 'Hilang'
    });
    setShowForm(false);
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const filteredItems = items.filter(item => 
    filter === 'Semua' ? true : item.opsi === filter
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header Area */}
      <header className="bg-gradient-to-r from-blue-800 to-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative group">
              {!imgError ? (
                <img 
                  src="https://smasa-magetan.sch.id/wp-content/uploads/2023/06/LOGO-SMA-NEGERI-1-MAGETAN-258x300.png" 
                  alt="Logo SMAN 1 Magetan" 
                  className="h-16 w-auto bg-white p-1 rounded-xl shadow-inner transition-transform group-hover:scale-105"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="h-16 w-16 bg-yellow-400 rounded-xl flex items-center justify-center shadow-inner border-2 border-white">
                   <Package className="text-blue-900" size={32} />
                </div>
              )}
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tighter leading-none uppercase">SIBITAN SMASA</h1>
              <p className="text-blue-100 text-xs opacity-90 font-medium">Sistem Informasi Barang Titipan & Hilang</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] font-bold bg-yellow-400 text-blue-900 px-2 py-0.5 rounded shadow-sm">
                  SMAN 1 MAGETAN
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setShowForm(!showForm)}
              className={`flex items-center gap-2 font-bold py-2.5 px-6 rounded-full transition-all shadow-lg active:scale-95 ${
                showForm 
                ? 'bg-white text-blue-700 hover:bg-slate-100' 
                : 'bg-yellow-400 text-blue-900 hover:bg-yellow-500'
              }`}
            >
              {showForm ? <Search size={18} /> : <PlusCircle size={18} />}
              {showForm ? 'Lihat Daftar' : 'Lapor Barang'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {showForm ? (
          /* Form Section */
          <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 border border-slate-100">
            <div className="bg-yellow-400 p-6 text-center">
              <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tight">Formulir Pelaporan</h2>
              <p className="text-blue-800 text-sm font-medium italic opacity-80">Masukkan data barang dengan teliti</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Pilih Opsi</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, opsi: 'Hilang'})}
                      className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all font-bold ${
                        formData.opsi === 'Hilang' 
                        ? 'border-red-500 bg-red-50 text-red-700 shadow-md' 
                        : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      <AlertCircle size={20} /> Barang Hilang
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({...formData, opsi: 'Titip'})}
                      className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all font-bold ${
                        formData.opsi === 'Titip' 
                        ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md' 
                        : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      <Briefcase size={20} /> Titip Barang
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Nama Barang</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Contoh: Kunci Motor"
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none"
                    value={formData.namaBarang}
                    onChange={(e) => setFormData({...formData, namaBarang: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Nama Pemilik/Pelapor</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Nama Lengkap"
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none"
                    value={formData.namaPemilik}
                    onChange={(e) => setFormData({...formData, namaPemilik: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Kelas</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Contoh: XII MIPA 2"
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none"
                    value={formData.kelas}
                    onChange={(e) => setFormData({...formData, kelas: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Lokasi</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Lokasi penemuan / penitipan"
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none"
                    value={formData.lokasi}
                    onChange={(e) => setFormData({...formData, lokasi: e.target.value})}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Tanggal & Waktu</label>
                  <input 
                    required
                    type="datetime-local" 
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none"
                    value={formData.waktu}
                    onChange={(e) => setFormData({...formData, waktu: e.target.value})}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Deskripsi Barang</label>
                  <textarea 
                    required
                    rows="3"
                    placeholder="Jelaskan detail barang (warna, merk, ciri khusus)..."
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all outline-none resize-none"
                    value={formData.deskripsi}
                    onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 text-lg group"
              >
                <CheckCircle size={24} className="group-hover:scale-110 transition-transform" /> Simpan Laporan
              </button>
            </form>
          </div>
        ) : (
          /* List Section */
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header List & Filter */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
              <div className="flex gap-6 items-center">
                <div className="flex -space-x-2">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg border-2 border-white">
                    <Package size={20} />
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-800 leading-none">Daftar Barang</h2>
                  <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest">{items.length} Laporan Tersedia</p>
                </div>
              </div>

              <div className="flex bg-slate-100 p-1.5 rounded-2xl w-full md:w-auto">
                {['Semua', 'Hilang', 'Titip'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilter(type)}
                    className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-black transition-all ${
                      filter === type 
                      ? 'bg-white text-blue-700 shadow-md' 
                      : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden flex flex-col">
                    <div className="p-7 flex-1">
                      <div className="flex justify-between items-start mb-6">
                        <div className={`p-4 rounded-[1.25rem] ${item.opsi === 'Hilang' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                          {item.opsi === 'Hilang' ? <AlertCircle size={24} /> : <Briefcase size={24} />}
                        </div>
                        <button 
                          onClick={() => deleteItem(item.id)}
                          className="p-2 text-slate-200 hover:text-red-500 transition-colors"
                          title="Hapus Data"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      
                      <h3 className="text-xl font-black text-slate-800 mb-2 leading-tight group-hover:text-blue-700 transition-colors">
                        {item.namaBarang}
                      </h3>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                          <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-blue-600 border border-slate-100">
                            <User size={16} />
                          </div>
                          <div>
                            <p className="leading-none">{item.namaPemilik}</p>
                            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-black">{item.kelas}</p>
                          </div>
                        </div>
                        
                        <div className="bg-slate-50 p-4 rounded-2xl relative border border-slate-100">
                          <p className="text-xs text-slate-500 leading-relaxed font-medium">
                            {item.deskripsi}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-5 border-t border-slate-50">
                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                          <MapPin size={12} className="text-blue-500" /> {item.lokasi}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase justify-end tracking-tighter">
                          <Calendar size={12} className="text-blue-500" /> {new Date(item.waktu).toLocaleDateString('id-ID', {day: 'numeric', month: 'short'})}
                        </div>
                      </div>
                    </div>
                    
                    <div className={`px-7 py-4 ${item.status === 'Belum Ditemukan' ? 'bg-red-50' : 'bg-green-50'}`}>
                      <span className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                        item.status === 'Belum Ditemukan' ? 'text-red-600' : 'text-green-600'
                      }`}>
                        <div className={`w-2 h-2 rounded-full animate-pulse ${item.status === 'Belum Ditemukan' ? 'bg-red-600' : 'bg-green-600'}`}></div>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-32 flex flex-col items-center justify-center text-slate-300 bg-white rounded-[3rem] border-4 border-dashed border-slate-50">
                  <div className="bg-slate-50 p-10 rounded-full mb-6 text-slate-200">
                    <Search size={64} strokeWidth={1} />
                  </div>
                  <h3 className="text-xl font-black text-slate-400">Belum Ada Laporan</h3>
                  <p className="text-sm font-medium mt-1">Silakan klik tombol "Lapor Barang" untuk memulai</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4 group cursor-pointer">
             <div className="relative">
               <img 
                 src="https://smasa-magetan.sch.id/wp-content/uploads/2023/06/LOGO-SMA-NEGERI-1-MAGETAN-258x300.png" 
                 alt="Footer Logo" 
                 className="h-12 w-auto grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                 onError={(e) => e.target.style.display = 'none'}
               />
             </div>
             <div className="text-left">
               <p className="text-sm font-black text-slate-900 leading-none">SMAN 1 MAGETAN</p>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Layanan Kesiswaan</p>
             </div>
          </div>
          <p className="text-slate-400 text-xs font-bold tracking-tight">© 2023 SIBITAN SMASA. Managed by ICT Team Magetan.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;