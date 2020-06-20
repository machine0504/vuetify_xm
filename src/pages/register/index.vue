<template>
  <v-container id="wrap" fluid>
    <v-container>
      <v-container id="head">
        <v-row class="applogo1" justify="center">
          <v-img src="@/assets/applogo1.gif"></v-img>
        </v-row>
      </v-container>
      <my-unit></my-unit>
    </v-container>
  </v-container>
</template>
<script>
/*eslint-disable*/
import Unit from "./components/unit";
export default {
  data() {
    return {

    };
  },
  components: {
    "my-unit": Unit,
  },
  methods: {
    returnPage() {
      this.$router.go(-1);
    }
  }
};
</script>
<style scoped>
#wrap {
  background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%);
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