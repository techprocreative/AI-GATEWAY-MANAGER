import { useState } from 'react';

interface Account {
    id: string;
    provider: 'grok' | 'gemini' | 'claude' | 'openai';
    name: string;
    status: 'active' | 'inactive';
    quotaUsed: number;
    quotaTotal: number;
}

export default function Accounts() {
    const [accounts, setAccounts] = useState<Account[]>([
        {
            id: '1',
            provider: 'grok',
            name: 'Grok Account 1',
            status: 'active',
            quotaUsed: 1200,
            quotaTotal: 5000,
        },
        {
            id: '2',
            provider: 'gemini',
            name: 'Gemini Account',
            status: 'active',
            quotaUsed: 800,
            quotaTotal: 3000,
        },
        {
            id: '3',
            provider: 'claude',
            name: 'Claude Account',
            status: 'inactive',
            quotaUsed: 340,
            quotaTotal: 2000,
        },
    ]);

    const [showAddModal, setShowAddModal] = useState(false);
    const [newAccount, setNewAccount] = useState({
        provider: 'grok' as const,
        name: '',
        token: '',
    });

    const handleAddAccount = () => {
        // TODO: Call Rust backend to add account
        console.log('Adding account:', newAccount);
        setShowAddModal(false);
        setNewAccount({ provider: 'grok', name: '', token: '' });
    };

    const handleDeleteAccount = (id: string) => {
        // TODO: Call Rust backend to delete account
        setAccounts(accounts.filter((acc) => acc.id !== id));
    };

    return (
        <div>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2>Accounts</h2>
                    <p>Kelola akun AI provider (Grok, Gemini, Claude, dll)</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
                    Add Account
                </button>
            </div>

            <div className="grid">
                {accounts.map((account) => (
                    <div key={account.id} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                            <h3>{account.name}</h3>
                            <span className={`status-indicator ${account.status === 'active' ? 'status-active' : 'status-inactive'}`} />
                        </div>
                        <p style={{ color: '#a0a0a0', marginBottom: '10px' }}>Provider: {account.provider.toUpperCase()}</p>
                        <div style={{ marginBottom: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                <span>Quota Used</span>
                                <span>{account.quotaUsed} / {account.quotaTotal}</span>
                            </div>
                            <div style={{ height: '8px', backgroundColor: '#2a2a4a', borderRadius: '4px', overflow: 'hidden' }}>
                                <div
                                    style={{
                                        height: '100%',
                                        width: `${(account.quotaUsed / account.quotaTotal) * 100}%`,
                                        backgroundColor: '#e94560',
                                    }}
                                />
                            </div>
                        </div>
                        <button className="btn" style={{ backgroundColor: '#f44336', color: 'white', marginRight: '10px' }} onClick={() => handleDeleteAccount(account.id)}>
                            Delete
                        </button>
                        <button className="btn" style={{ backgroundColor: '#4caf50', color: 'white' }}>
                            Edit
                        </button>
                    </div>
                ))}
            </div>

            {showAddModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <div className="card" style={{ width: '400px' }}>
                        <h3>Add New Account</h3>
                        <div className="form-group">
                            <label>Provider</label>
                            <select
                                value={newAccount.provider}
                                onChange={(e) => setNewAccount({ ...newAccount, provider: e.target.value as any })}
                            >
                                <option value="grok">Grok</option>
                                <option value="gemini">Gemini</option>
                                <option value="claude">Claude</option>
                                <option value="openai">OpenAI</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Account Name</label>
                            <input
                                type="text"
                                value={newAccount.name}
                                onChange={(e) => setNewAccount({ ...newAccount, name: e.target.value })}
                                placeholder="Enter account name"
                            />
                        </div>
                        <div className="form-group">
                            <label>SSO Token</label>
                            <input
                                type="password"
                                value={newAccount.token}
                                onChange={(e) => setNewAccount({ ...newAccount, token: e.target.value })}
                                placeholder="Enter SSO token"
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                            <button className="btn btn-primary" onClick={handleAddAccount}>Add</button>
                            <button className="btn" style={{ backgroundColor: '#666', color: 'white' }} onClick={() => setShowAddModal(false)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
