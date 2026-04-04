<script setup lang="ts">
import { nextTick } from 'vue'
import type { ITask } from '../model/types'
import TaskActions from './TaskActions.vue'
import { Checkbox } from 'primevue'

const props = defineProps<{
  task: ITask
  isDeletePending: boolean
}>()

const emit = defineEmits<{
  delete: []
}>()

const isEdit = defineModel<boolean>('isEdit', { required: true })

async function activateEdit() {
  isEdit.value = true
  await nextTick()
  // Автоматически фокусируем поле ввода
  const input = document.querySelector(`#task-${props.task.id}-title`) as HTMLInputElement
  input?.focus()
}
</script>

<template>
  <li
    class="base-block group flex items-center justify-between rounded-md px-2 py-1 shadow-xs transition-all duration-300 hover:border-bg-secondary hover:bg-bg-primary/75 hover:shadow-bg-secondary"
  >
    <div class="flex items-center gap-4">
      <Checkbox :input-id="`task-${task.id}`" size="small" />

      <div class="flex flex-col gap-1">
        <label id="task-title" :for="`task-${task.id}`" class="block font-medium">
          {{ task.title }}
        </label>

        <p v-if="task.description" class="text-sm text-txt-secondary" aria-label="Описание задачи">
          {{ task.description }}
        </p>
      </div>
    </div>

    <TaskActions
      :is-delete-pending="isDeletePending"
      @activate-edit="activateEdit"
      @delete="emit('delete')"
    />
  </li>
</template>
