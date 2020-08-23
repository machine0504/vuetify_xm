<template>
  <div>
    <header>
      <v-icon size="42" @click="goBack">mdi-chevron-left</v-icon>
    </header>
  </div>
</template>
<script>
export default {
  data() {
    return {};
  },
  methods: {
    goBack() {
      this.$router.go(-1);
    },
  },
};
</script>