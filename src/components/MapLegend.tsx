import '../styles/MapLegend.css';

export default function MapLegend() {
    return (
        <div className="map-legend">
            <h3>📋 Legenda</h3>
            <div className="legend-items">
                <div className="legend-item">
                    <div className="legend-marker high"></div>
                    <span>Tingkat Tinggi</span>
                </div>
                <div className="legend-item">
                    <div className="legend-marker medium"></div>
                    <span>Tingkat Sedang</span>
                </div>
                <div className="legend-item">
                    <div className="legend-marker low"></div>
                    <span>Tingkat Rendah</span>
                </div>
            </div>

            <div className="legend-info">
                <p>
                    <small>
                        💡 Klik marker di peta untuk melihat detail lokasi
                    </small>
                </p>
            </div>
        </div>
    );
}
