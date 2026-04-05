<script setup lang="ts">
import { TaskList } from '@/widgets/task-list'
import { useQueryClient } from '@tanstack/vue-query'
import { useGetNextActions } from '../api/nextActionsQueries'
import { TASK_STATUS } from '@/entities/task'
import { NEXT_TASKS_QUERY_KEYS } from '../api/queryKeys'

const queryClient = useQueryClient()

const { data: nextActions, isLoading, isError } = useGetNextActions()

function invalidateQuery() {
  queryClient.invalidateQueries({ queryKey: NEXT_TASKS_QUERY_KEYS.lists.all() })
}
</script>

<template>
  <TaskList
    :status="TASK_STATUS.next.eng"
    :tasks="nextActions"
    :is-error="isError"
    :is-loading="isLoading"
    @create-success="invalidateQuery"
    @delete-success="invalidateQuery"
    @update-success="invalidateQuery"
  />
</template>
