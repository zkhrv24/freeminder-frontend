<script setup lang="ts">
import { TaskList } from '@/widgets/task-list'
import { useQueryClient } from '@tanstack/vue-query'
import { TASK_STATUS } from '@/entities/task'
import { SCHEDULED_QUERY_KEYS } from '../api/queryKeys'
import { useGetScheduled } from '../api/nextActionsQueries'

const queryClient = useQueryClient()

const { data: scheduled, isLoading, isError } = useGetScheduled()

function invalidateQuery() {
  queryClient.invalidateQueries({ queryKey: SCHEDULED_QUERY_KEYS.lists.all() })
}
</script>

<template>
  <TaskList
    :status="TASK_STATUS.scheduled.eng"
    :tasks="scheduled"
    :is-error="isError"
    :is-loading="isLoading"
    @create-success="invalidateQuery"
    @delete-success="invalidateQuery"
    @update-success="invalidateQuery"
  />
</template>
