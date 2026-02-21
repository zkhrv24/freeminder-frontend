<script setup lang="ts">
import { TaskItem } from '@/entities/task'
import { useGetInbox } from '../api/inboxQueries'
import InboxSkeleton from './InboxSkeleton.vue'
import { BaseButton, FadeTransition, Plus } from '@/shared/ui'
import { useQueryClient } from '@tanstack/vue-query'
import { INBOX_QUERY_KEYS } from '../api/keys'
import { useCreateInboxTask } from '../model/useCreateInboxTask'

const queryClient = useQueryClient()

const { data: inbox, isError, isLoading } = useGetInbox()

const { createFormRef, currentTask, onOpenCreateForm, onCreate, isCreatePending } =
  useCreateInboxTask()
</script>

<template>
  <main class="base-block flex h-full flex-1 flex-col rounded-lg">
    <header class="border-b border-borders-secondary p-2 px-4 shadow-xs">
      <BaseButton
        content-class-name="flex items-center gap-2 text-base"
        class-name="px-2 py-1"
        @click="onOpenCreateForm"
      >
        <Plus class="size-5" />
        <span>Добавить</span>
      </BaseButton>
    </header>
    <FadeTransition>
      <InboxSkeleton v-if="isLoading" />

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
            @create="(task) => onCreate(task)"
          />
          <TaskItem
            v-for="task in inbox"
            :key="task.id"
            :task="task"
            @delete-success="queryClient.invalidateQueries(INBOX_QUERY_KEYS.invalidate.allInbox())"
            @update-success="queryClient.invalidateQueries(INBOX_QUERY_KEYS.invalidate.allInbox())"
          />
        </TransitionGroup>
      </ul>
    </FadeTransition>
  </main>
</template>
