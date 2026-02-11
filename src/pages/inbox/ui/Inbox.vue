<script setup lang="ts">
import { TaskItem, type ITask, DEFAULT_TASK, useCreateTask } from '@/entities/task'
import { useGetInbox } from '../api/inboxQueries'
import InboxSkeleton from './InboxSkeleton.vue'
import { BaseButton, FadeTransition, Plus } from '@/shared/ui'
import { nextTick, ref, type ComponentPublicInstance } from 'vue'
import { useQueryClient } from '@tanstack/vue-query'
import { INBOX_QUERY_KEYS } from '../api/keys'

const queryClient = useQueryClient()

const { data: inbox, isError, isLoading } = useGetInbox()

const currentTask = ref<ITask | null>(null)

const createFormRef = ref<ComponentPublicInstance | null>(null)

function onCreateClick() {
  currentTask.value = { ...DEFAULT_TASK }

  nextTick(() => {
    const formElement = createFormRef.value?.$el as HTMLElement | undefined

    if (formElement) {
      // Прокручиваем родительский контейнер
      const container = formElement.closest('ul') as HTMLElement
      if (container) {
        container.scrollTo({
          top: formElement.offsetTop,
          behavior: 'smooth',
        })
      }

      const firstInput = formElement.querySelector<HTMLInputElement>('input, textarea')
      firstInput?.focus()
    }
  })
}

const { mutate: createTask, isPending: isCreatePending } = useCreateTask()

function onCreate() {
  if (!currentTask.value) return

  createTask(
    {
      status: 'inbox',
      title: currentTask.value.title,
      description: currentTask.value.description,
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(INBOX_QUERY_KEYS.invalidate.allInbox())
        currentTask.value = null
      },
    }
  )
}
</script>

<template>
  <main class="base-block flex h-full flex-1 flex-col rounded-lg">
    <header class="border-b border-borders-secondary p-2 px-4 shadow-xs">
      <BaseButton
        content-class-name="flex items-center gap-2 text-base"
        class-name="px-2 py-1"
        @click="onCreateClick"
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
            @create="
              (task) => {
                currentTask = task
                onCreate()
              }
            "
          />
          <TaskItem
            v-for="task in inbox"
            :key="task.id"
            :task="task"
            @delete="queryClient.invalidateQueries(INBOX_QUERY_KEYS.invalidate.allInbox())"
            @update="queryClient.invalidateQueries(INBOX_QUERY_KEYS.invalidate.allInbox())"
          />
        </TransitionGroup>
      </ul>
    </FadeTransition>
  </main>
</template>
