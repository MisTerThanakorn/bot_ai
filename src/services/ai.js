const API_KEY = "YOUR_OPENAI_KEY"

export async function askAI(prompt) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are Jarvis, an intelligent assistant." },
        { role: "user", content: prompt }
      ]
    })
  })

  const data = await res.json()
  return data.choices[0].message.content
}

export async function speechToText() {
  return new Promise(resolve => {
    const rec = new webkitSpeechRecognition()
    rec.lang = "th-TH"
    rec.start()

    rec.onresult = e => resolve(e.results[0][0].transcript)
    rec.onerror = () => resolve(null)
  })
}

export function textToSpeech(text) {
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = "th-TH"
  speechSynthesis.speak(utter)
}
