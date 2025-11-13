<template>
  <div class="flex gap-16">
    <div
      v-for="(v, i) in types"
      :key="i"
      class="item"
      :class="{ active: rank_type == v.rank_type }"
      @click="onclick(v)"
    >
      {{ v.name }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'RankType',
  props: ['types', 'rank_type'],
  methods: {
    onclick(v) {
      this.$router.push({
        query: {
          ...this.$route.query,
          rank_type: v.rank_type
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.item {
  width: 220px;
  height: 48px;
  line-height: 48px;
  text-align: center;
  border: 1px solid #e5e6eb;
  color: #4e5969;
  border-radius: 4px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  &.active {
    border: 1px solid #ff5628;
    background: #fff6f0;
    color: #ff5628;
  }
}
</style>
