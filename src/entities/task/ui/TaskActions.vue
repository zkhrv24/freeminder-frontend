<script setup lang="ts">
import { BaseButton, Delete, Edit } from '@/shared/ui'

const props = defineProps<{
  isDeletePending: boolean
}>()

const emit = defineEmits<{
  activateEdit: []
  delete: []
}>()
</script>

<template>
  <div class="flex items-center gap-2">
    <BaseButton
      variant="ghost"
      color="secondary"
      class-name="p-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all"
      @click="emit('activateEdit')"
    >
      <Edit class="size-5" />
    </BaseButton>

    <BaseButton
      variant="ghost"
      color="error"
      :loading="isDeletePending"
      class-name="p-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all"
      @click="emit('delete')"
    >
      <Delete class="size-5" />
    </BaseButton>
  </div>
</template>
