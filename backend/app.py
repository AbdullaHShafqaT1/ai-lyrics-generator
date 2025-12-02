from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM
import os

app = Flask(__name__)
CORS(app)

# Load model and tokenizer
MODEL_PATH = "./gpt2_lyrics"

print("Loading model and tokenizer...")
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Using device: {device}")

tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
model = AutoModelForCausalLM.from_pretrained(MODEL_PATH).to(device)
model.eval()

print("Model loaded successfully!")

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok", "device": str(device)})

@app.route('/generate', methods=['POST'])
def generate_lyrics():
    try:
        data = request.json
        mood = data.get('mood', 'pop')
        user_prompt = data.get('user_prompt', '')
        max_length = data.get('max_length', 200)
        temperature = data.get('temperature', 0.8)
        top_p = data.get('top_p', 0.9)
        top_k = data.get('top_k', 50)
        repetition_penalty = data.get('repetition_penalty', 1.2)
        
        # Prompt Engineering - Combine base prompt with user input
        base_prompt = f"Write a {mood} song"
        
        if user_prompt.strip():
            # Combine base prompt with user's specific idea
            full_prompt = f"{base_prompt} with the following theme: {user_prompt}\n\n[Verse 1]\n"
        else:
            full_prompt = f"{base_prompt}:\n\n[Verse 1]\n"
        
        # Tokenize
        input_ids = tokenizer(full_prompt, return_tensors="pt").input_ids.to(device)
        
        # Generate
        with torch.no_grad():
            output = model.generate(
                input_ids,
                max_length=max_length,
                do_sample=True,
                top_p=top_p,
                top_k=top_k,
                temperature=temperature,
                repetition_penalty=repetition_penalty,
                pad_token_id=tokenizer.eos_token_id
            )
        
        # Decode
        generated_text = tokenizer.decode(output[0], skip_special_tokens=True)
        
        # Format lyrics
        generated_text = generated_text.replace("[Verse", "\n[Verse")
        generated_text = generated_text.replace("[Chorus", "\n[Chorus")
        generated_text = generated_text.replace("[Bridge", "\n[Bridge")
        
        return jsonify({
            "success": True,
            "lyrics": generated_text,
            "mood": mood,
            "user_prompt": user_prompt
        })
    
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/moods', methods=['GET'])
def get_moods():
    moods = ["sad pop", "rap", "romantic"]
    return jsonify({"moods": moods})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
