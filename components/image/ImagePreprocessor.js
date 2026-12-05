import { useState, useEffect, useCallback } from 'react';
import Cropper from 'react-easy-crop';

const SimpleImagePreprocessor = ({ imageUrl, onProcessed, onError }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem('yopix_crop_settings');
    if (saved && imageUrl) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.imageUrl === imageUrl) {
          if (parsed.crop) setCrop(parsed.crop);
          if (parsed.zoom) setZoom(parsed.zoom);
        }
      } catch {
        // Ignore invalid saved settings
      }
    }
  }, [imageUrl]);

  const onCropComplete = useCallback((_, areaPixels) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleResetCrop = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  };

  const handleContinue = async () => {
    if (!imageUrl || !croppedAreaPixels) return;
    setIsProcessing(true);

    try {
      sessionStorage.setItem(
        'yopix_crop_settings',
        JSON.stringify({ imageUrl, crop, zoom })
      );

      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.crossOrigin = 'anonymous';
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Failed to load image for cropping.'));
        el.src = imageUrl;
      });

      const canvas = document.createElement('canvas');
      const size = Math.max(1, Math.round(Math.min(croppedAreaPixels.width, croppedAreaPixels.height)));
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, size, size);

      ctx.drawImage(
        img,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        size,
        size
      );

      const croppedDataUrl = canvas.toDataURL('image/png');
      onProcessed(croppedDataUrl);
    } catch (err) {
      console.error('Error cropping image:', err);
      if (onError) onError(err.message || 'Failed to crop image.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full h-80 sm:h-96 bg-gray-900 rounded-lg overflow-hidden">
        <Cropper
          image={imageUrl}
          crop={crop}
          zoom={zoom}
          aspect={1}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <label htmlFor="crop-zoom" className="text-sm font-medium text-gray-700 whitespace-nowrap">
            Zoom
          </label>
          <input
            id="crop-zoom"
            type="range"
            min={1}
            max={4}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="flex-1 accent-blue-500"
          />
          <button
            type="button"
            onClick={handleResetCrop}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
          >
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={handleContinue}
          disabled={isProcessing || !croppedAreaPixels}
          className="px-6 py-2.5 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isProcessing ? 'Cropping...' : 'Convert to 16×16 Pixel Art →'}
        </button>
      </div>
    </div>
  );
};

export default SimpleImagePreprocessor;