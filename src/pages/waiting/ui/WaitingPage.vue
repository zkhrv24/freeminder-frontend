<script setup lang="ts">
import { TaskList } from '@/widgets/task-list'
import { useQueryClient } from '@tanstack/vue-query'
import { TASK_STATUS } from '@/entities/task'
import { useGetWaiting } from '../api/nextActionsQueries'
import { WAITING_QUERY_KEYS } from '../api/queryKeys'


const queryClient = useQueryClient()

const { data: scheduled, isLoading, isError } = useGetWaiting()

function invalidateQuery() {
  queryClient.invalidateQueries({ queryKey: WAITING_QUERY_KEYS.lists.all() })
}
</script>

<template>
  <TaskList
    :status="TASK_STATUS.waiting.eng"
    :tasks="scheduled"
    :is-error="isError"
    :is-loading="isLoading"
    @create-success="invalidateQuery"
    @delete-success="invalidateQuery"
    @update-success="invalidateQuery"
  />
</template>
