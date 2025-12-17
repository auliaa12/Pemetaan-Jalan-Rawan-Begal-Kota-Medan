import FrontendLayout from '../layouts/FrontendLayout';
import '../styles/Contact.css';

export default function Contact() {
    return (
        <FrontendLayout>
            <div className="contact-page">
                <div className="contact-hero">
                    <h1>📞 Kontak Darurat</h1>
                    <p>Nomor penting dan kontak pihak berwajib di Kota Medan</p>
                </div>

                <div className="contact-content">
                    {/* Nomor Darurat */}
                    <section className="contact-section emergency-section">
                        <h2>🚨 Nomor Darurat Nasional</h2>
                        <div className="emergency-grid">
                            <a href="tel:110" className="emergency-card emergency-police">
                                <div className="emergency-icon">🚓</div>
                                <h3>Polisi</h3>
                                <div className="emergency-number">110</div>
                                <p>Lapor kejahatan dan keadaan darurat</p>
                            </a>

                            <a href="tel:118" className="emergency-card emergency-ambulance">
                                <div className="emergency-icon">🚑</div>
                                <h3>Ambulans</h3>
                                <div className="emergency-number">118 / 119</div>
                                <p>Layanan medis darurat</p>
                            </a>

                            <a href="tel:113" className="emergency-card emergency-fire">
                                <div className="emergency-icon">🚒</div>
                                <h3>Pemadam Kebakaran</h3>
                                <div className="emergency-number">113</div>
                                <p>Kebakaran dan evakuasi</p>
                            </a>

                            <a href="tel:129" className="emergency-card emergency-posko">
                                <div className="emergency-icon">🏥</div>
                                <h3>Posko Kesehatan</h3>
                                <div className="emergency-number">129</div>
                                <p>Informasi kesehatan 24 jam</p>
                            </a>
                        </div>
                    </section>

                    {/* Polda Sumut */}
                    <section className="contact-section">
                        <h2>🏛️ Polda Sumatera Utara</h2>
                        <div className="contact-card">
                            <h3>Polda Sumut - Call Center</h3>
                            <div className="contact-details">
                                <div className="contact-detail-item">
                                    <span className="contact-icon">📞</span>
                                    <div>
                                        <strong>Telepon</strong>
                                        <p><a href="tel:+62614567890">(061) 456-7890</a></p>
                                    </div>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="contact-icon">📱</span>
                                    <div>
                                        <strong>WhatsApp</strong>
                                        <p><a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">0812-3456-7890</a></p>
                                    </div>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="contact-icon">📧</span>
                                    <div>
                                        <strong>Email</strong>
                                        <p><a href="mailto:humas@poldasumut.go.id">humas@poldasumut.go.id</a></p>
                                    </div>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="contact-icon">📍</span>
                                    <div>
                                        <strong>Alamat</strong>
                                        <p>Jl. Sisingamangaraja No. 60, Medan</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Kantor Polisi di Medan */}
                    <section className="contact-section">
                        <h2>🏢 Kantor Polisi di Medan</h2>
                        <div className="police-stations-grid">
                            <div className="police-station-card">
                                <h3>Polrestabes Medan</h3>
                                <p className="station-address">📍 Jl. Krakatau No. 85, Medan</p>
                                <p className="station-phone">📞 <a href="tel:+62614152233">(061) 415-2233</a></p>
                                <a href="https://maps.google.com/?q=Polrestabes+Medan" target="_blank" rel="noopener noreferrer" className="btn-map">
                                    Lihat di Maps
                                </a>
                            </div>

                            <div className="police-station-card">
                                <h3>Polsek Medan Petisah</h3>
                                <p className="station-address">📍 Jl. Flamboyan, Medan Petisah</p>
                                <p className="station-phone">📞 <a href="tel:+62614567801">(061) 456-7801</a></p>
                                <a href="https://maps.google.com/?q=Polsek+Medan+Petisah" target="_blank" rel="noopener noreferrer" className="btn-map">
                                    Lihat di Maps
                                </a>
                            </div>

                            <div className="police-station-card">
                                <h3>Polsek Medan Baru</h3>
                                <p className="station-address">📍 Jl. Dr. Mansyur, Medan Baru</p>
                                <p className="station-phone">📞 <a href="tel:+62614567802">(061) 456-7802</a></p>
                                <a href="https://maps.google.com/?q=Polsek+Medan+Baru" target="_blank" rel="noopener noreferrer" className="btn-map">
                                    Lihat di Maps
                                </a>
                            </div>

                            <div className="police-station-card">
                                <h3>Polsek Medan Polonia</h3>
                                <p className="station-address">📍 Jl. Brigjend Katamso, Polonia</p>
                                <p className="station-phone">📞 <a href="tel:+62614567803">(061) 456-7803</a></p>
                                <a href="https://maps.google.com/?q=Polsek+Medan+Polonia" target="_blank" rel="noopener noreferrer" className="btn-map">
                                    Lihat di Maps
                                </a>
                            </div>

                            <div className="police-station-card">
                                <h3>Polsek Medan Kota</h3>
                                <p className="station-address">📍 Jl. Balai Kota, Medan Kota</p>
                                <p className="station-phone">📞 <a href="tel:+62614567804">(061) 456-7804</a></p>
                                <a href="https://maps.google.com/?q=Polsek+Medan+Kota" target="_blank" rel="noopener noreferrer" className="btn-map">
                                    Lihat di Maps
                                </a>
                            </div>

                            <div className="police-station-card">
                                <h3>Polsek Medan Timur</h3>
                                <p className="station-address">📍 Jl. Jamin Ginting, Medan Timur</p>
                                <p className="station-phone">📞 <a href="tel:+62614567805">(061) 456-7805</a></p>
                                <a href="https://maps.google.com/?q=Polsek+Medan+Timur" target="_blank" rel="noopener noreferrer" className="btn-map">
                                    Lihat di Maps
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* Aplikasi Darurat */}
                    <section className="contact-section apps-section">
                        <h2>📲 Aplikasi Darurat</h2>
                        <div className="apps-grid">
                            <div className="app-card">
                                <div className="app-icon">🚨</div>
                                <h3>Panic Button</h3>
                                <p>Tombol darurat yang langsung terhubung ke polisi terdekat</p>
                            </div>
                            <div className="app-card">
                                <div className="app-icon">📍</div>
                                <h3>Location Sharing</h3>
                                <p>Bagikan lokasi real-time kepada keluarga dan teman</p>
                            </div>
                            <div className="app-card">
                                <div className="app-icon">🎥</div>
                                <h3>Emergency Recorder</h3>
                                <p>Rekam video/audio otomatis saat tombol darurat ditekan</p>
                            </div>
                        </div>
                    </section>

                    {/* Pesan Penting */}
                    <section className="contact-section important-message">
                        <div className="message-box">
                            <h3>⚠️ Penting!</h3>
                            <p>Simpan nomor-nomor darurat ini di kontak Anda. Dalam keadaan darurat, setiap detik sangat berharga.</p>
                            <p><strong>Jika Anda adalah korban atau saksi kejahatan, segera hubungi 110 atau kantor polisi terdekat!</strong></p>
                        </div>
                    </section>
                </div>
            </div>
        </FrontendLayout>
    );
}
