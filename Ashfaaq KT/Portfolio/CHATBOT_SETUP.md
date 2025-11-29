# Chatbot AI Setup Guide

Your portfolio chatbot now supports AI-powered responses using either **Google Gemini** (free) or **OpenAI ChatGPT** (paid).

## Quick Setup

### Option 1: Google Gemini (Recommended - FREE)

1. **Get your free API key:**
   - Visit: https://makersuite.google.com/app/apikey
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy your API key

2. **Configure in script.js:**
   - Open `Portfolio/script.js`
   - Find the line: `const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';`
   - Replace `'YOUR_GEMINI_API_KEY'` with your actual API key
   - Example: `const GEMINI_API_KEY = 'AIzaSyAbc123...';`

3. **Save and test:**
   - Save the file
   - Refresh your portfolio website
   - Try asking the chatbot a question!

### Option 2: OpenAI ChatGPT (Paid)

1. **Get your API key:**
   - Visit: https://platform.openai.com/api-keys
   - Sign in or create an account
   - Click "Create new secret key"
   - Copy your API key (you'll need to add payment method)

2. **Configure in script.js:**
   - Open `Portfolio/script.js`
   - Find the line: `const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY';`
   - Replace `'YOUR_OPENAI_API_KEY'` with your actual API key
   - Example: `const OPENAI_API_KEY = 'sk-abc123...';`

3. **Save and test:**
   - Save the file
   - Refresh your portfolio website
   - Try asking the chatbot a question!

## How It Works

- **Priority:** If both APIs are configured, Gemini will be used first, then ChatGPT as fallback
- **Fallback:** If no API is configured or both fail, the chatbot uses the local knowledge base with fuzzy matching
- **Smart Responses:** The AI is trained with information about Ashfaaq from the portfolio

## Security Note

⚠️ **Important:** Never commit your API keys to public repositories. If you're using version control:
- Add `script.js` to `.gitignore`, OR
- Use environment variables (for production), OR
- Keep your API keys in a separate config file that's not tracked

## Troubleshooting

- **Chatbot not responding with AI:** Check browser console (F12) for errors
- **API errors:** Verify your API key is correct and has proper permissions
- **Rate limits:** Free tiers have usage limits; upgrade if needed
- **CORS issues:** If you see CORS errors, you may need to use a backend proxy

## Features

✅ AI-powered natural language understanding  
✅ Handles spelling mistakes and typos  
✅ Context-aware responses about Ashfaaq  
✅ Automatic fallback to local knowledge base  
✅ Typing indicators for better UX  
✅ Supports both Gemini and ChatGPT  

Enjoy your AI-powered chatbot! 🚀

