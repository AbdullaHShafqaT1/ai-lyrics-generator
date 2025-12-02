# AI Lyrics Generator - Setup & Running

## Backend Setup

1. **Install Python dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Run the Flask server:**
   ```bash
   python app.py
   ```
   The server will start on `http://localhost:5000`

   You should see output like:
   ```
   Loading model and tokenizer...
   Using device: cuda (or cpu)
   Model loaded successfully!
   ```

## Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   pnpm install
   ```

2. **Run the development server:**
   ```bash
   pnpm dev
   ```
   Open `http://localhost:3000` in your browser

## How It Works

1. **Select a Mood**: Choose from available song moods (sad pop, rap, romantic, upbeat, acoustic, rock, indie, electronic)
2. **Click Generate**: The frontend sends a request to the backend
3. **Backend Processing**: 
   - Loads your fine-tuned GPT-2 model
   - Tokenizes the mood prompt
   - Generates lyrics using the model parameters
   - Formats the output with verse/chorus/bridge structure
4. **Display Results**: Formatted lyrics appear on the frontend

## API Endpoints

### POST `/generate`
Generate lyrics for a specific mood.

**Request:**
```json
{
  "mood": "sad pop",
  "max_length": 200,
  "temperature": 0.8,
  "top_p": 0.9,
  "top_k": 50,
  "repetition_penalty": 1.2
}
```

**Response:**
```json
{
  "success": true,
  "lyrics": "Generated song lyrics...",
  "mood": "sad pop"
}
```

### GET `/moods`
Get available moods.

**Response:**
```json
{
  "moods": ["sad pop", "rap", "romantic", "upbeat", "acoustic", "rock", "indie", "electronic"]
}
```

### GET `/health`
Check backend health status.

**Response:**
```json
{
  "status": "ok",
  "device": "cuda" or "cpu"
}
```

## Troubleshooting

- **"Cannot connect to backend"**: Make sure the Flask server is running on port 5000
- **CUDA out of memory**: The app will automatically fall back to CPU
- **Model not loading**: Ensure the `gpt2_lyrics` folder with all model files is in the `backend` directory

## Model Parameters

You can adjust generation quality by modifying parameters in `lyrics-generator.tsx`:

- `temperature` (0.5-1.5): Lower = more predictable, Higher = more creative
- `top_p` (0.0-1.0): Controls diversity via nucleus sampling
- `top_k` (1-100): Keep top-k most likely tokens
- `repetition_penalty` (1.0-2.0): Avoid repetition
- `max_length` (50-500): Maximum tokens to generate
