<script setup lang="ts">
import { ACTIVE_TASK_STATUS, type ITask } from '../model/types'
import { watch } from 'vue'
import { useField, useForm } from 'vee-validate'
import { taskSchema, type TaskFormValues } from '../model/taskSchema'
import { toTypedSchema } from '@vee-validate/zod'
import { Button, InputText, Message, Select, Textarea } from 'primevue'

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
    status: props.task.status,
  },
})

const {
  value: title,
  errorMessage: titleError,
  handleBlur,
} = useField<TaskFormValues['title']>('title')

const { value: description } = useField<TaskFormValues['description']>('description')

const { value: status } = useField<TaskFormValues['status']>('status')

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
      <div class="flex gap-4">
        <section class="flex w-2/3 flex-col gap-2">
          <div class="flex flex-col gap-1">
            <label :for="`task-${task.id}-title`" class="text-sm font-semibold">Задача</label>
            <InputText
              :id="`task-${task.id}-title`"
              v-model:model-value="title"
              placeholder="Задача"
              size="small"
              :invalid="!!titleError"
              @blur="handleBlur($event)"
            />
            <Message v-if="titleError" severity="error" size="small" variant="simple">
              {{ titleError }}
            </Message>
          </div>

          <div class="flex flex-col gap-1">
            <label
              :for="`task-${task.id}-description`"
              class="flex gap-1 text-sm font-semibold text-txt-primary"
            >
              Описание
            </label>
            <Textarea
              :id="`task-${task.id}-description`"
              v-model="description"
              size="small"
              placeholder="Описание задачи"
            />
          </div>
        </section>
        <section class="flex w-1/3 flex-col gap-1">
          <label :for="`task-${task.id}-type`" class="text-sm font-semibold">Тип задачи</label>
          <Select
            v-model:model-value="status"
            :label-id="`task-${task.id}-description`"
            size="small"
            empty-message="Нет данных"
            :options="Object.values(ACTIVE_TASK_STATUS)"
            option-value="eng"
            option-label="rus"
          />
        </section>
      </div>

      <div class="flex items-center gap-2 text-sm">
        <Button type="submit" label="Сохранить" size="small" :loading="isPending" />
        <Button
          type="reset"
          severity="secondary"
          label="Отменить"
          size="small"
          :loading="isPending"
          @click="handleCancel"
        />
      </div>
    </form>
  </li>
</template>
