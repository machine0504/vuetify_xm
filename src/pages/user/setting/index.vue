<template>
  <div>
    <my-qx :key="key" @getRefresh="refresh"></my-qx>
    <v-btn color="red" @click="refresh" class="fab_btn_refresh" fab small dark
      >刷新</v-btn
    >
  </div>
</template>
<script>
import Qx from './components/qx'
export default {
  data(){
    return{
      key:'qx'
    }
  },
  components:{
    'my-qx':Qx
  },
  methods:{
    refresh(){
      this.key=this.$bit.uuid()
    }
  }
}
</script>
<style scoped>
.fab_btn_refresh {
  position: fixed;
  top: 160px;
  right: 50px;
}
</style>