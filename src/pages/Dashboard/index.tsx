import { useEffect, useState } from 'react';
import GrokImageGenerator from '../../components/GrokImageGenerator';

interface AccountStats {
    total: number;
    active: number;
    totalQuota: number;
    usedQuota: number;
}

export default function Dashboard() {
    const [stats, setStats] = useState<AccountStats>({
        total: 0,
        active: 0,
        totalQuota: 0,
        usedQuota: 0,
    });

    useEffect(() => {
        // TODO: Load account stats from Rust backend
        setStats({
            total: 3,
            active: 2,
            totalQuota: 10000,
            usedQuota: 2340,
        });
    }, []);

    return (
        <div>
            <div className="page-header">
                <h2>Dashboard</h2>
                <p>Overview AI Gateway Manager dengan dukungan Grok</p>
            </div>

            <div className="grid" style={{ marginBottom: '30px' }}>
                <div className="card">
                    <h3>Total Accounts</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.total}</p>
                </div>
                <div className="card">
                    <h3>Active Accounts</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>{stats.active}</p>
                </div>
                <div className="card">
                    <h3>Total Quota</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalQuota.toLocaleString()}</p>
                </div>
                <div className="card">
                    <h3>Used Quota</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e94560' }}>
                        {stats.usedQuota.toLocaleString()}
                    </p>
                </div>
            </div>

            <div className="card">
                <h3>Quick Actions - Grok Image Generator</h3>
                <GrokImageGenerator />
            </div>
        </div>
    );
}
