interface GalleryItem {
    id: string;
    prompt: string;
    imageUrl: string;
    createdAt: string;
    provider: string;
}

export default function Gallery() {
    // TODO: Load gallery items from Rust backend
    const galleryItems: GalleryItem[] = [
        {
            id: '1',
            prompt: 'A futuristic city with flying cars',
            imageUrl: 'https://via.placeholder.com/300x300',
            createdAt: '2024-01-15 10:30',
            provider: 'grok',
        },
        {
            id: '2',
            prompt: 'Cyberpunk street at night',
            imageUrl: 'https://via.placeholder.com/300x300',
            createdAt: '2024-01-15 11:45',
            provider: 'grok',
        },
        {
            id: '3',
            prompt: 'AI robot portrait',
            imageUrl: 'https://via.placeholder.com/300x300',
            createdAt: '2024-01-16 09:15',
            provider: 'grok',
        },
    ];

    return (
        <div>
            <div className="page-header">
                <h2>Gallery</h2>
                <p>Koleksi gambar yang dihasilkan dari Grok Imagine</p>
            </div>

            <div className="gallery-grid">
                {galleryItems.map((item) => (
                    <div key={item.id} className="gallery-item">
                        <img src={item.imageUrl} alt={item.prompt} />
                        <div className="gallery-item-info">
                            <p style={{ marginBottom: '5px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {item.prompt}
                            </p>
                            <p style={{ color: '#a0a0a0', fontSize: '0.75rem' }}>
                                {item.createdAt} - {item.provider.toUpperCase()}
                            </p>
                            <button className="btn" style={{ marginTop: '8px', width: '100%', fontSize: '0.8rem' }}>
                                Download
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
