import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';
import { SoilData } from '../../types';

interface SoilTestUploaderProps {
  onDataExtracted: (soilData: Partial<SoilData>) => void;
}

export const SoilTestUploader: React.FC<SoilTestUploaderProps> = ({ onDataExtracted }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [parseSuccessMessage, setParseSuccessMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file) return;
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.pdf')) {
      setError('Please upload a valid PDF, JPG, or PNG soil test report.');
      return;
    }

    setError(null);
    setFileName(file.name);
    setIsLoading(true);
    setParseSuccessMessage(null);

    try {
      // Read as base64
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Str = reader.result as string;
        const result = await api.parseSoilTestReport({
          imageBase64: base64Str,
          mimeType: file.type || 'application/pdf',
          documentText: file.name
        });

        setIsLoading(false);
        if (result && result.extractedSoilData) {
          onDataExtracted(result.extractedSoilData);
          setParseSuccessMessage(result.notes || 'Soil parameters extracted successfully! Check the values below.');
        } else {
          setError('Could not parse soil values automatically. You can enter them manually below.');
        }
      };
      reader.onerror = () => {
        setIsLoading(false);
        setError('Error reading file. Please enter values manually.');
      };
      reader.readAsDataURL(file);
    } catch (e: any) {
      setIsLoading(false);
      setError('Extraction failed. Please input values manually below.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div id="soil-test-uploader" className="bg-emerald-50/50 rounded-2xl p-4 sm:p-5 border border-dashed border-emerald-300">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-600 text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-stone-900">Upload Soil Test Report (Optional)</h4>
            <p className="text-xs text-stone-500">AI auto-extracts pH, NPK, and micronutrient values</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
          PDF, JPG, PNG
        </span>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`mt-3 cursor-pointer rounded-xl p-5 text-center transition-all border-2 border-dashed ${
          isDragging
            ? 'border-emerald-500 bg-emerald-100/60'
            : 'border-emerald-200 bg-white hover:bg-emerald-50/40'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleChange}
          accept=".pdf,image/jpeg,image/png,image/webp"
          className="hidden"
        />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-2 text-emerald-700">
            <Loader2 className="w-8 h-8 animate-spin mb-2" />
            <p className="text-xs font-bold">Extracting Soil Chemistry via AI OCR...</p>
            <p className="text-[11px] text-stone-500 mt-0.5">Reading nitrogen, phosphate, potash, and pH ranges...</p>
          </div>
        ) : fileName && parseSuccessMessage ? (
          <div className="flex flex-col items-center justify-center py-1 text-emerald-800">
            <CheckCircle2 className="w-7 h-7 text-emerald-600 mb-1" />
            <p className="text-xs font-bold text-stone-900">{fileName}</p>
            <p className="text-[11px] text-emerald-700 mt-1">{parseSuccessMessage}</p>
            <p className="text-[10px] text-stone-400 mt-1">Click to upload a different report</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-2">
            <UploadCloud className="w-8 h-8 text-emerald-600 mb-2" />
            <p className="text-xs font-bold text-stone-800">
              Drag & Drop your Soil Laboratory Card or <span className="text-emerald-700 underline">Browse File</span>
            </p>
            <p className="text-[11px] text-stone-500 mt-1">
              Supports Government Soil Health Cards, Private Lab PDFs, or Mobile Photos
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-rose-600">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
