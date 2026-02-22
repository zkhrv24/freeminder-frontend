import { DEFAULT_TASK, useCreateTask, type ITask } from '@/entities/task'
import { nextTick, ref, type ComponentPublicInstance } from 'vue'

export function useTaskCreation() {
  const createFormRef = ref<ComponentPublicInstance | null>(null)
  const currentTask = ref<ITask | null>(null)
  const { mutate: createTask, isPending: isCreatePending } = useCreateTask()

  function onOpenCreateForm(status: string) {
    currentTask.value = { ...DEFAULT_TASK, status: status }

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

  function onCreate(task: ITask, invalidationCallback: () => void) {
    currentTask.value = task

    if (!currentTask.value) return

    createTask(
      {
        status: currentTask.value.status,
        title: currentTask.value.title,
        description: currentTask.value.description,
      },
      {
        onSuccess: () => {
          invalidationCallback()
          // queryClient.invalidateQueries(INBOX_QUERY_KEYS.invalidate.allInbox())
          currentTask.value = null
        },
      }
    )
  }

  return {
    createFormRef,
    currentTask,

    onOpenCreateForm,
    onCreate,
    isCreatePending,
  }
}
