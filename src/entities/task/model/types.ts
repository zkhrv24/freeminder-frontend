export const TASK_STATUS = {
  inbox: { eng: 'inbox', rus: 'Входящие' },
  next: { eng: 'next_action', rus: 'Текущие действия' },
  scheduled: { eng: 'scheduled', rus: 'Календарь' },
  waiting: { eng: 'waiting_for', rus: 'Ожидание' },
  someday: { eng: 'someday_maybe', rus: 'Когда-нибудь потом' },
  completed: { eng: 'completed', rus: 'Выполненные' },
  deleted: { eng: 'deleted', rus: 'Удаленные' },
} as const

export const ACTIVE_TASK_STATUS = {
  inbox: TASK_STATUS.inbox,
  next: TASK_STATUS.next,
  scheduled: TASK_STATUS.scheduled,
  waiting: TASK_STATUS.waiting,
  someday: TASK_STATUS.someday,
} as const

export const taskStatusValues = Object.values(TASK_STATUS).map(status => status.eng)

export type Status = (typeof TASK_STATUS)[keyof typeof TASK_STATUS]['eng']

export interface ITask {
  id: string
  title: string
  description: string
  status: Status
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
  status: TASK_STATUS.inbox.eng,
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

export type ICreateTaskParams = Pick<ITask, 'title' | 'description' | 'status'>

export interface IUpdateTaskParams extends Partial<ICreateTaskParams> {
  id: string
}
