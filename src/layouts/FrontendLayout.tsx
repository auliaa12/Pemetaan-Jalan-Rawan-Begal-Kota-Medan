import { ReactNode } from 'react';
import Navbar from '../components/Navbar';

interface FrontendLayoutProps {
    children: ReactNode;
}

export default function FrontendLayout({ children }: FrontendLayoutProps) {
    return (
        <div className="frontend-layout">
            <Navbar />
            <main className="frontend-content">
                {children}
            </main>
        </div>
    );
}
