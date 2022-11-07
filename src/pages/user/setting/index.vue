<template>
  <div>
    <template v-if="versionType.indexOf('汉中')==-1">
      <my-qx :key="key" @getRefresh="refresh"></my-qx>
    </template>
    <template v-else>
      <hz-qx :key="key" @getRefresh="refresh"></hz-qx>
    </template>
    <v-btn color="red" @click="refresh" class="fab_btn_refresh" fab small dark
      >刷新</v-btn
    >
  </div>
</template>
<script>
import Qx from './components/qx'
import HZQX from './components/hz_qx'
export default {
  data(){
    return{
      key:'qx',
      versionType: window.baseConfig.versionType,
    }
  },
  components:{
    'my-qx':Qx,
    'hz-qx':HZQX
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