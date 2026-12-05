import { useState, useMemo, useEffect, useRef } from 'react';

const EMOJI_CATEGORIES = [
  {
    id: 'animals',
    label: 'Animals',
    items: [
      { emoji: '🐶', name: 'dog', keywords: 'puppy pet animal woof' },
      { emoji: '🐱', name: 'cat', keywords: 'kitty kitten pet meow' },
      { emoji: '🐭', name: 'mouse', keywords: 'rodent animal squeak' },
      { emoji: '🐰', name: 'rabbit', keywords: 'bunny easter animal' },
      { emoji: '🦊', name: 'fox', keywords: 'animal woodland orange' },
      { emoji: '🐻', name: 'bear', keywords: 'teddy animal forest' },
      { emoji: '🐼', name: 'panda', keywords: 'bear animal bamboo' },
      { emoji: '🐨', name: 'koala', keywords: 'animal australia' },
      { emoji: '🐯', name: 'tiger', keywords: 'cat jungle animal' },
      { emoji: '🦁', name: 'lion', keywords: 'king jungle roar animal' },
      { emoji: '🐮', name: 'cow', keywords: 'farm moo animal' },
      { emoji: '🐷', name: 'pig', keywords: 'farm oink animal' },
      { emoji: '🐸', name: 'frog', keywords: 'toad pond green animal' },
      { emoji: '🐵', name: 'monkey', keywords: 'ape jungle animal' },
      { emoji: '🐔', name: 'chicken', keywords: 'hen farm bird' },
      { emoji: '🐧', name: 'penguin', keywords: 'bird ice winter' },
      { emoji: '🐦', name: 'bird', keywords: 'chirp fly animal' },
      { emoji: '🦆', name: 'duck', keywords: 'quack pond bird' },
      { emoji: '🦉', name: 'owl', keywords: 'night bedtime bird hoot' },
      { emoji: '🐴', name: 'horse', keywords: 'pony farm animal' },
      { emoji: '🦄', name: 'unicorn', keywords: 'magic horse fantasy rainbow' },
      { emoji: '🐝', name: 'bee', keywords: 'honey bug insect buzz' },
      { emoji: '🦋', name: 'butterfly', keywords: 'insect bug wings nature' },
      { emoji: '🐞', name: 'ladybug', keywords: 'beetle bug insect red' },
      { emoji: '🐢', name: 'turtle', keywords: 'tortoise shell green animal' },
      { emoji: '🐍', name: 'snake', keywords: 'reptile green animal' },
      { emoji: '🦖', name: 't-rex', keywords: 'dinosaur dino trex jurassic' },
      { emoji: '🦕', name: 'dinosaur', keywords: 'dino sauropod jurassic' },
      { emoji: '🐙', name: 'octopus', keywords: 'ocean sea tentacles' },
      { emoji: '🦀', name: 'crab', keywords: 'beach ocean sea' },
      { emoji: '🐠', name: 'fish', keywords: 'tropical ocean sea swim' },
      { emoji: '🐬', name: 'dolphin', keywords: 'ocean sea swim' },
      { emoji: '🐳', name: 'whale', keywords: 'ocean sea water' },
      { emoji: '🦈', name: 'shark', keywords: 'ocean sea baby shark' },
      { emoji: '🐘', name: 'elephant', keywords: 'zoo safari trunk animal' },
      { emoji: '🦒', name: 'giraffe', keywords: 'zoo safari tall animal' },
      { emoji: '🦔', name: 'hedgehog', keywords: 'woodland spiky animal' },
      { emoji: '🐾', name: 'paw prints', keywords: 'dog cat animal tracks' },
    ],
  },
  {
    id: 'music',
    label: 'Music & Play',
    items: [
      { emoji: '🎵', name: 'music note', keywords: 'song audio sound melody' },
      { emoji: '🎶', name: 'music notes', keywords: 'songs playlist audio melody' },
      { emoji: '🎸', name: 'guitar', keywords: 'rock music instrument' },
      { emoji: '🎹', name: 'piano', keywords: 'keyboard music instrument' },
      { emoji: '🎺', name: 'trumpet', keywords: 'horn jazz music instrument' },
      { emoji: '🎻', name: 'violin', keywords: 'classical music instrument' },
      { emoji: '🥁', name: 'drum', keywords: 'beat music instrument' },
      { emoji: '🎷', name: 'saxophone', keywords: 'jazz music instrument' },
      { emoji: '🎤', name: 'microphone', keywords: 'sing karaoke podcast voice' },
      { emoji: '🎧', name: 'headphones', keywords: 'listen audio music story' },
      { emoji: '📻', name: 'radio', keywords: 'audio music broadcast yoto' },
      { emoji: '📚', name: 'books', keywords: 'read story audiobook library' },
      { emoji: '📖', name: 'open book', keywords: 'read story bedtime audiobook' },
      { emoji: '🎬', name: 'clapper board', keywords: 'movie film cinema' },
      { emoji: '🎮', name: 'game controller', keywords: 'video game play' },
      { emoji: '🧩', name: 'puzzle piece', keywords: 'game toy play' },
      { emoji: '🎨', name: 'artist palette', keywords: 'paint art draw color' },
      { emoji: '🧸', name: 'teddy bear', keywords: 'toy plush bedtime sleep' },
      { emoji: '🎈', name: 'balloon', keywords: 'party birthday celebration' },
      { emoji: '🎉', name: 'party popper', keywords: 'celebration birthday fun' },
      { emoji: '🎁', name: 'gift', keywords: 'present birthday christmas' },
      { emoji: '⚽', name: 'soccer ball', keywords: 'football sport play' },
      { emoji: '🏀', name: 'basketball', keywords: 'sport ball play' },
      { emoji: '⚾', name: 'baseball', keywords: 'sport ball play' },
      { emoji: '🏆', name: 'trophy', keywords: 'winner award prize' },
      { emoji: '🎪', name: 'circus tent', keywords: 'carnival show fun' },
    ],
  },
  {
    id: 'nature',
    label: 'Nature & Space',
    items: [
      { emoji: '☀️', name: 'sun', keywords: 'sunny morning daytime bright' },
      { emoji: '🌙', name: 'crescent moon', keywords: 'night bedtime sleep lullaby' },
      { emoji: '⭐', name: 'star', keywords: 'night twinkle space favorite' },
      { emoji: '🌟', name: 'glowing star', keywords: 'sparkle shine night' },
      { emoji: '🌈', name: 'rainbow', keywords: 'colorful weather sky' },
      { emoji: '☁️', name: 'cloud', keywords: 'sky weather soft' },
      { emoji: '🌧️', name: 'rain cloud', keywords: 'weather sleep sounds storm' },
      { emoji: '❄️', name: 'snowflake', keywords: 'winter snow cold frozen' },
      { emoji: '⚡', name: 'lightning', keywords: 'bolt electric power storm' },
      { emoji: '🔥', name: 'fire', keywords: 'flame camp cozy hot' },
      { emoji: '🌊', name: 'wave', keywords: 'ocean beach water sea' },
      { emoji: '🌸', name: 'cherry blossom', keywords: 'flower pink spring' },
      { emoji: '🌻', name: 'sunflower', keywords: 'flower yellow summer' },
      { emoji: '🌹', name: 'rose', keywords: 'flower red plant' },
      { emoji: '🍀', name: 'four leaf clover', keywords: 'luck green shamrock' },
      { emoji: '🌲', name: 'evergreen tree', keywords: 'forest pine nature woods' },
      { emoji: '🌴', name: 'palm tree', keywords: 'beach island tropical' },
      { emoji: '🍄', name: 'mushroom', keywords: 'toadstool forest woodland' },
      { emoji: '🌍', name: 'earth', keywords: 'planet world globe space' },
      { emoji: '🪐', name: 'saturn', keywords: 'planet space ring' },
      { emoji: '🚀', name: 'rocket', keywords: 'space ship blastoff astronaut' },
      { emoji: '🛸', name: 'flying saucer', keywords: 'ufo alien space' },
      { emoji: '🎄', name: 'christmas tree', keywords: 'holiday winter festive' },
      { emoji: '⛄', name: 'snowman', keywords: 'winter snow cold christmas' },
    ],
  },
  {
    id: 'travel',
    label: 'Vehicles & Places',
    items: [
      { emoji: '🚗', name: 'car', keywords: 'auto drive vehicle red' },
      { emoji: '🚌', name: 'bus', keywords: 'school wheels vehicle' },
      { emoji: '🚒', name: 'fire engine', keywords: 'firetruck rescue vehicle' },
      { emoji: '🚑', name: 'ambulance', keywords: 'rescue vehicle doctor' },
      { emoji: '🚓', name: 'police car', keywords: 'cop siren vehicle' },
      { emoji: '🚜', name: 'tractor', keywords: 'farm vehicle green' },
      { emoji: '🚂', name: 'locomotive', keywords: 'train choo steam railway' },
      { emoji: '🚆', name: 'train', keywords: 'rail subway transit' },
      { emoji: '✈️', name: 'airplane', keywords: 'plane fly travel sky' },
      { emoji: '🚁', name: 'helicopter', keywords: 'chopper fly vehicle' },
      { emoji: '⛵', name: 'sailboat', keywords: 'boat sea ocean water' },
      { emoji: '🚢', name: 'ship', keywords: 'boat cruise ocean sea' },
      { emoji: '🚲', name: 'bicycle', keywords: 'bike ride pedal' },
      { emoji: '🏠', name: 'house', keywords: 'home building family' },
      { emoji: '🏰', name: 'castle', keywords: 'princess fairytale kingdom' },
      { emoji: '⛺', name: 'tent', keywords: 'camping outdoors adventure' },
      { emoji: '🎡', name: 'ferris wheel', keywords: 'fair carnival amusement' },
      { emoji: '🧭', name: 'compass', keywords: 'adventure map explore' },
      { emoji: '⚓', name: 'anchor', keywords: 'pirate ship ocean sea' },
    ],
  },
  {
    id: 'food',
    label: 'Food & Treats',
    items: [
      { emoji: '🍎', name: 'apple', keywords: 'fruit red snack school' },
      { emoji: '🍌', name: 'banana', keywords: 'fruit yellow snack' },
      { emoji: '🍉', name: 'watermelon', keywords: 'fruit summer snack' },
      { emoji: '🍓', name: 'strawberry', keywords: 'fruit berry red' },
      { emoji: '🍇', name: 'grapes', keywords: 'fruit purple snack' },
      { emoji: '🍍', name: 'pineapple', keywords: 'fruit tropical yellow' },
      { emoji: '🥕', name: 'carrot', keywords: 'vegetable orange bunny' },
      { emoji: '🍕', name: 'pizza', keywords: 'food slice cheese dinner' },
      { emoji: '🍔', name: 'burger', keywords: 'hamburger food lunch' },
      { emoji: '🌮', name: 'taco', keywords: 'food mexican dinner' },
      { emoji: '🍿', name: 'popcorn', keywords: 'movie snack cinema' },
      { emoji: '🍪', name: 'cookie', keywords: 'snack sweet dessert' },
      { emoji: '🍩', name: 'donut', keywords: 'doughnut sweet treat' },
      { emoji: '🧁', name: 'cupcake', keywords: 'dessert birthday sweet' },
      { emoji: '🎂', name: 'birthday cake', keywords: 'party celebration dessert' },
      { emoji: '🍦', name: 'ice cream', keywords: 'cone summer dessert treat' },
      { emoji: '🍭', name: 'lollipop', keywords: 'candy sweet treat' },
      { emoji: '☕', name: 'hot drink', keywords: 'cocoa coffee tea warm' },
    ],
  },
  {
    id: 'faces',
    label: 'Faces & Fantasy',
    items: [
      { emoji: '😀', name: 'happy face', keywords: 'smile grin joy' },
      { emoji: '😎', name: 'cool face', keywords: 'sunglasses awesome' },
      { emoji: '🥳', name: 'party face', keywords: 'birthday celebration' },
      { emoji: '😴', name: 'sleeping face', keywords: 'sleep bedtime nap zzz' },
      { emoji: '🤩', name: 'star struck', keywords: 'excited amazed' },
      { emoji: '🤠', name: 'cowboy', keywords: 'hat western country' },
      { emoji: '👻', name: 'ghost', keywords: 'halloween spooky boo' },
      { emoji: '🤖', name: 'robot', keywords: 'bot scifi tech machine' },
      { emoji: '👽', name: 'alien', keywords: 'space extraterrestrial' },
      { emoji: '👾', name: 'pixel monster', keywords: 'arcade game alien retro' },
      { emoji: '🎃', name: 'jack o lantern', keywords: 'pumpkin halloween spooky' },
      { emoji: '🧙', name: 'mage', keywords: 'wizard magic fantasy' },
      { emoji: '🧚', name: 'fairy', keywords: 'magic fantasy wings' },
      { emoji: '🧜', name: 'merperson', keywords: 'mermaid ocean fantasy' },
      { emoji: '🦸', name: 'superhero', keywords: 'hero cape comic' },
      { emoji: '👸', name: 'princess', keywords: 'royal crown fairytale' },
      { emoji: '🏴‍☠️', name: 'pirate flag', keywords: 'skull treasure adventure' },
      { emoji: '🐉', name: 'dragon', keywords: 'fantasy fire mythical' },
      { emoji: '🎅', name: 'santa', keywords: 'christmas holiday winter' },
      { emoji: '👑', name: 'crown', keywords: 'king queen royal princess' },
      { emoji: '🪄', name: 'magic wand', keywords: 'wizard spell fairy' },
      { emoji: '💎', name: 'gem', keywords: 'diamond jewel treasure' },
    ],
  },
  {
    id: 'symbols',
    label: 'Hearts & Symbols',
    items: [
      { emoji: '❤️', name: 'red heart', keywords: 'love like favorite' },
      { emoji: '🧡', name: 'orange heart', keywords: 'love like' },
      { emoji: '💛', name: 'yellow heart', keywords: 'love like' },
      { emoji: '💚', name: 'green heart', keywords: 'love like' },
      { emoji: '💙', name: 'blue heart', keywords: 'love like' },
      { emoji: '💜', name: 'purple heart', keywords: 'love like' },
      { emoji: '✨', name: 'sparkles', keywords: 'magic shine stars' },
      { emoji: '💡', name: 'light bulb', keywords: 'idea bright learn science' },
      { emoji: '🔔', name: 'bell', keywords: 'sound chime alert' },
      { emoji: '⏰', name: 'alarm clock', keywords: 'time wake morning' },
      { emoji: '🔑', name: 'key', keywords: 'lock secret treasure' },
      { emoji: '🔭', name: 'telescope', keywords: 'space stars science' },
      { emoji: '🔬', name: 'microscope', keywords: 'science lab learn' },
      { emoji: '🎒', name: 'backpack', keywords: 'school bag adventure' },
      { emoji: '☂️', name: 'umbrella', keywords: 'rain weather purple' },
      { emoji: '✅', name: 'check mark', keywords: 'done yes complete' },
      { emoji: '❓', name: 'question mark', keywords: 'quiz trivia mystery' },
      { emoji: '💤', name: 'zzz', keywords: 'sleep bedtime nap night' },
    ],
  },
];

/**
 * Renders an emoji character onto a 256x256 transparent PNG data URL,
 * automatically cropping excess font padding so it fills a 16x16 grid cleanly.
 */
export function renderEmojiToDataUrl(emoji, size = 256) {
  const workCanvas = document.createElement('canvas');
  workCanvas.width = size;
  workCanvas.height = size;
  const workCtx = workCanvas.getContext('2d', { willReadFrequently: true });

  workCtx.clearRect(0, 0, size, size);
  workCtx.textAlign = 'center';
  workCtx.textBaseline = 'middle';
  workCtx.font = `${Math.round(size * 0.75)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Twemoji Mozilla", sans-serif`;
  workCtx.fillText(emoji, size / 2, size / 2);

  // Scan alpha channel to find tight non-transparent bounding box
  const { data } = workCtx.getImageData(0, 0, size, size);
  let minX = size;
  let minY = size;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const alpha = data[(y * size + x) * 4 + 3];
      if (alpha > 16) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Fallback if glyph couldn't be measured
  if (maxX < minX || maxY < minY) {
    return workCanvas.toDataURL('image/png');
  }

  const cropWidth = maxX - minX + 1;
  const cropHeight = maxY - minY + 1;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = size;
  outCanvas.height = size;
  const outCtx = outCanvas.getContext('2d');
  outCtx.clearRect(0, 0, size, size);

  // Leave a small 6% margin so the emoji stays crisp inside 16x16 pixels
  const padding = Math.round(size * 0.06);
  const available = size - padding * 2;
  const scale = Math.min(available / cropWidth, available / cropHeight);
  const drawWidth = cropWidth * scale;
  const drawHeight = cropHeight * scale;
  const dx = (size - drawWidth) / 2;
  const dy = (size - drawHeight) / 2;

  outCtx.drawImage(
    workCanvas,
    minX,
    minY,
    cropWidth,
    cropHeight,
    dx,
    dy,
    drawWidth,
    drawHeight
  );

  return outCanvas.toDataURL('image/png');
}

/**
 * Extracts the first grapheme cluster (handling multi-codepoint emojis like flags/ZWJ)
 */
function extractFirstEmoji(input) {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    const first = segmenter.segment(trimmed)[Symbol.iterator]().next();
    return first?.value?.segment || trimmed;
  }
  return Array.from(trimmed)[0] || '';
}

export default function EmojiPicker({ onEmojiSelect, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [customEmoji, setCustomEmoji] = useState('');
  const [previewEmoji, setPreviewEmoji] = useState(null);
  const previewCanvasRef = useRef(null);

  const allEmojis = useMemo(
    () =>
      EMOJI_CATEGORIES.flatMap((category) =>
        category.items.map((item) => ({
          ...item,
          category: category.id,
        }))
      ),
    []
  );

  const filteredEmojis = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allEmojis.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.emoji.includes(q)
      );
    });
  }, [allEmojis, activeCategory, searchQuery]);

  // Render a live 16x16 pixel preview whenever previewEmoji changes
  useEffect(() => {
    if (!previewEmoji || !previewCanvasRef.current) return;
    const dataUrl = renderEmojiToDataUrl(previewEmoji.emoji);
    const img = new Image();
    img.onload = () => {
      const canvas = previewCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, 16, 16);
      ctx.drawImage(img, 0, 0, 16, 16);
    };
    img.src = dataUrl;
  }, [previewEmoji]);

  const handleSelect = (emoji, name = 'emoji') => {
    const dataUrl = renderEmojiToDataUrl(emoji);
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'emoji';
    onEmojiSelect(dataUrl, {
      query: slug,
      source: 'emoji',
      emoji,
    });
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const glyph = extractFirstEmoji(customEmoji);
    if (!glyph) return;
    handleSelect(glyph, 'custom-emoji');
  };

  return (
    <div className="w-full bg-white rounded-lg flex flex-col max-h-[85vh]">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Choose an Emoji</h2>
          <p className="text-sm text-gray-500">
            Pick an emoji to convert into 16×16 pixel art, then customize its colors or edit individual pixels
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-lg p-1"
          aria-label="Close emoji picker"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Search & Custom Emoji Bar */}
      <div className="p-4 space-y-3 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search emojis (e.g., dino, guitar, moon, train)..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            autoFocus
          />
          <form onSubmit={handleCustomSubmit} className="flex gap-2">
            <input
              type="text"
              value={customEmoji}
              onChange={(e) => {
                setCustomEmoji(e.target.value);
                const glyph = extractFirstEmoji(e.target.value);
                if (glyph) {
                  setPreviewEmoji({ emoji: glyph, name: 'Custom emoji' });
                }
              }}
              placeholder="Type/paste emoji"
              aria-label="Type or paste any emoji"
              className="flex-1 sm:flex-none sm:w-44 min-w-0 px-3 py-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="submit"
              disabled={!customEmoji.trim()}
              className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50 whitespace-nowrap"
            >
              Use Emoji
            </button>
          </form>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              activeCategory === 'all'
                ? 'bg-amber-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {EMOJI_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Emoji Grid */}
      <div className="overflow-y-auto p-4 flex-1">
        {filteredEmojis.length > 0 ? (
          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
            {filteredEmojis.map((item) => (
              <button
                key={`${item.category}-${item.name}-${item.emoji}`}
                type="button"
                onClick={() => handleSelect(item.emoji, item.name)}
                onMouseEnter={() => setPreviewEmoji(item)}
                onFocus={() => setPreviewEmoji(item)}
                title={item.name}
                aria-label={item.name}
                className="aspect-square flex items-center justify-center text-3xl rounded-lg border border-gray-200 hover:border-amber-500 hover:bg-amber-50 active:scale-95 transition-all cursor-pointer"
              >
                <span role="img" aria-hidden="true">
                  {item.emoji}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">
            No matching emojis found. Try a different search term, or type/paste any emoji into the box above.
          </div>
        )}
      </div>

      {/* Live 16x16 Preview Footer */}
      <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 rounded-b-lg flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-h-[40px]">
          {previewEmoji ? (
            <>
              <div
                className="w-10 h-10 rounded border border-gray-300 overflow-hidden flex-shrink-0"
                style={{
                  backgroundImage:
                    'linear-gradient(45deg, #e0e0e0 25%, transparent 25%), linear-gradient(-45deg, #e0e0e0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e0e0e0 75%), linear-gradient(-45deg, transparent 75%, #e0e0e0 75%)',
                  backgroundSize: '8px 8px',
                  backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px',
                }}
              >
                <canvas
                  ref={previewCanvasRef}
                  width={16}
                  height={16}
                  className="w-full h-full pixelated"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
              <div className="text-sm">
                <span className="font-medium text-gray-800 capitalize">{previewEmoji.name}</span>
                <span className="text-gray-500 ml-2 text-xs">16×16 preview</span>
              </div>
            </>
          ) : (
            <span className="text-xs text-gray-500">
              Tip: Click or tap any emoji to convert it straight to 16×16 pixel art
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 rounded-md hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
