<script setup lang="ts">
import { BaseButton, BaseInput } from '@/shared/ui'
import type { ITask } from '../model/types'
import { ref } from 'vue'

const props = defineProps<{
  task: ITask
  isPending?: boolean
}>()

const emit = defineEmits<{
  submit: [task: ITask]
  cancel: []
}>()

const localTask = ref<ITask>({ ...props.task })

function handleCancel() {
  localTask.value = { ...props.task }
  emit('cancel')
}
</script>

<template>
  <li class="base-block rounded-lg p-2 shadow-xs" role="listitem" aria-labelledby="add-task-title">
    <form @submit.prevent="emit('submit', localTask)" class="flex flex-col gap-2">
      <BaseInput
        :id="`task-${task.id}-title`"
        v-model:model-value="localTask.title"
        label="Название"
        class-name="p-1 px-2 text-sm rounded"
        placeholder="Задача"
      />
      <label
        :for="`task-${task.id}-description`"
        class="flex gap-1 text-sm font-semibold text-txt-primary"
      >
        Описание
      </label>
      <textarea
        :id="`task-${task.id}-description`"
        class="text-sm"
        placeholder="Описание задачи"
        v-model="localTask.description"
      />

      <div class="flex items-center gap-2 text-sm">
        <BaseButton
          type="submit"
          class-name="py-1"
          :loading="isPending"
          aria-label="Сохранить изменения"
        >
          Сохранить
        </BaseButton>
        <BaseButton
          type="reset"
          class-name="py-1"
          color="secondary"
          @click="handleCancel"
          aria-label="Отменить редактирование"
        >
          Отменить
        </BaseButton>
      </div>
    </form>
  </li>
</template>
