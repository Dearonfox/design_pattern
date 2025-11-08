<template>
  <div>
    <select v-model="os">
      <option>Windows</option>
      <option>Mac</option>
    </select>
    <button @click="run">Run</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { clientApp } from '@/patterns/factory'
const os = ref<'Windows'|'Mac'>('Windows')
function run(){ clientApp(os.value) } // 브라우저 콘솔에서 로그 확인
</script>