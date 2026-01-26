<script setup lang="ts">
import { BaseButton, BaseInput } from '@/shared/ui'
import type { ITask } from '../model'

defineModel<ITask>('task', { required: true })

defineProps<{
  isCreate?: boolean
  isSaving?: boolean
}>()

defineEmits<{
  initEdit: []
  save: []
  cancel: []
}>()

const isEdit = defineModel<boolean>('isEdit')
</script>

<template>
  <li
    v-if="isEdit"
    class="base-block rounded-lg p-2 shadow-xs"
    role="listitem"
    aria-labelledby="add-task-title"
  >
    <form @submit.prevent="$emit('save')" class="flex flex-col gap-2">
      <BaseInput
        :autofocus="true"
        v-model:model-value="task.title"
        label="Название"
        class-name="p-1 px-2 text-sm rounded"
        placeholder="Задача"
      />
      <label for="task-description" class="flex gap-1 text-sm font-semibold text-txt-primary">
        Описание
      </label>
      <textarea
        id="task-description"
        class="text-sm"
        placeholder="Описание задачи"
        v-model="task.description"
      />

      <div class="flex items-center gap-2 text-sm">
        <BaseButton type="submit" class-name="py-1" :loading="isSaving">Сохранить</BaseButton>
        <BaseButton
          type="button"
          class-name="py-1"
          color="secondary"
          @click="
            () => {
              isEdit = false
              $emit('cancel')
            }
          "
        >
          Отменить
        </BaseButton>
      </div>
    </form>
  </li>
  <li
    v-else
    class="base-block flex items-center gap-4 rounded-md px-2 shadow-xs transition-all duration-300 hover:border-bg-secondary hover:bg-bg-primary/75 hover:shadow-bg-secondary"
    @dblclick="
      () => {
        isEdit = true
        $emit('initEdit')
      }
    "
  >
    <input type="checkbox" :id="`task-${task.id}`" />

    <div class="flex flex-col gap-1">
      <label :for="`task-${task.id}`" id="task-title" class="block font-medium">
        {{ task.title }}
      </label>

      <p v-if="task.description" class="text-sm text-txt-secondary" aria-label="Описание задачи">
        {{ task.description }}
      </p>
    </div>
  </li>
</template>
