<script setup lang="ts">
import type { ITaskEmits, ITaskProps } from '../model/types'
import { useDeleteTask } from '../api/taskMutations'
import TaskEditForm from './TaskEditForm.vue'
import TaskView from './TaskView.vue'
import { useTaskForm } from '../model/useTaskForm'

const props = defineProps<ITaskProps>()
const emit = defineEmits<ITaskEmits>()

const { handleCancel, handleSubmit, isEdit, isUpdatePending } = useTaskForm(props, emit)

const { mutate: deleteTask, isPending } = useDeleteTask()
</script>

<template>
  <TaskEditForm
    v-if="isEdit || isCreate"
    :task="task"
    :is-pending="isCreatePending || isUpdatePending"
    @submit="(task) => handleSubmit(task)"
    @cancel="handleCancel"
  />

  <TaskView
    v-else
    v-model:is-edit="isEdit"
    :task="task"
    :is-delete-pending="isPending"
    @delete="
      deleteTask(task.id, {
        onSuccess: () => emit('deleteSuccess'),
      })
    "
  />
</template>
