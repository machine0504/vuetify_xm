<template>
  <div id="app">
    <olmap  searchkey="411727007001GB00005"  searthType='1'/>
  </div>
</template>

<script>
import olmap from  '../../components/map/olmap.vue'

export default {
  name: 'app',
  components: {
    olmap
  }
}
</script>

<style>
*{padding:0; margin:0;}
html,body{
  height: 100%;
}
#app {
  height: 100%;
}
</style>