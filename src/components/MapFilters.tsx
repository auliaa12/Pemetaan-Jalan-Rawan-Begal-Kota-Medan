import type { FilterState } from '../types';
import { RiskLevel } from '../types';
import '../styles/MapFilters.css';

interface MapFiltersProps {
    filters: FilterState;
    setFilters: (filters: FilterState) => void;
    districts: string[];
}

export default function MapFilters({ filters, setFilters, districts }: MapFiltersProps) {
    const handleDistrictChange = (district: string) => {
        setFilters({
            ...filters,
            district: district === '' ? null : district
        });
    };

    const handleRiskLevelToggle = (riskLevel: RiskLevel) => {
        const newRiskLevels = filters.riskLevels.includes(riskLevel)
            ? filters.riskLevels.filter(rl => rl !== riskLevel)
            : [...filters.riskLevels, riskLevel];

        setFilters({
            ...filters,
            riskLevels: newRiskLevels
        });
    };

    const clearFilters = () => {
        setFilters({
            district: null,
            riskLevels: [RiskLevel.LOW, RiskLevel.MEDIUM, RiskLevel.HIGH]
        });
    };

    return (
        <div className="map-filters">
            <h3>🔍 Filter</h3>

            <div className="filter-group">
                <label htmlFor="district-filter">Kecamatan</label>
                <select
                    id="district-filter"
                    value={filters.district || ''}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                >
                    <option value="">Semua Kecamatan</option>
                    {districts.map(district => (
                        <option key={district} value={district}>
                            {district}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>Tingkat Kerawanan</label>
                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={filters.riskLevels.includes(RiskLevel.HIGH)}
                            onChange={() => handleRiskLevelToggle(RiskLevel.HIGH)}
                        />
                        <span className="checkbox-text">🔴 Tinggi</span>
                    </label>

                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={filters.riskLevels.includes(RiskLevel.MEDIUM)}
                            onChange={() => handleRiskLevelToggle(RiskLevel.MEDIUM)}
                        />
                        <span className="checkbox-text">🟡 Sedang</span>
                    </label>

                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={filters.riskLevels.includes(RiskLevel.LOW)}
                            onChange={() => handleRiskLevelToggle(RiskLevel.LOW)}
                        />
                        <span className="checkbox-text">🟢 Rendah</span>
                    </label>
                </div>
            </div>

            <button onClick={clearFilters} className="btn-clear-filters">
                ↺ Reset Filter
            </button>
        </div>
    );
}
