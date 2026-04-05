import { ref } from 'vue'
import { useUpdateTask } from '../api/taskMutations'
import type { ITask, ITaskProps } from './types'

type ITaskEmit = ((evt: 'create', task: ITask) => void) &
  ((evt: 'cancel') => void) &
  ((evt: 'deleteSuccess') => void) &
  ((evt: 'updateSuccess') => void)

export function useTaskForm(props: ITaskProps, emit: ITaskEmit) {
  const isEdit = ref<boolean>(false)

  const { mutate: updateTask, isPending: isUpdatePending } = useUpdateTask()

  function handleSubmit(task: ITask) {
    if (props.isCreate) {
      emit('create', task)
    } else {
      updateTask(
        {
          id: task.id,
          title: task.title,
          description: task.description,
          status: task.status
        },
        {
          onSuccess: () => {
            emit('updateSuccess')
            isEdit.value = false
          },
        }
      )
    }
  }

  function handleCancel() {
    isEdit.value = false
    emit('cancel')
  }

  return {
    handleSubmit,
    handleCancel,
    isEdit,
    isUpdatePending,
  }
}
