<script setup lang="ts">
import { BaseButton, BaseInput } from '@/shared/ui'
import type { ITask } from '../model/types'
import { watch } from 'vue'
import { useField, useForm } from 'vee-validate'
import { taskSchema, type TaskFormValues } from '../model/taskSchema'
import { toTypedSchema } from '@vee-validate/zod'

const props = defineProps<{
  task: ITask
  isPending?: boolean
}>()

const emit = defineEmits<{
  submit: [task: ITask]
  cancel: []
}>()

const { handleSubmit, resetForm } = useForm<TaskFormValues>({
  validationSchema: toTypedSchema(taskSchema),
  initialValues: {
    title: props.task.title,
    description: props.task.description,
  },
})

const {
  value: title,
  errorMessage: titleError,
  handleBlur,
} = useField<TaskFormValues['title']>('title')
const { value: description, errorMessage: descriptionError } =
  useField<TaskFormValues['description']>('description')

watch(
  () => props.task,
  (newTask) => {
    resetForm({
      values: {
        title: newTask.title,
        description: newTask.description,
      },
    })
  },
  { deep: true }
)

function handleCancel() {
  resetForm()
  emit('cancel')
}

const onSubmit = handleSubmit((values) => {
  emit('submit', {
    ...props.task,
    ...values,
  })
})
</script>

<template>
  <li class="base-block rounded-lg p-2 shadow-xs" role="listitem" aria-labelledby="add-task-title">
    <form class="flex flex-col gap-2" @submit.prevent="onSubmit">
      <BaseInput
        :id="`task-${task.id}-title`"
        v-model:model-value="title"
        label="Название"
        class-name="p-1 px-2 text-sm rounded"
        placeholder="Задача"
        :error="titleError"
        @blur="handleBlur($event)"
      />
      <div class="flex flex-col gap-1">
        <label
          :for="`task-${task.id}-description`"
          class="flex gap-1 text-sm font-semibold text-txt-primary"
        >
          Описание
        </label>
        <textarea
          :id="`task-${task.id}-description`"
          v-model="description"
          class="text-sm"
          placeholder="Описание задачи"
          :class="{ 'border-red-500': !!descriptionError }"
        />
        <span v-if="descriptionError" class="text-xs text-red-500">{{ descriptionError }}</span>
      </div>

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
          aria-label="Отменить редактирование"
          @click="handleCancel"
        >
          Отменить
        </BaseButton>
      </div>
    </form>
  </li>
</template>
