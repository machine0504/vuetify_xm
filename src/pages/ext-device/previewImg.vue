<template>
    <div style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
			<img src="http://yth.bit-service.com:30760/ii-ui/downloadContractImg?htlx=HTMB-MMHT-CLFW-ZX&ywbh=2020110800009" alt="">
			<v-btn color="#fa9d32"
			    style="float:right;color:#fff;"
			    @click="previewImg">测试预览图片
			</v-btn>
		</div>
</template>
<script>
export default {
	name:'previewImg',
    components:{},
	data(){
	    return{
	
	    }
	},
	mounted() {
		
	},
	methods:{
		//预览合同图片
		previewImg(index) {
		  let newarray = ['http://yth.bit-service.com:30760/ii-ui/downloadContractImg?htlx=HTMB-MMHT-CLFW-ZX&ywbh=2020110800009'];
		  this.$imagePreview({
		    images: newarray,
		    index: 0,
		  });
		},
	}
	
}
</script>
<style lang="scss" scoped>
    
</style>
