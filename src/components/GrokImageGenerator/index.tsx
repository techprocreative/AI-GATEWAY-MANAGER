import { useState } from 'react';

export default function GrokImageGenerator() {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('Please enter a prompt');
            return;
        }

        setIsGenerating(true);
        setError(null);

        try {
            // TODO: Call Rust backend to generate image via Grok API
            // For now, simulate the process
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // Placeholder image URL - in real implementation, this would come from the backend
            setGeneratedImage('https://via.placeholder.com/512x512?text=Generated+Image');
        } catch (err) {
            setError('Failed to generate image. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDownload = () => {
        // TODO: Implement download functionality via Tauri APIs
        console.log('Downloading image...');
    };

    return (
        <div>
            <div className="form-group">
                <label>Prompt</label>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the image you want to generate..."
                    rows={4}
                />
            </div>

            {error && (
                <div style={{ color: '#f44336', marginBottom: '15px', padding: '10px', backgroundColor: 'rgba(244,67,54,0.1)', borderRadius: '8px' }}>
                    {error}
                </div>
            )}

            <button
                className="btn btn-primary"
                onClick={handleGenerate}
                disabled={isGenerating}
                style={{ marginBottom: '20px' }}
            >
                {isGenerating ? 'Generating...' : 'Generate Image'}
            </button>

            {generatedImage && (
                <div>
                    <img
                        src={generatedImage}
                        alt="Generated"
                        style={{
                            maxWidth: '100%',
                            borderRadius: '8px',
                            marginBottom: '15px'
                        }}
                    />
                    <button className="btn" onClick={handleDownload}>
                        Download Image
                    </button>
                </div>
            )}
        </div>
    );
}
