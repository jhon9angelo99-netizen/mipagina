
import React, { useState, useRef } from 'react';
import { editWeddingImage } from '../services/geminiService';

export const MagicMoodboard: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    setError(null);
    try {
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];
      const editedUrl = await editWeddingImage(base64Data, prompt, mimeType);
      setResult(editedUrl);
    } catch (err) {
      setError("No pudimos procesar tu estilo en este momento. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="moodboard" className="py-24 bg-stone-900 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest text-stone-400">Herramienta Interactiva</span>
            <h2 className="text-4xl md:text-5xl font-serif italic mt-4 mb-6">Visualiza tu Estética</h2>
            <p className="text-stone-400 mb-8 leading-relaxed">
              Sube una foto de referencia y cuéntame cómo imaginas el "look" de tu video (ej. "Atardecer cálido en el Valle Sagrado", "Estilo vintage años 20", "Cinematografía oscura y dramática"). Nuestra IA basada en mi estilo artístico te dará una vista previa.
            </p>
            
            <div className="space-y-4">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-4 border border-stone-700 hover:border-stone-500 transition-colors text-sm uppercase tracking-widest"
              >
                {image ? 'Cambiar Foto' : 'Subir Foto de Referencia'}
              </button>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe el ambiente visual (ej: Colores cálidos de otoño, estética de cine clásico...)"
                className="w-full bg-stone-800 border border-stone-700 p-4 text-sm focus:outline-none focus:border-stone-500 transition-colors min-h-[100px]"
              />
              
              <button 
                onClick={handleEdit}
                disabled={loading || !image || !prompt}
                className={`w-full py-4 bg-white text-black text-sm uppercase tracking-widest hover:bg-stone-200 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Generando Estética...' : 'Aplicar Estilo Cinematográfico'}
              </button>
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>
          </div>

          <div className="relative aspect-[4/5] bg-stone-800 rounded-sm overflow-hidden border border-stone-800">
            {!image && !result && (
              <div className="absolute inset-0 flex items-center justify-center text-stone-600 text-center p-12">
                <p className="font-serif italic text-xl">Tu visión artística aparecerá aquí</p>
              </div>
            )}
            {image && !result && !loading && (
              <img src={image} className="w-full h-full object-cover opacity-50 grayscale" alt="Original" />
            )}
            {loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-900/80 backdrop-blur-sm z-10">
                <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin mb-4"></div>
                <p className="text-xs uppercase tracking-widest animate-pulse">Revelando la magia...</p>
              </div>
            )}
            {result && (
              <img src={result} className="w-full h-full object-cover animate-in fade-in duration-1000" alt="Result" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
