import type { CrimeLocation } from '../types';
import { RiskLevel } from '../types';

const STORAGE_KEY = 'begal_locations';

// Initialize with some sample data for Medan
const initializeData = (): void => {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
        const sampleData: CrimeLocation[] = [
            {
                id: '1',
                streetName: 'Jl. Gatot Subroto',
                district: 'Medan Petisah',
                riskLevel: RiskLevel.HIGH,
                description: 'Rawan begal pada malam hari, terutama di sekitar area sepi',
                latitude: 3.5896,
                longitude: 98.6738,
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                streetName: 'Jl. Sisingamangaraja',
                district: 'Medan Baru',
                riskLevel: RiskLevel.MEDIUM,
                description: 'Beberapa kasus pembegalan dilaporkan di area ini',
                latitude: 3.5952,
                longitude: 98.6722,
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                streetName: 'Jl. HM Yamin',
                district: 'Medan Polonia',
                riskLevel: RiskLevel.LOW,
                description: 'Area relatif aman dengan patroli rutin',
                latitude: 3.5878,
                longitude: 98.6803,
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    }
};

// Get all locations
export const getLocations = (): CrimeLocation[] => {
    initializeData();
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

// Get location by ID
export const getLocationById = (id: string): CrimeLocation | undefined => {
    const locations = getLocations();
    return locations.find(loc => loc.id === id);
};

// Add new location
export const addLocation = (location: Omit<CrimeLocation, 'id' | 'createdAt'>): CrimeLocation => {
    const locations = getLocations();
    const newLocation: CrimeLocation = {
        ...location,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
    };
    locations.push(newLocation);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
    return newLocation;
};

// Update location
export const updateLocation = (id: string, updates: Partial<CrimeLocation>): CrimeLocation | null => {
    const locations = getLocations();
    const index = locations.findIndex(loc => loc.id === id);

    if (index === -1) return null;

    locations[index] = { ...locations[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
    return locations[index];
};

// Delete location
export const deleteLocation = (id: string): boolean => {
    const locations = getLocations();
    const filtered = locations.filter(loc => loc.id !== id);

    if (filtered.length === locations.length) return false;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
};

// Get unique districts
export const getDistricts = (): string[] => {
    const locations = getLocations();
    const districts = locations.map(loc => loc.district);
    return Array.from(new Set(districts)).sort();
};

// Get statistics
export const getStatistics = () => {
    const locations = getLocations();
    return {
        total: locations.length,
        byRiskLevel: {
            high: locations.filter(loc => loc.riskLevel === RiskLevel.HIGH).length,
            medium: locations.filter(loc => loc.riskLevel === RiskLevel.MEDIUM).length,
            low: locations.filter(loc => loc.riskLevel === RiskLevel.LOW).length
        }
    };
};
