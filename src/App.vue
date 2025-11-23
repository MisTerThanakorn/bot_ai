<template>
  <div
    class="relative w-screen h-screen overflow-hidden
           bg-gradient-to-br from-slate-950 via-slate-900 to-black
           text-emerald-100 flex flex-col items-center justify-center"
  >
    <!-- BACKGROUND PARTICLES -->
    <HackerParticles />

    <!-- AVATAR CENTER -->
    <div class="relative z-10 scale-[0.90] md:scale-100">
      <HackerAvatar :volume="volume" :isTalking="isTalking" />
    </div>

    <!-- HUD TEXT + BUTTONS -->
    <div class="relative z-20 mt-6 text-center space-y-3 select-none">
      <div class="text-lg tracking-wide">
        {{ lastMessage }}
      </div>

      <div class="flex gap-3 justify-center">
        <button
          class="px-6 py-2 rounded-full border border-emerald-400/70
                 bg-emerald-500/10 hover:bg-emerald-500/20
                 shadow-[0_0_18px_rgba(16,185,129,0.6)]
                 text-xs uppercase tracking-[0.25em]"
          @click="speakTest"
        >
          พูดทดสอบ
        </button>

        <button
          class="px-6 py-2 rounded-full border border-cyan-400/70
                 bg-cyan-500/10 hover:bg-cyan-500/20
                 shadow-[0_0_22px_rgba(34,211,238,0.7)]
                 text-xs uppercase tracking-[0.25em]"
          @click="listenAndReply"
          :disabled="isListening"
        >
          {{ isListening ? 'กำลังฟัง...' : 'คุยด้วยเสียง' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import HackerAvatar from "./components/HackerAvatar.vue";
import HackerParticles from "./components/HackerParticles.vue";

const volume = ref(0);
const isTalking = ref(false);
const isListening = ref(false);
const lastMessage = ref("");

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// ---------------------- SPEAK ----------------------
function speak(text: string) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "th-TH";

  const timer = setInterval(() => {
    isTalking.value = true;
    volume.value = 0.2 + Math.random() * 0.8;
  }, 70);

  utter.onend = () => {
    clearInterval(timer);
    isTalking.value = false;
    volume.value = 0;
  };

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// ---------------------- GPT ----------------------
async function askJarvis(prompt: string): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an efficient, hacker-style AI named Jarvis. Reply in Thai. Short, clear, cool."
        },
        { role: "user", content: prompt }
      ]
    })
  });

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "ผมตอบไม่ถูกเลยครับ";
}

// ---------------------- LISTEN ----------------------
async function listenAndReply() {
  const SR: any = window.webkitSpeechRecognition || window.SpeechRecognition;
  const recognition = new SR();
  recognition.lang = "th-TH";

  isListening.value = true;
  lastMessage.value = "กำลังฟัง...";

  recognition.start();

  recognition.onresult = async (e: any) => {
    isListening.value = false;
    const text = e.results[0][0].transcript;
    lastMessage.value = `คุณ: ${text}`;

    const reply = await askJarvis(text);
    lastMessage.value = `Jarvis: ${reply}`;
    speak(reply);
  };

  recognition.onerror = () => {
    isListening.value = false;
    lastMessage.value = "มีปัญหาในการฟังเสียงครับ";
  };

  recognition.onend = () => {
    isListening.value = false;
  };
}

onMounted(() => {
  const greet = "สวัสดีครับ ผมคือ Jarvis โหมด Hacker พร้อมช่วยคุณแล้วครับ";
  lastMessage.value = greet;
  speak(greet);
});

function speakTest() {
  const text = "กำลังทดสอบระบบเสียงครับ";
  lastMessage.value = text;
  speak(text);
}
</script>
