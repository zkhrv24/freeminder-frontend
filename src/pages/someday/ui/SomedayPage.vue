<script setup lang="ts">
import { TaskList } from '@/widgets/task-list'
import { useQueryClient } from '@tanstack/vue-query'
import { TASK_STATUS } from '@/entities/task'
import { useGetSomeday } from '../api/nextActionsQueries'
import { SOMEDAY_QUERY_KEYS } from '../api/queryKeys'


const queryClient = useQueryClient()

const { data: someday, isLoading, isError } = useGetSomeday()

function invalidateQuery() {
  queryClient.invalidateQueries({ queryKey: SOMEDAY_QUERY_KEYS.lists.all() })
}
</script>

<template>
  <TaskList
    :status="TASK_STATUS.someday.eng"
    :tasks="someday"
    :is-error="isError"
    :is-loading="isLoading"
    @create-success="invalidateQuery"
    @delete-success="invalidateQuery"
    @update-success="invalidateQuery"
  />
</template>
