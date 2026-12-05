import { useState } from 'react';
import Head from 'next/head';
import UploadWidget from '../components/image/UploadWidget';
import PixelArtProcessor from '../components/editor/PixelArtProcessor';
import ImagePreview from '../components/image/ImagePreview';
import DownloadButton from '../components/ui/DownloadButton';
import SimpleImagePreprocessor from '../components/image/ImagePreprocessor';
import PixelEditor from '../components/editor/PixelEditor';
import ConfirmationModal from '../components/modals/ConfirmationModal';
import HowItWorks from '../components/ui/HowItWorks';
import { PREMADE_PALETTES } from '../lib/palettes';
import { assetPath } from '../lib/assetPath';

const COLOR_COUNT_PRESETS = [2, 4, 8, 16, 32, 64, 256];

export default function Home() {
  const [sourceImage, setSourceImage] = useState(null);
  const [preprocessedImage, setPreprocessedImage] = useState(null);
  const [pixelatedImage, setPixelatedImage] = useState(null);
  const [editedImage, setEditedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPreprocessing, setIsPreprocessing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [colorCount, setColorCount] = useState(8);
  const [paletteId, setPaletteId] = useState('auto');
  const [error, setError] = useState(null);
  const [hasEditedPixels, setHasEditedPixels] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showNewImageModal, setShowNewImageModal] = useState(false);
  const [imageMetadata, setImageMetadata] = useState(null);

  const handleImageUpload = (imageUrl) => {
    try {
      setError(null);
      setSourceImage(imageUrl);
      setPreprocessedImage(null);
      setPixelatedImage(null);
      setEditedImage(null);
      setImageMetadata(null);
      setPaletteId('auto');
      setIsPreprocessing(true);
      setIsProcessing(false);
      setIsEditing(false);
    } catch (err) {
      console.error('Error handling image upload:', err);
      setError('Failed to process the uploaded image.');
      setIsPreprocessing(false);
      setIsProcessing(false);
    }
  };

  const handleEmojiSelect = (dataUrl, metadata = null) => {
    try {
      setError(null);
      setSourceImage(dataUrl);
      setPreprocessedImage(dataUrl);
      setPixelatedImage(null);
      setEditedImage(null);
      setHasEditedPixels(false);
      setImageMetadata(metadata);
      setPaletteId('auto');
      setIsPreprocessing(false);
      setIsEditing(false);
      setIsProcessing(true);
    } catch (err) {
      console.error('Error handling emoji selection:', err);
      setError('Failed to convert the selected emoji.');
      setIsProcessing(false);
    }
  };

  const handleDirectPixelEdit = (imageUrl, metadata) => {
    try {
      setError(null);
      setSourceImage(imageUrl);
      setPreprocessedImage(imageUrl);
      setImageMetadata(metadata || null);
      setPixelatedImage({ url: imageUrl, download: imageUrl, metadata });
      setEditedImage(null);
      setPaletteId('yoto-brights');
      setIsPreprocessing(false);
      setIsProcessing(false);
      setIsEditing(true);
    } catch (err) {
      console.error('Error handling direct pixel edit:', err);
      setError('Failed to open pixel editor.');
      setIsEditing(false);
    }
  };

  const handlePreprocessingComplete = (processedImage) => {
    setPreprocessedImage(processedImage);
    setIsPreprocessing(false);
    setIsProcessing(true);
    setEditedImage(null);
    setHasEditedPixels(false);
  };

  const handleProcessingComplete = (result) => {
    setPixelatedImage(imageMetadata ? { ...result, metadata: imageMetadata } : result);
    setIsProcessing(false);
  };

  const handleReset = () => {
    try {
      setSourceImage(null);
      setPreprocessedImage(null);
      setPixelatedImage(null);
      setEditedImage(null);
      setImageMetadata(null);
      setPaletteId('auto');
      setIsPreprocessing(false);
      setIsProcessing(false);
      setIsEditing(false);
      setHasEditedPixels(false);
      setError(null);
      sessionStorage.removeItem('yopix_crop_settings');
    } catch {
      sessionStorage.clear();
      window.location.reload();
    }
  };

  const handleBackToCropping = () => {
    if (hasEditedPixels) {
      setShowConfirmModal(true);
      return;
    }
    proceedToBackToCropping();
  };

  const proceedToBackToCropping = () => {
    setError(null);
    setPixelatedImage(null);
    setEditedImage(null);
    setHasEditedPixels(false);
    setIsProcessing(false);
    setIsPreprocessing(true);
    setShowConfirmModal(false);
  };

  const handleProcessingError = (errorMessage) => {
    setError(errorMessage);
    setIsPreprocessing(false);
    setIsProcessing(false);
  };

  const handleColorCountPreset = (count) => {
    setColorCount(count);
    setPaletteId('auto');
    if (preprocessedImage) {
      setPixelatedImage(null);
      setIsProcessing(true);
    }
  };

  const handlePaletteSelect = (nextPaletteId) => {
    setPaletteId(nextPaletteId);
    if (preprocessedImage) {
      setPixelatedImage(null);
      setIsProcessing(true);
    }
  };

  const handleNewImageClick = () => {
    if (sourceImage || preprocessedImage || pixelatedImage || editedImage) {
      setShowNewImageModal(true);
      return;
    }
    handleReset();
  };

  const getDownloadFilename = () => {
    if (editedImage?.filename) {
      return editedImage.filename;
    }
    const meta = pixelatedImage?.metadata || imageMetadata;
    const suffix = paletteId !== 'auto' ? paletteId : `${colorCount}colors`;
    if (meta?.query) {
      return `yoto-${meta.query.replace(/\s+/g, '-')}-${suffix}${editedImage ? '-edited' : ''}.png`;
    }
    return `yoto-pixel-art-${suffix}${editedImage ? '-edited' : ''}.png`;
  };

  const isBlankCanvas = Boolean(pixelatedImage?.metadata?.isBlankCanvas || imageMetadata?.isBlankCanvas);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Head>
        <title>YoPix — 16×16 Yoto Pixel Art Creator</title>
        <meta name="description" content="Create 16×16 pixel art icons for Yoto players from photos, emojis, or a blank canvas" />
        <link rel="icon" href={assetPath('/favicon.ico')} />
        <style jsx global>{`
          .pixelated {
            image-rendering: pixelated;
            image-rendering: crisp-edges;
          }
        `}</style>
      </Head>

      <ConfirmationModal
        isOpen={showConfirmModal}
        title="Discard Pixel Edits?"
        message="You have made edits to your pixel art. If you go back to the cropping stage, these edits will be lost. Do you want to continue?"
        onConfirm={proceedToBackToCropping}
        onCancel={() => setShowConfirmModal(false)}
      />

      <ConfirmationModal
        isOpen={showNewImageModal}
        title="Start New Image?"
        message="Starting a new image will discard your current image and all progress. Do you want to continue?"
        onConfirm={() => {
          handleReset();
          setShowNewImageModal(false);
        }}
        onCancel={() => setShowNewImageModal(false)}
      />

      <main className="flex-grow container mx-auto p-4 md:p-6">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <img src={assetPath('/logo.svg')} alt="YoPix Logo" className="w-10 h-10" />
            <h1 className="text-4xl font-bold text-gray-900">YoPix</h1>
          </div>
          <p className="text-xl text-gray-600">Create 16×16 pixel art icons for Yoto players</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
            <button
              className="absolute top-0 bottom-0 right-0 px-4 py-3"
              onClick={() => setError(null)}
            >
              <span className="text-2xl">&times;</span>
            </button>
          </div>
        )}

        {!sourceImage && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Start Your 16×16 Icon</h2>
            <UploadWidget
              onImageUpload={handleImageUpload}
              onDirectPixelEdit={handleDirectPixelEdit}
              onEmojiSelect={handleEmojiSelect}
            />
          </div>
        )}

        {sourceImage && (
          <div className="bg-white rounded-lg shadow-md p-4 mb-4">
            {isPreprocessing ? (
              <div>
                <div className="mb-4">
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 flex items-center mb-4"
                  >
                    New Image
                  </button>
                  <h2 className="text-xl font-bold text-gray-800">Crop Image</h2>
                </div>
                <SimpleImagePreprocessor
                  imageUrl={sourceImage}
                  onProcessed={handlePreprocessingComplete}
                  onError={handleProcessingError}
                />
              </div>
            ) : isProcessing ? (
              <div className="my-8">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Creating Pixel Art</h2>
                <PixelArtProcessor
                  imageUrl={preprocessedImage}
                  onProcessingComplete={handleProcessingComplete}
                  onError={handleProcessingError}
                  colorCount={colorCount}
                  paletteId={paletteId}
                />
              </div>
            ) : isEditing ? (
              <PixelEditor
                pixelatedImageUrl={pixelatedImage.url || pixelatedImage}
                originalImageUrl={preprocessedImage}
                colorCount={colorCount}
                metadata={pixelatedImage.metadata || imageMetadata}
                editedImageUrl={editedImage?.dataUrl}
                initialPaletteId={paletteId}
                onComplete={(dataUrl, filename) => {
                  setEditedImage({ dataUrl, filename });
                  setIsEditing(false);
                }}
                onCancel={() => {
                  if (isBlankCanvas && !editedImage) {
                    handleReset();
                  } else {
                    setIsEditing(false);
                  }
                }}
                onEditStateChange={setHasEditedPixels}
              />
            ) : pixelatedImage || editedImage ? (
              <div>
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {!isBlankCanvas && (
                      <button
                        onClick={handleBackToCropping}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center"
                      >
                        Return to Cropping
                      </button>
                    )}
                    <button
                      onClick={handleNewImageClick}
                      className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 flex items-center"
                    >
                      New Image
                    </button>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 flex items-center"
                    >
                      Edit Pixels
                    </button>
                  </div>

                  {!editedImage && !isBlankCanvas && (
                    <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4 sm:items-end">
                      <div>
                        <label htmlFor="result-palette" className="block text-sm font-medium text-gray-700 mb-1">
                          Color Palette
                        </label>
                        <select
                          id="result-palette"
                          value={paletteId}
                          onChange={(e) => handlePaletteSelect(e.target.value)}
                          className="w-full sm:w-48 px-3 py-1.5 text-sm border border-gray-300 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="auto">Auto (from image)</option>
                          {PREMADE_PALETTES.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {paletteId === 'auto' && (
                        <div>
                          <div className="text-sm font-medium text-gray-700 mb-1">Color Count</div>
                          <div className="flex flex-wrap gap-1.5">
                            {COLOR_COUNT_PRESETS.map((n) => (
                              <button
                                key={n}
                                onClick={() => handleColorCountPreset(n)}
                                className={`px-2.5 py-1 rounded-md text-sm ${
                                  colorCount === n ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                                }`}
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-col md:flex-row gap-8 mb-6">
                  {!isBlankCanvas && (
                    <div className="flex-1 hidden lg:block">
                      <h3 className="font-medium mb-2 text-gray-800">Original Image</h3>
                      <ImagePreview
                        imageUrl={preprocessedImage}
                        pixelatedImageUrl={null}
                        forceOriginal={true}
                      />
                    </div>
                  )}
                  <div className={`flex-1 ${isBlankCanvas ? 'max-w-md mx-auto w-full' : ''}`}>
                    <h3 className="font-medium mb-2 text-gray-800">
                      {editedImage ? 'Edited Pixel Art' : 'Pixelated Result'}
                    </h3>
                    <ImagePreview
                      imageUrl={preprocessedImage}
                      pixelatedImageUrl={editedImage ? editedImage.dataUrl : (pixelatedImage.url || pixelatedImage)}
                      forceOriginal={false}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <DownloadButton
                    imageUrl={editedImage ? editedImage.dataUrl : (pixelatedImage.download || pixelatedImage.url || pixelatedImage)}
                    filename={getDownloadFilename()}
                  />
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">Something went wrong during processing.</p>
                <button
                  onClick={() => setIsPreprocessing(true)}
                  className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        )}

        <HowItWorks />
      </main>

      <footer className="bg-gray-100 py-6 w-full mt-auto">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>
            Adapted from{' '}
            <a
              href="https://github.com/trywait/yopix-public"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:underline"
            >
              YoPix
            </a>{' '}
            (MIT License) · Hosted on GitHub Pages
          </p>
        </div>
      </footer>
    </div>
  );
}