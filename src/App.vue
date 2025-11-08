<!-- src/App.vue -->
<template>
  <main style="font-family: system-ui, sans-serif; padding: 24px;">
    <h1>주가 옵서버 데모</h1>
    <div style="margin: 12px 0;">
      <button @click="set90" style="margin-right:8px;">주가 90 설정</button>
      <button @click="set120">주가 120 설정</button>
    </div>

    <ul>
      <li v-for="(line, i) in logs" :key="i">{{ line }}</li>
    </ul>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Stock, PriceDisplay, PriceAlert } from './components/observer'

// 로그 배열
const logs = ref<string[]>([])
const addLog = (s: string) => logs.value.push(s)

// 주체/옵서버 생성 & 등록
const stock = new Stock()
stock.register(new PriceDisplay(addLog))
stock.register(new PriceAlert(addLog))

// 버튼 핸들러
const set90 = () => stock.setPrice(90)
const set120 = () => stock.setPrice(120)
</script>

<style>
button { padding: 6px 10px; border-radius: 6px; cursor: pointer; }
button:hover { filter: brightness(0.95); }
</style>