<template>
  <v-container id="wrap" fluid>
    <my-loading v-if="loadShow"></my-loading>
    <v-container v-else>
      <v-container id="head">
        <v-row justify="end" align="center" v-if="isShowBar">
          <!-- <v-icon dark large @click="returnPage">mdi-chevron-left</v-icon> -->
    <v-switch v-model="switch1" :label="label" dark color="#64B5F6" style="margin-right:10px" @change="swtichTab"></v-switch>
        </v-row>
      </v-container>
      <my-unit v-if="swtich"></my-unit>
      <my-people v-else></my-people>
    </v-container>
  </v-container>
</template>
<script>
import Unit from "./components/unit";
import People from "./components/people";
export default {
  data() {
    return {
      isShowBar: true,
      swtich: true,
      loadShow: true,
      switch1: true,
      label:'个人注册'
    };
  },
  components: {
    "my-unit": Unit,
    "my-people": People
  },
  created() {
    let timer = setTimeout(() => {
      this.loadShow = false;
      clearTimeout(timer);
    }, 2000);
    // this.isShowBar = this.$system();
  },
  methods: {
    returnPage() {
      this.$router.go(-1);
    },
    swtichTab(e){
      if(e){
        this.swtich=true
        this.label='个人注册'
      }else{
        this.swtich=false
        this.label='单位注册'
      }
    }
  }
};
</script>
<style scoped>
#wrap {
  /* background: linear-gradient(to top, #9575cd 10%, #64b5f6 100%); */
   background: linear-gradient(to top, #64B5F6 10%, #B2EBF2 100%);
  height: 100%;
}
#head {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 99;
}
</style>