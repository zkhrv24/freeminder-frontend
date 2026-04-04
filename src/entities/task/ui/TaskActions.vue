<script setup lang="ts">
import { Button } from 'primevue'

defineProps<{
  isDeletePending: boolean
}>()

const emit = defineEmits<{
  activateEdit: []
  delete: []
}>()
</script>

<template>
  <div class="flex items-center gap-2">
    <Button
      variant="text"
      icon="pi pi-pencil"
      size="small"
      class="pointer-events-none opacity-0 transition-all! group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100"
      @click="emit('activateEdit')"
    />

    <Button
      severity="danger"
      variant="text"
      icon="pi pi-trash"
      size="small"
      class="pointer-events-none opacity-0 transition-all! group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100"
      @click="emit('delete')"
    />
  </div>
</template>
