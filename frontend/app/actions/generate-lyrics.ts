export async function generateLyrics(
  mood: string,
  userPrompt: string,
  maxLength: number = 200
): Promise<string> {
  try {
    const response = await fetch('http://localhost:5000/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mood,
        user_prompt: userPrompt,
        max_length: maxLength,
        temperature: 0.8,
        top_p: 0.9,
        top_k: 50,
        repetition_penalty: 1.2
      })
    })

    if (!response.ok) {
      throw new Error(`Backend error: ${response.statusText}`)
    }

    const data = await response.json()
    
    if (!data.success) {
      throw new Error(data.error || 'Failed to generate lyrics')
    }

    return data.lyrics
  } catch (error) {
    throw new Error(`Error calling backend: ${error instanceof Error ? error.message : String(error)}`)
  }
}

export async function getMoods(): Promise<string[]> {
  try {
    const response = await fetch('http://localhost:5000/moods')
    const data = await response.json()
    return data.moods || []
  } catch (error) {
    console.error('Error fetching moods:', error)
    return ["sad pop", "rap", "romantic"]
  }
}
