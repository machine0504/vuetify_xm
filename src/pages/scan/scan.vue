<template>
    <div class="page-development pa-4">
			<bit-empty tip="请扫描收到的二维码"></bit-empty>
			<div style="display: flex;justify-content: center;align-items: center;">
				<v-btn class="px-5" large color="primary" v-if="$bit.deviceType == 'Mobile'" style="margin: 0 1px;" @click="fnScan">扫描二维码</v-btn>
				<v-btn class="px-5" large color="primary" v-if="$bit.deviceType == 'PC'" style="margin: 0 1px;position: relative;z-index: 1;">
					<input type="file" class="fileBtn" @change="handleFiles($event)" style="position: absolute; opacity:0;width:100%;height:110%;z-index:2;cursor: pointer;"
						capture="camera"
						accept=".png, .jpg, .jpeg"
					/>
					<span>扫描二维码</span>
				</v-btn>
			</div>
		</div>
</template>
<script>
export default {
	inject:['fnScan','handleFiles'],
  components:{},
	data(){
	    return{
	
	    }
	},
	mounted() {
		
	},
	methods:{
		
	}
	
}
</script>
<style lang="scss" scoped>
    
</style>
