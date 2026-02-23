<script setup lang="ts">
import { TaskItem, type ITask, type Status } from '@/entities/task'
import { BaseButton, FadeTransition, Plus } from '@/shared/ui'
import { useTaskCreation } from '../model/useTaskCreation'
import TaskListSkeleton from './TaskListSkeleton.vue';

const props = defineProps<{
  status: Status
  tasks: ITask[] | undefined
  isLoading: boolean
  isError: boolean
}>()

const emit = defineEmits<{
  createSuccess: []
  updateSuccess: []
  deleteSuccess: []
}>()

const { createFormRef, currentTask, isCreatePending, onCreate, onOpenCreateForm } =
  useTaskCreation()
</script>

<template>
  <main class="base-block flex h-full flex-1 flex-col rounded-lg">
    <header class="border-b border-borders-secondary p-2 px-4 shadow-xs">
      <BaseButton
        content-class-name="flex items-center gap-2 text-base"
        class-name="px-2 py-1"
        @click="onOpenCreateForm(status)"
      >
        <Plus class="size-5" />
        <span>Добавить</span>
      </BaseButton>
    </header>
    <FadeTransition>
      <TaskListSkeleton v-if="isLoading" />

      <h2 v-else-if="isError">Произошла ошибка</h2>

      <ul v-else class="flex flex-1 flex-col gap-2 overflow-x-hidden overflow-y-scroll p-4">
        <TransitionGroup
          mode="out-in"
          enter-from-class="translate-x-12 opacity-0"
          enter-active-class="transition-all duration-300"
          enter-to-class="translate-x-0 opacity-100"
          leave-from-class="translate-x-0 opacity-100"
          leave-active-class="transition-all duration-300"
          leave-to-class="translate-x-12 opacity-0"
        >
          <TaskItem
            ref="createFormRef"
            v-if="currentTask"
            :task="currentTask"
            is-create
            :is-create-pending="isCreatePending"
            @cancel="currentTask = null"
            @create="(task) => onCreate(task, () => emit('createSuccess'))"
          />
          <TaskItem
            v-for="task in tasks"
            :key="task.id"
            :task="task"
            @delete-success="emit('deleteSuccess')"
            @update-success="emit('updateSuccess')"
          />
        </TransitionGroup>
      </ul>
    </FadeTransition>
  </main>
</template>
