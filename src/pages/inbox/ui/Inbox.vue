<script setup lang="ts">
import { useGetInbox } from '../api/inboxQueries'
import { useQueryClient } from '@tanstack/vue-query'
import { INBOX_QUERY_KEYS } from '../api/keys'
import { TaskList } from '@/widgets/task-list'
import { TASK_STATUS } from '@/entities/task'

const queryClient = useQueryClient()

const { data: inbox, isError, isLoading } = useGetInbox()
</script>

<template>
  <TaskList
    :status="TASK_STATUS.inbox.eng"
    :tasks="inbox"
    :is-error="isError"
    :is-loading="isLoading"
    @create-success="queryClient.invalidateQueries({ queryKey: INBOX_QUERY_KEYS.lists.all() })"
    @delete-success="queryClient.invalidateQueries({ queryKey: INBOX_QUERY_KEYS.lists.all() })"
    @update-success="queryClient.invalidateQueries({ queryKey: INBOX_QUERY_KEYS.lists.all() })"
  />
</template>
