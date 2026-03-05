<template>
  <ul class="flex flex-col gap-2 p-4">
    <li v-for="(_, i) in 5" :key="'shimmer' + i" class="shimmer h-12 rounded shadow"></li>
  </ul>
</template>
