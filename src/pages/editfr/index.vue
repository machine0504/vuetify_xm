<template>
  <v-container id="wrap" fluid>
    <v-container>
      <v-container id="head">
        <v-row class="applogo1" justify="center">
          <!-- <v-img v-if="!isBaoJi" src="@/assets/applogo1.gif"></v-img> -->
        </v-row>
      </v-container>
      <my-unit></my-unit>
    </v-container>
  </v-container>
</template>
<script>
/*eslint-disable*/
import people from "./people.vue";
export default {
  data() {
    return {
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡')!=-1,
    };
  },
  components: {
    "my-unit": people,
  },
};
</script>
<style scoped>
#wrap {
  height: 100%;
}
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: 0 auto;
}
.v-input--selection-controls {
  margin-top: 0px !important;
}
</style>