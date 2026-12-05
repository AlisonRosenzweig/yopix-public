import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import EmojiPicker from './EmojiPicker';

const UploadWidget = ({ onImageUpload, onDirectPixelEdit, onEmojiSelect }) => {
  const [error, setError] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const isAnimatedGif = async (file) => {
    if (file.type !== 'image/gif') {
      return false;
    }

    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const bytes = new Uint8Array(event.target.result);
        let frameCount = 0;
        for (let i = 0; i < bytes.length - 3; i++) {
          if (bytes[i] === 0x21 && bytes[i + 1] === 0xf9 && bytes[i + 2] === 0x04) {
            frameCount++;
          }
        }
        resolve(frameCount > 1);
      };
      reader.readAsArrayBuffer(file);
    });
  };

  const onDrop = useCallback(
    async (acceptedFiles) => {
      if (acceptedFiles && acceptedFiles.length > 0) {
        setError(null);
        const file = acceptedFiles[0];

        if (!file.type.startsWith('image/')) {
          setError('Please upload an image file');
          return;
        }

        if (await isAnimatedGif(file)) {
          setError('Animated GIFs are not supported. Please upload a static image.');
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          onImageUpload(reader.result);
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageUpload]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'image/*': [],
    },
    maxFiles: 1,
  });

  const handleEmojiSelect = (dataUrl, metadata) => {
    setShowEmojiPicker(false);
    if (onEmojiSelect) {
      onEmojiSelect(dataUrl, metadata);
    } else {
      onImageUpload(dataUrl, metadata?.query || 'emoji');
    }
  };

  const handleBlankCanvas = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const blankDataUrl = canvas.toDataURL('image/png');
    const metadata = {
      query: 'blank-canvas',
      source: 'canvas',
      isBlankCanvas: true,
    };
    if (onDirectPixelEdit) {
      onDirectPixelEdit(blankDataUrl, metadata);
    } else {
      onImageUpload(blankDataUrl, 'blank-canvas');
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(true)}
              className="px-4 py-2.5 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              Choose Emoji
            </button>
            <button
              type="button"
              onClick={handleBlankCanvas}
              className="px-4 py-2.5 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              Blank Canvas
            </button>
          </div>

          <div className="relative">
            <div
              {...getRootProps()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors"
            >
              <input {...getInputProps()} />
              <p className="text-gray-600">
                Drag and drop a photo here, or tap/click to upload
              </p>
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm mt-2">
              {error}
            </div>
          )}
        </div>
      </div>

      {showEmojiPicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full shadow-xl overflow-hidden">
            <EmojiPicker
              onEmojiSelect={handleEmojiSelect}
              onClose={() => setShowEmojiPicker(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadWidget;