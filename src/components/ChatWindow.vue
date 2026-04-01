<template>
  <div>
    <!-- Chat Toggle Button (always visible) -->
    <button
      class="chat-toggle"
      @click="isOpen = !isOpen"
      :class="{ 'open': isOpen }"
    >
      {{ isOpen ? '✕' : '💬' }}
    </button>

    <!-- Chat Window -->
    <Transition name="slide-up">
      <div v-if="isOpen" class="chat-window">
        <div class="chat-header">
          <h3>🤖 AI Chat Assistant</h3>
          <p class="status">
            Lock Status:
            <span :class="{ active: isLocked, inactive: !isLocked }">
              {{ isLocked ? '🔒 LOCKED' : '🔓 Unlocked' }}
            </span>
          </p>
        </div>

        <div class="chat-messages" ref="messagesContainer">
          <div class="message bot">
            <p><strong>Bot:</strong> Hi! Focus the textarea below to test scroll locking.
            The background should stop scrolling, but you can still scroll here.</p>
          </div>

          <div v-for="(msg, i) in messages" :key="i" class="message" :class="msg.type">
            <p><strong>{{ msg.type === 'user' ? 'You' : 'Bot' }}:</strong> {{ msg.text }}</p>
          </div>

          <!-- Padding messages to make it scrollable -->
          <div v-for="i in 20" :key="`filler-${i}`" class="message bot">
            <p><strong>Bot:</strong> Message {{ i }} - This chat should be scrollable even when background is locked.</p>
          </div>
        </div>

        <div class="chat-input-container">
          <textarea
            v-model="inputText"
            @focus="handleFocus"
            @blur="handleBlur"
            @keydown.enter.prevent="sendMessage"
            placeholder="Type a message... (Focus here to lock background scroll)"
            class="chat-textarea"
            ref="textareaRef"
          ></textarea>
          <button @click="sendMessage" class="send-btn">Send</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'

const props = defineProps({
  method: {
    type: Object,
    required: true
  }
})

const isOpen = ref(false)
const isLocked = ref(false)
const inputText = ref('')
const messages = ref([])
const textareaRef = ref(null)
const messagesContainer = ref(null)

let scrollPosition = 0
let touchMoveHandler = null

const handleFocus = () => {
  isLocked.value = true
  applyScrollLock()
}

const handleBlur = () => {
  isLocked.value = false
  removeScrollLock()
}

const preventIfNotChat = (e) => {
  const chatWindow = document.querySelector('.chat-window')
  if (chatWindow?.contains(e.target)) return

  e.preventDefault()
  e.stopPropagation()

  if (e.type === 'scroll' && window.pageYOffset !== scrollPosition) {
    window.scrollTo(0, scrollPosition)
  }
}

const lockDOM = (bodyClass, useFixedPosition = false) => {
  const body = document.body
  body.classList.add(bodyClass)
  if (useFixedPosition) {
    body.style.top = `-${scrollPosition}px`
  }
}

const applyScrollLock = () => {
  const body = document.body
  body.classList.remove('scroll-lock-overflow', 'scroll-lock-combo')
  scrollPosition = window.pageYOffset || window.scrollY

  switch (props.method.id) {
    case 'overflow':
      lockDOM('scroll-lock-overflow')
      break

    case 'combo':
      lockDOM('scroll-lock-combo', true)
      break

    case 'prevent-touch':
      lockDOM('scroll-lock-overflow')
      touchMoveHandler = (e) => e.preventDefault()
      document.addEventListener('touchmove', touchMoveHandler, { passive: false })
      break

    case 'prevent-touch-selective':
      lockDOM('scroll-lock-combo', true)
      document.addEventListener('touchmove', preventIfNotChat, { passive: false })
      window.addEventListener('scroll', preventIfNotChat, { passive: false })
      break
  }
}


const removeScrollLock = () => {
  const body = document.body

  body.classList.remove('scroll-lock-overflow', 'scroll-lock-combo')
  body.style.top = ''

  if (touchMoveHandler) {
    document.removeEventListener('touchmove', touchMoveHandler)
    touchMoveHandler = null
  }

  document.removeEventListener('touchmove', preventIfNotChat)
  window.removeEventListener('scroll', preventIfNotChat)

  if (['combo', 'prevent-touch-selective'].includes(props.method.id)) {
    window.scrollTo(0, scrollPosition)
  }
}

const sendMessage = () => {
  if (!inputText.value.trim()) return

  messages.value.push({
    type: 'user',
    text: inputText.value
  })

  messages.value.push({
    type: 'bot',
    text: `You said: "${inputText.value}"`
  })

  inputText.value = ''

  // Scroll to bottom
  setTimeout(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  }, 50)
}

onUnmounted(() => {
  if (isLocked.value) removeScrollLock()
})
</script>

<style scoped>
/* Chat Toggle Button */
.chat-toggle {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 999;
  transition: transform 0.2s, box-shadow 0.2s;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.chat-toggle:active {
  transform: scale(0.95);
}

.chat-toggle.open {
  background: #ff4757;
}

/* Chat Window - Mobile First */
.chat-window {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 10vh;
  background: white;
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 998;
  overflow: hidden;
  overscroll-behavior: contain; /* Prevent scroll chaining */
}

/* Chat Header */
.chat-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 16px;
  border-radius: 16px 16px 0 0;
  flex-shrink: 0;
}

.chat-header h3 {
  margin: 0 0 6px 0;
  font-size: 1.1em;
}

.chat-header .status {
  margin: 0;
  font-size: 0.85em;
  opacity: 0.95;
}

.status .active {
  color: #ffd700;
  font-weight: bold;
}

.status .inactive {
  opacity: 0.8;
}

/* Chat Messages */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  background: #f9f9f9;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain; /* Prevent scroll chaining */
  overscroll-behavior-y: contain; /* iOS specific */
}

.message {
  margin: 10px 0;
  padding: 10px 12px;
  border-radius: 8px;
  animation: fadeIn 0.3s;
  font-size: 0.9em;
  line-height: 1.5;
}

.message.bot {
  background: #e8eeff;
  border-left: 3px solid #667eea;
}

.message.user {
  background: #e8f5e9;
  border-left: 3px solid #4caf50;
}

.message p {
  margin: 0;
  word-wrap: break-word;
}

.message strong {
  color: #333;
}

/* Chat Input */
.chat-input-container {
  padding: 12px;
  background: white;
  border-top: 1px solid #e0e0e0;
  display: flex;
  gap: 8px;
  flex-shrink: 0;
  /* Prevent keyboard from causing issues */
  position: relative;
}

.chat-textarea {
  flex: 1;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-family: inherit;
  font-size: 16px; /* Prevents zoom on iOS */
  resize: none;
  height: 44px; /* Minimum touch target */
  transition: border-color 0.2s;
  -webkit-appearance: none;
  overscroll-behavior: contain; /* Prevent scroll chaining */
  touch-action: manipulation; /* Only allow tap, no scroll gestures */
}

.chat-textarea:focus {
  outline: none;
  border-color: #667eea;
  background: #fafbff;
}

.send-btn {
  padding: 0 16px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9em;
  min-width: 60px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.send-btn:active {
  background: #5568d3;
  transform: scale(0.98);
}

/* Transitions */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Tablet and Desktop */
@media (min-width: 640px) {
  .chat-window {
    bottom: 90px;
    right: 20px;
    left: auto;
    top: auto;
    width: 400px;
    height: 600px;
    max-height: calc(100vh - 120px);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }

  .chat-toggle {
    width: 60px;
    height: 60px;
    bottom: 24px;
    right: 24px;
  }

  .chat-header h3 {
    font-size: 1.2em;
  }

  .chat-header .status {
    font-size: 0.9em;
  }

  .message {
    margin: 12px 0;
    padding: 12px;
    font-size: 1em;
  }

  .chat-messages {
    padding: 16px;
  }

  .chat-input-container {
    padding: 16px;
  }

  .chat-textarea {
    height: 60px;
    font-size: 14px;
  }

  .send-btn {
    padding: 12px 20px;
    font-size: 1em;
  }

  .slide-up-enter-from,
  .slide-up-leave-to {
    transform: translateY(20px);
  }
}

/* Large Desktop */
@media (min-width: 1024px) {
  .chat-window {
    width: 420px;
  }
}
</style>
