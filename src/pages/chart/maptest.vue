<template>
  <div id="app">
    <olmap  :searchkey="searchkey"  :searthType='searthType'/>
  </div>
</template>

<script>
import olmap from  '../../components/map/olmap.vue'

export default {
  name: 'app',
  components: {
    olmap
  },
	data() {
		return{
			searchkey:'',
			searthType:'1'
		}
	},
	created() {
		if(this.$route.query.searchkey){
			this.searchkey = this.$route.query.searchkey;
		}
		if(this.$route.query.searthType){
				this.searthType = this.$route.query.searthType;
			}		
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