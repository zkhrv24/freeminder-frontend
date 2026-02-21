export interface ICreateTaskParams {
  title: string
  description: string
  status: string
}

export interface IUpdateTaskParams extends Partial<ICreateTaskParams> {
  id: string
}

export interface ITask {
  id: string
  title: string
  description: string
  status: string //TODO add status entity
  priority: number
  due_date: string | null
  created_at: string
  updated_at: string
  completed_at: string | null
  user_id: string
  project_id: string | null
  context_id: string | null
  is_deferred: boolean
  is_recurring: boolean
  recurrence_pattern: string | null
  waiting_person_id: string | null
}

export const DEFAULT_TASK: ITask = {
  id: 'new-task',
  title: '',
  description: '',
  status: 'inbox',
  created_at: '',
  completed_at: null,
  updated_at: '',
  context_id: null,
  is_deferred: false,
  due_date: '',
  is_recurring: false,
  priority: 0,
  project_id: '',
  recurrence_pattern: '',
  user_id: '',
  waiting_person_id: '',
}

export interface ITaskProps {
  task: ITask
  isCreate?: boolean
  isCreatePending?: boolean
}

export interface ITaskEmits {
  create: [task: ITask]
  cancel: []
  deleteSuccess: []
  updateSuccess: []
}
