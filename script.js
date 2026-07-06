/* ==========================================================================
   AI PRODUCT CARD GENERATOR — CLIENT SCRIPT
   ========================================================================== */

// 1. Core API configuration
// Note: If you deploy directly on Netlify, you can hardcode your key here,
// or configure it through the elegant Settings Gear icon in the top-right corner.
const API_KEY = ''; 

// 2. Select DOM Elements
const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const settingsForm = document.getElementById('settingsForm');
const apiKeyInput = document.getElementById('apiKeyInput');
const clearKeyBtn = document.getElementById('clearKeyBtn');

const inputSection = document.getElementById('inputSection');
const generatorForm = document.getElementById('generatorForm');
const productIdeaInput = document.getElementById('productIdea');
const generateBtn = document.getElementById('generateBtn');

const loadingState = document.getElementById('loadingState');
const errorCard = document.getElementById('errorCard');
const errorMsg = document.getElementById('errorMsg');
const errorDismissBtn = document.getElementById('errorDismissBtn');

const cardDisplayContainer = document.getElementById('cardDisplayContainer');
const productCard = document.getElementById('productCard');
const cardEmoji = document.getElementById('cardEmoji');
const cardName = document.getElementById('cardName');
const cardTagline = document.getElementById('cardTagline');
const cardDescription = document.getElementById('cardDescription');

const copyBtn = document.getElementById('copyBtn');
const resetBtn = document.getElementById('resetBtn');
const toastContainer = document.getElementById('toastContainer');

// 3. Define Emojis and Classification Keywords
const CATEGORIES = [
  {
    emoji: '🤖',
    keywords: ['ai', 'artificial intelligence', 'machine learning', 'deep learning', 'bot', 'robot', 'automation', 'algorithm', 'neural', 'gpt', 'llm', 'copilot', 'assistant']
  },
  {
    emoji: '💻',
    keywords: ['tech', 'technology', 'software', 'app', 'code', 'dev', 'digital', 'website', 'online', 'saas', 'cloud', 'cyber', 'security', 'database']
  },
  {
    emoji: '🍕',
    keywords: ['food', 'pizza', 'recipe', 'meal', 'drink', 'tea', 'dining', 'restaurant', 'kitchen', 'bake', 'snack', 'delicious', 'breakfast', 'lunch', 'dinner', 'cooking', 'chef']
  },
  {
    emoji: '❤️',
    keywords: ['health', 'mental', 'mindful', 'meditate', 'care', 'stress', 'wellness', 'life', 'heart', 'spirit', 'heal', 'peace', 'sleep', 'relax']
  },
  {
    emoji: '🩺',
    keywords: ['medical', 'doctor', 'clinic', 'therapy', 'pharmacy', 'medicine', 'patient', 'hospital', 'nurse', 'dentist', 'surgical']
  },
  {
    emoji: '💰',
    keywords: ['finance', 'money', 'cash', 'coin', 'rich', 'wallet', 'invest', 'stock', 'trade', 'crypto', 'bitcoin', 'bank', 'saving']
  },
  {
    emoji: '📈',
    keywords: ['business', 'market', 'profit', 'corporate', 'startup', 'sales', 'growth', 'leader', 'strategy', 'metrics', 'analytics', 'career', 'resume']
  },
  {
    emoji: '📚',
    keywords: ['study', 'book', 'learn', 'student', 'academy', 'school', 'course', 'class', 'teach', 'lecture', 'homework', 'library', 'education', 'tutor', 'degree']
  },
  {
    emoji: '✈️',
    keywords: ['travel', 'fly', 'trip', 'hotel', 'tour', 'vacation', 'explorer', 'map', 'plane', 'baggage', 'destination', 'adventure', 'flight', 'resort']
  },
  {
    emoji: '🐶',
    keywords: ['pet', 'dog', 'cat', 'animal', 'vet', 'puppy', 'kitty', 'bird', 'fish', 'domestic', 'veterinary', 'paws']
  },
  {
    emoji: '🎮',
    keywords: ['game', 'play', 'console', 'xbox', 'playstation', 'nintendo', 'steam', 'gamer', 'arcade', 'virtual reality', 'vr', 'metaverse']
  },
  {
    emoji: '🎵',
    keywords: ['music', 'song', 'audio', 'sound', 'tune', 'listen', 'concert', 'band', 'album', 'guitar', 'piano', 'beat', 'singer', 'podcast']
  },
  {
    emoji: '🏋️',
    keywords: ['fit', 'gym', 'workout', 'exercise', 'muscle', 'run', 'athlete', 'crossfit', 'yoga', 'trainer', 'cardio']
  },
  {
    emoji: '⚽',
    keywords: ['sport', 'ball', 'soccer', 'basketball', 'tennis', 'coach', 'championship', 'stadium', 'football', 'golf']
  },
  {
    emoji: '👗',
    keywords: ['fashion', 'dress', 'wear', 'clothes', 'style', 'trend', 'boutique', 'attire', 'wardrobe', 'jewelry', 'shoes']
  },
  {
    emoji: '💄',
    keywords: ['beauty', 'makeup', 'lip', 'salon', 'skin', 'skincare', 'cosmetic', 'perfume', 'glow', 'hair']
  },
  {
    emoji: '🌿',
    keywords: ['environment', 'green', 'eco', 'plant', 'tree', 'nature', 'earth', 'recycling', 'garden', 'flower', 'bio', 'sustainable', 'organic', 'solar']
  },
  {
    emoji: '🛍️',
    keywords: ['shop', 'buy', 'store', 'sale', 'cart', 'discount', 'retail', 'deal', 'gift', 'customer', 'e-commerce', 'checkout']
  }
];

// Fallback Luxury Emojis
const LUXURY_EMOJIS = ['✨', '💎', '🌟', '💡', '👑', '🔥', '🎨', '🚀', '🔑', '🎯'];

// 4. Custom Luxury Themes
const LUXURY_THEMES = [
  'theme-cream',
  'theme-beige',
  'theme-peach',
  'theme-lavender',
  'theme-mint',
  'theme-champagne',
  'theme-coral',
  'theme-ivory'
];

// ==========================================================================
// INITIALIZATION AND API KEY MANAGEMENT
// ==========================================================================

// Retrieve the active API key (Code hardcoding first, then localStorage)
function getApiKey() {
  if (API_KEY && API_KEY.trim() !== '') {
    return API_KEY.trim();
  }
  return localStorage.getItem('gemini_api_key') || '';
}

// Display the stored API Key in the settings input on load
document.addEventListener('DOMContentLoaded', () => {
  const storedKey = localStorage.getItem('gemini_api_key');
  if (storedKey) {
    apiKeyInput.value = storedKey;
  }
  
  // Prompt the user to enter their API key if none is found
  if (!getApiKey()) {
    setTimeout(() => {
      showToast('Welcome! Please configure your Gemini API Key using the top-right settings icon.', 'error');
      openModal();
    }, 1000);
  }
});

// Modal Operations
function openModal() {
  settingsModal.classList.remove('hidden');
  apiKeyInput.focus();
}

function closeModal() {
  settingsModal.classList.add('hidden');
}

settingsBtn.addEventListener('click', openModal);
closeSettingsBtn.addEventListener('click', closeModal);

// Close modal if user clicks outside of the content card
settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) {
    closeModal();
  }
});

// ESC Key Support for closing modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !settingsModal.classList.contains('hidden')) {
    closeModal();
  }
});

// Save settings key
settingsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const newKey = apiKeyInput.value.trim();
  if (newKey) {
    localStorage.setItem('gemini_api_key', newKey);
    showToast('API Key saved successfully!', 'success');
    closeModal();
  }
});

// Clear settings key
clearKeyBtn.addEventListener('click', () => {
  localStorage.removeItem('gemini_api_key');
  apiKeyInput.value = '';
  showToast('API Key removed from browser storage.', 'success');
});

// ==========================================================================
// TOAST NOTIFICATIONS SYSTEM
// ==========================================================================
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Choose icon based on type
  const icon = type === 'success' 
    ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="#FAF6F0" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="#FAF6F0" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg>`;

  toast.innerHTML = `${icon} <span>${message}</span>`;
  toastContainer.appendChild(toast);
  
  // Auto-remove toast after transition finishes (3 seconds total matching CSS)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ==========================================================================
// EMOJI & THEME CLASSIFIERS
// ==========================================================================

// Predict emoji category using keyword analysis
function determineProductEmoji(productIdea) {
  const normalized = productIdea.toLowerCase();
  
  for (const category of CATEGORIES) {
    for (const kw of category.keywords) {
      if (normalized.includes(kw)) {
        return category.emoji;
      }
    }
  }
  
  // Return random premium emoji if no keywords match
  const randIndex = Math.floor(Math.random() * LUXURY_EMOJIS.length);
  return LUXURY_EMOJIS[randIndex];
}

// Apply random theme class to card
function applyRandomTheme(cardElement) {
  // Clear any existing luxury theme classes
  LUXURY_THEMES.forEach(theme => cardElement.classList.remove(theme));
  
  // Pick and apply a new one
  const randTheme = LUXURY_THEMES[Math.floor(Math.random() * LUXURY_THEMES.length)];
  cardElement.classList.add(randTheme);
}

// ==========================================================================
// CORE GENERATOR ENGINE (API INTERACTION)
// ==========================================================================

generatorForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const productIdea = productIdeaInput.value.trim();
  
  // Validation
  if (!productIdea) {
    showToast('Please type a product idea first.', 'error');
    productIdeaInput.focus();
    return;
  }
  
  const apiKey = getApiKey();
  if (!apiKey) {
    showToast('Gemini API key is required. Click the settings gear to configure.', 'error');
    openModal();
    return;
  }
  
  // Trigger loading state UI
  setLoadingState(true);
  
  try {
    // Construct System Prompt
    const systemPrompt = `Generate marketing content for this product idea:
${productIdea}

Please generate:

1.
Product Name
Short
Catchy
Professional

2.

Tagline
One memorable sentence.

3.

Description
2-3 engaging marketing sentences.

Return ONLY valid JSON.

Required JSON format

{
"productName":"",
"tagline":"",
"description":""
}

Do not return markdown.

Do not return explanations.

Return JSON only.`;

    // Construct POST payload for Gemini 2.5 Flash API
    const requestPayload = {
      contents: [
        {
          parts: [
            {
              text: systemPrompt
            }
          ]
        }
      ]
    };
    
    const apiURL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    // Fetch request
    const response = await fetch(apiURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestPayload)
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const message = errorData.error?.message || `HTTP ${response.status} Error`;
      throw new Error(message);
    }
    
    const responseData = await response.json();
    
    // Extract part text using correct structure
    let generatedText = '';
    try {
      generatedText = responseData.candidates[0].content.parts[0].text;
    } catch (e) {
      throw new Error('Malformed API response structure.');
    }
    
    // Clean response using regex to strip markdown block wrappers
    let cleanJSON = generatedText.trim();
    // Match and remove ```json ... ``` or ``` ... ```
    cleanJSON = cleanJSON.replace(/^```(?:json)?\s*/i, '');
    cleanJSON = cleanJSON.replace(/```\s*$/i, '');
    cleanJSON = cleanJSON.trim();
    
    // Safely parse JSON
    let parsedContent;
    try {
      parsedContent = JSON.parse(cleanJSON);
    } catch (err) {
      console.warn("Raw Gemini Text that failed to parse: ", generatedText);
      throw new Error('API did not return a valid JSON format. Please retry.');
    }
    
    // Validate output structure fields
    if (!parsedContent.productName || !parsedContent.tagline || !parsedContent.description) {
      throw new Error('Required fields (productName, tagline, description) were missing in JSON response.');
    }
    
    // Apply Output Content to Card
    cardName.textContent = parsedContent.productName;
    cardTagline.textContent = `"${parsedContent.tagline}"`;
    cardDescription.textContent = parsedContent.description;
    
    // Set dynamic properties (Emoji & Pastel theme)
    cardEmoji.textContent = determineProductEmoji(productIdea);
    applyRandomTheme(productCard);
    
    // Transition loading out, display card in
    setLoadingState(false);
    displayCardResult(true);
    
    // Accessibility: Move focus to the generated card for screen readers
    setTimeout(() => {
      productCard.focus();
    }, 150);
    
  } catch (error) {
    console.error('Gemini Generation Error:', error);
    setLoadingState(false);
    showErrorCard(error.message);
  }
});

// Update form items during loading states
function setLoadingState(isLoading) {
  if (isLoading) {
    // Disable inputs
    generateBtn.disabled = true;
    productIdeaInput.disabled = true;
    
    // Change Button Copy
    generateBtn.querySelector('.btn-text').textContent = 'Generating...';
    
    // Hide previous frames
    inputSection.classList.add('hidden');
    cardDisplayContainer.classList.add('hidden');
    errorCard.classList.add('hidden');
    
    // Show spinner
    loadingState.classList.remove('hidden');
  } else {
    // Enable inputs
    generateBtn.disabled = false;
    productIdeaInput.disabled = false;
    
    // Restore Button Copy
    generateBtn.querySelector('.btn-text').textContent = 'Generate Product Card';
    
    // Hide spinner
    loadingState.classList.add('hidden');
  }
}

// Display Card Result
function displayCardResult(show) {
  if (show) {
    inputSection.classList.add('hidden');
    cardDisplayContainer.classList.remove('hidden');
    
    // Smooth scroll down to output on mobile screens
    window.scrollTo({
      top: cardDisplayContainer.offsetTop - 20,
      behavior: 'smooth'
    });
  } else {
    cardDisplayContainer.classList.add('hidden');
    inputSection.classList.remove('hidden');
  }
}

// Show error layout
function showErrorCard(message) {
  errorCard.classList.remove('hidden');
  errorMsg.textContent = message || 'Please check your configuration or network connection and try again.';
  
  // Hide other frames
  inputSection.classList.add('hidden');
  cardDisplayContainer.classList.add('hidden');
}

// Clear error and restore
errorDismissBtn.addEventListener('click', () => {
  errorCard.classList.add('hidden');
  inputSection.classList.remove('hidden');
  productIdeaInput.focus();
});

// ==========================================================================
// ADDITIONAL FEATURES (CLIPBOARD & RE-GENERATE)
// ==========================================================================

// Copy card data
copyBtn.addEventListener('click', () => {
  const emoji = cardEmoji.textContent;
  const name = cardName.textContent;
  const tagline = cardTagline.textContent;
  const description = cardDescription.textContent;
  
  const formattedText = `${emoji} Product: ${name}
Tagline: ${tagline}
Description: ${description}`;

  navigator.clipboard.writeText(formattedText)
    .then(() => {
      showToast('Copied Successfully', 'success');
    })
    .catch((err) => {
      console.error('Clipboard copy failed:', err);
      showToast('Failed to copy to clipboard', 'error');
    });
});

// Reset Form to generate next idea
resetBtn.addEventListener('click', () => {
  displayCardResult(false);
  productIdeaInput.value = '';
  productIdeaInput.focus();
});
