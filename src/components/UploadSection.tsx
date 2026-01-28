import { useState, useRef } from "react";
import { Upload, FileImage, X } from "lucide-react";

const UploadSection = () => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <section id="identify" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Identify Animal <span className="text-gradient">Footprint</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload an image of an animal footprint and let our AI identify the species.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {!preview ? (
            <div
              className={`upload-zone p-12 md:p-16 ${
                dragActive ? "border-primary bg-primary/5" : ""
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />

              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary" />
                </div>

                <div className="text-center">
                  <p className="text-lg font-medium text-foreground mb-1">
                    Drop your footprint image here
                  </p>
                  <p className="text-muted-foreground">or click to browse</p>
                </div>

                <button className="btn-secondary-glow mt-4 flex items-center gap-2">
                  <FileImage className="w-5 h-5" />
                  Choose File
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card p-6 glow-effect">
              <div className="relative">
                <button
                  onClick={clearFile}
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-destructive flex items-center justify-center hover:bg-destructive/80 transition-colors z-10"
                >
                  <X className="w-4 h-4 text-destructive-foreground" />
                </button>
                
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-64 object-contain rounded-lg bg-secondary/50"
                />
                
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{selectedFile?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedFile && (selectedFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  
                  <button className="btn-primary-glow flex items-center gap-2">
                    Analyze Footprint
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default UploadSection;
