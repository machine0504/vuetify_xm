<template>
  <div></div>
</template>
<script>
import { getZjList } from "./getZjList";
export default {
  data() {
    return {};
  },
  async created() {
    try {
      await getZjList(JSON.parse(window.localStorage.getItem("_userinfo")));
    } catch (e) {
      console.log(e)
    }
  },
};
</script>