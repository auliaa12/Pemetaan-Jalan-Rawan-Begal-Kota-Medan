import FrontendLayout from '../layouts/FrontendLayout';
import '../styles/Education.css';

export default function Education() {
    return (
        <FrontendLayout>
            <div className="education-page">
                <div className="education-hero">
                    <h1>📚 Edukasi Keamanan</h1>
                    <p>Pelajari cara melindungi diri dari tindak kejahatan begal di Kota Medan</p>
                </div>

                <div className="education-content">
                    {/* Tips Menghindari Begal */}
                    <section className="education-section">
                        <h2>🛡️ Tips Menghindari Begal</h2>
                        <div className="tips-grid">
                            <div className="tip-card">
                                <div className="tip-icon">🌙</div>
                                <h3>Hindari Jalan Sepi & Gelap</h3>
                                <p>Gunakan jalan utama yang ramai dan terang benderang, terutama saat malam hari. Hindari jalan pintas yang sepi.</p>
                            </div>

                            <div className="tip-card">
                                <div className="tip-icon">👀</div>
                                <h3>Selalu Waspada</h3>
                                <p>Perhatikan sekitar Anda. Hindari bermain handphone atau mendengar musik terlalu keras saat di jalan.</p>
                            </div>

                            <div className="tip-card">
                                <div className="tip-icon">💎</div>
                                <h3>Jangan Pamer Barang Berharga</h3>
                                <p>Simpan handphone, perhiasan, dan barang berharga lainnya di tempat yang tidak terlihat.</p>
                            </div>

                            <div className="tip-card">
                                <div className="tip-icon">👥</div>
                                <h3>Berjalan Bersama</h3>
                                <p>Lebih aman berjalan atau berkendara bersama teman. Hindari bepergian sendirian di malam hari.</p>
                            </div>

                            <div className="tip-card">
                                <div className="tip-icon">📱</div>
                                <h3>Aktifkan GPS Tracking</h3>
                                <p>Gunakan aplikasi tracking atau bagikan lokasi real-time kepada keluarga saat bepergian jauh.</p>
                            </div>

                            <div className="tip-card">
                                <div className="tip-icon">🏍️</div>
                                <h3>Simpan Barang Aman</h3>
                                <p>Saat berkendara, simpan tas di depan atau di dalam bagasi. Jangan gantung di pundak atau stang motor.</p>
                            </div>
                        </div>
                    </section>

                    {/* Apa yang Harus Dilakukan */}
                    <section className="education-section">
                        <h2>🆘 Jika Mengalami Pembegalan</h2>
                        <div className="action-steps">
                            <div className="action-step">
                                <div className="step-number">1</div>
                                <div className="step-content">
                                    <h3>Jangan Melawan</h3>
                                    <p>Keselamatan Anda lebih penting daripada harta benda. Jangan melawan pelaku yang mungkin bersenjata.</p>
                                </div>
                            </div>

                            <div className="action-step">
                                <div className="step-number">2</div>
                                <div className="step-content">
                                    <h3>Serahkan Barang</h3>
                                    <p>Jika diminta, serahkan barang berharga dengan tenang. Jangan membuat gerakan tiba-tiba.</p>
                                </div>
                            </div>

                            <div className="action-step">
                                <div className="step-number">3</div>
                                <div className="step-content">
                                    <h3>Ingat Ciri-Ciri Pelaku</h3>
                                    <p>Perhatikan dan ingat ciri fisik, pakaian, kendaraan, dan nomor polisi (jika ada) pelaku.</p>
                                </div>
                            </div>

                            <div className="action-step">
                                <div className="step-number">4</div>
                                <div className="step-content">
                                    <h3>Segera Lapor</h3>
                                    <p>Hubungi polisi (110) atau datang ke kantor polisi terdekat untuk membuat laporan.</p>
                                </div>
                            </div>

                            <div className="action-step">
                                <div className="step-number">5</div>
                                <div className="step-content">
                                    <h3>Blokir Rekening & Kartu</h3>
                                    <p>Segera hubungi bank untuk memblokir ATM, kartu kredit, dan mobile banking Anda.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Waktu Rawan */}
                    <section className="education-section info-box">
                        <h2>⏰ Waktu & Tempat Rawan Begal</h2>
                        <div className="info-columns">
                            <div className="info-column">
                                <h3>Waktu Rawan</h3>
                                <ul>
                                    <li>🌙 Malam hari (19:00 - 02:00)</li>
                                    <li>🌅 Dini hari (03:00 - 05:00)</li>
                                    <li>🏙️ Jam pulang kerja (17:00 - 19:00)</li>
                                </ul>
                            </div>
                            <div className="info-column">
                                <h3>Lokasi Rawan</h3>
                                <ul>
                                    <li>🛣️ Jalan sepi dan minim penerangan</li>
                                    <li>🌳 Area dengan banyak pepohonan</li>
                                    <li>🏚️ Dekat gang atau jalan buntu</li>
                                    <li>🚧 Area konstruksi atau pembangunan</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Kontak Darurat */}
                    <section className="education-section cta-section">
                        <h2>📞 Butuh Bantuan?</h2>
                        <p>Lihat nomor darurat dan kontak pihak berwajib di halaman Kontak</p>
                        <a href="/kontak" className="btn-cta">
                            Lihat Kontak Darurat →
                        </a>
                    </section>
                </div>
            </div>
        </FrontendLayout>
    );
}
