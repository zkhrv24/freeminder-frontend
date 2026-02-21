import { DEFAULT_TASK, useCreateTask, type ITask } from '@/entities/task'
import { useQueryClient } from '@tanstack/vue-query'
import { nextTick, ref, type ComponentPublicInstance } from 'vue'
import { INBOX_QUERY_KEYS } from '../api/keys'

export function useCreateInboxTask() {
  const queryClient = useQueryClient()

  const createFormRef = ref<ComponentPublicInstance | null>(null)
  const currentTask = ref<ITask | null>(null)
  const { mutate: createTask, isPending: isCreatePending } = useCreateTask()

  function onOpenCreateForm() {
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

  function onCreate(task: ITask) {
    currentTask.value = task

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

  return {
    createFormRef,
    currentTask,

    onOpenCreateForm,
    onCreate, isCreatePending
  }
}
