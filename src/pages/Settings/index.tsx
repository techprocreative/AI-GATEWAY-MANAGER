import { useState } from 'react';

export default function Settings() {
    const [settings, setSettings] = useState({
        proxyPort: 8045,
        autoRotate: true,
        cacheImages: true,
        cacheSize: 500,
        darkMode: true,
    });

    const handleSave = () => {
        // TODO: Save settings to Rust backend
        console.log('Saving settings:', settings);
    };

    return (
        <div>
            <div className="page-header">
                <h2>Settings</h2>
                <p>Konfigurasi AI Gateway Manager</p>
            </div>

            <div className="card">
                <h3>Proxy Server</h3>
                <div className="form-group">
                    <label>Port</label>
                    <input
                        type="number"
                        value={settings.proxyPort}
                        onChange={(e) => setSettings({ ...settings, proxyPort: parseInt(e.target.value) })}
                    />
                </div>
            </div>

            <div className="card">
                <h3>Account Management</h3>
                <div className="form-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={settings.autoRotate}
                            onChange={(e) => setSettings({ ...settings, autoRotate: e.target.checked })}
                        />
                        Enable automatic account rotation on errors
                    </label>
                </div>
            </div>

            <div className="card">
                <h3>Image Cache</h3>
                <div className="form-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={settings.cacheImages}
                            onChange={(e) => setSettings({ ...settings, cacheImages: e.target.checked })}
                        />
                        Enable image caching
                    </label>
                </div>
                {settings.cacheImages && (
                    <div className="form-group">
                        <label>Max cache size (MB)</label>
                        <input
                            type="number"
                            value={settings.cacheSize}
                            onChange={(e) => setSettings({ ...settings, cacheSize: parseInt(e.target.value) })}
                        />
                    </div>
                )}
            </div>

            <div className="card">
                <h3>Appearance</h3>
                <div className="form-group">
                    <label>
                        <input
                            type="checkbox"
                            checked={settings.darkMode}
                            onChange={(e) => setSettings({ ...settings, darkMode: e.target.checked })}
                        />
                        Dark mode
                    </label>
                </div>
            </div>

            <button className="btn btn-primary" onClick={handleSave}>
                Save Settings
            </button>
        </div>
    );
}
