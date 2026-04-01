<template>
  <div class="app">
    <!-- Background Content (should not scroll when chat textarea is focused) -->
    <div class="background-content">
      <header>
        <h1>📱 Body Scroll Lock Test V10</h1>
        <p class="subtitle">Testing different approaches for iOS Safari</p>
      </header>

      <main class="content">
        <section class="info-box">
          <h2>🎯 Current Method: {{ currentMethod.name }}</h2>
          <p>{{ currentMethod.description }}</p>
          <button @click="showMethodSelector = !showMethodSelector" class="method-btn">
            Change Method
          </button>

          <div v-if="showMethodSelector" class="method-selector">
            <h3>Select Scroll Lock Method:</h3>
            <div v-for="method in methods" :key="method.id" class="method-option">
              <label>
                <input
                  type="radio"
                  :value="method.id"
                  v-model="selectedMethodId"
                  @change="showMethodSelector = false"
                >
                <strong>{{ method.name }}</strong>
                <span class="method-desc">{{ method.description }}</span>
              </label>
            </div>
          </div>
        </section>

        <section class="test-instructions">
          <h2>📋 Test Instructions</h2>
          <ol>
            <li>Scroll this page up and down (background should scroll normally)</li>
            <li>Click the chat button in the bottom-right corner</li>
            <li>Click/tap inside the textarea in the chat window</li>
            <li><strong>Try to scroll the background</strong> - it should be locked!</li>
            <li>Scroll inside the chat window - it should still work</li>
            <li>Click outside the textarea (blur) - background scroll should unlock</li>
            <li>Test on iOS Safari where issues are most common</li>
          </ol>
        </section>

        <!-- Long scrollable content -->
        <section class="paragraphs">
          <h2>📝 Background Content (Scroll Test)</h2>
          <p v-for="i in 50" :key="i" class="paragraph">
            <strong>Paragraph {{ i }}:</strong> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
            deserunt mollit anim id est laborum.
          </p>
        </section>
      </main>
    </div>

    <!-- Chat Window Component -->
    <ChatWindow :method="currentMethod" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ChatWindow from './components/ChatWindow.vue'

const selectedMethodId = ref('combo')
const showMethodSelector = ref(false)

const methods = [
  {
    id: 'overflow',
    name: 'Method 1: Overflow Hidden',
    description: 'Simple overflow:hidden on body. Often fails on iOS Safari.'
  },
  {
    id: 'combo',
    name: 'Method 2: Combo (Fixed + Overscroll)',
    description: 'Fixed position + overscroll-behavior. Most reliable for iOS.'
  },
  {
    id: 'prevent-touch',
    name: 'Method 3: Prevent Touch Events',
    description: 'Prevents touchmove events on body. Works but can affect other interactions.'
  },
  {
    id: 'prevent-touch-selective',
    name: 'Method 4: Selective Touch Prevention',
    description: 'Prevents touchmove only on body, allows on chat. More refined approach.'
  }
]

const currentMethod = computed(() =>
  methods.find(m => m.id === selectedMethodId.value)
)
</script>

<style scoped>
.app {
  min-height: 100vh;
}

.background-content {
  padding: 16px;
  max-width: 800px;
  margin: 0 auto;
  padding-bottom: 100px; /* Space for chat button */
}

header {
  text-align: center;
  padding: 24px 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  margin-bottom: 20px;
}

h1 {
  font-size: 1.75em;
  margin-bottom: 8px;
  line-height: 1.2;
}

.subtitle {
  font-size: 0.95em;
  opacity: 0.9;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-box {
  background: #f0f4ff;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.info-box h2 {
  color: #667eea;
  margin-bottom: 8px;
  font-size: 1.1em;
}

.info-box p {
  font-size: 0.9em;
  line-height: 1.5;
}

.method-btn {
  margin-top: 12px;
  padding: 12px 24px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1em;
  font-weight: 600;
  width: 100%;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.method-btn:active {
  background: #5568d3;
  transform: scale(0.98);
}

.method-selector {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 2px solid #ddd;
}

.method-selector h3 {
  margin-bottom: 12px;
  font-size: 1em;
}

.method-option {
  margin: 8px 0;
}

.method-option label {
  display: block;
  padding: 14px;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  border: 2px solid transparent;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.method-option label:active {
  background: #e8eeff;
  border-color: #667eea;
}

.method-option input[type="radio"] {
  margin-right: 10px;
  width: 18px;
  height: 18px;
  vertical-align: middle;
}

.method-option strong {
  display: block;
  margin-bottom: 4px;
  font-size: 0.95em;
}

.method-desc {
  color: #666;
  font-size: 0.85em;
  line-height: 1.4;
  display: block;
  margin-left: 28px;
}

.test-instructions {
  background: #fff9e6;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid #ffa500;
}

.test-instructions h2 {
  color: #ff8c00;
  margin-bottom: 12px;
  font-size: 1.1em;
}

.test-instructions ol {
  margin-left: 20px;
  padding-left: 0;
}

.test-instructions li {
  margin: 8px 0;
  line-height: 1.5;
  font-size: 0.9em;
}

.test-instructions strong {
  color: #ff6b00;
}

.paragraphs {
  background: white;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.paragraphs h2 {
  margin-bottom: 16px;
  color: #333;
  font-size: 1.1em;
}

.paragraph {
  margin: 16px 0;
  padding: 12px;
  background: #fafafa;
  border-radius: 6px;
  line-height: 1.6;
  font-size: 0.9em;
}

.paragraph strong {
  color: #667eea;
}

/* Desktop styles */
@media (min-width: 768px) {
  .background-content {
    padding: 20px;
  }

  header {
    padding: 40px 20px;
  }

  h1 {
    font-size: 2.5em;
  }

  .subtitle {
    font-size: 1.1em;
  }

  .content {
    gap: 30px;
  }

  .info-box,
  .test-instructions,
  .paragraphs {
    padding: 20px;
  }

  .info-box h2,
  .test-instructions h2,
  .paragraphs h2 {
    font-size: 1.5em;
  }

  .method-btn {
    width: auto;
  }

  .method-option strong,
  .test-instructions li,
  .paragraph {
    font-size: 1em;
  }

  .paragraph {
    padding: 15px;
    margin: 20px 0;
  }
}
</style>
