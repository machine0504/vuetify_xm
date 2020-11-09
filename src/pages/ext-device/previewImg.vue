<template>
    <div style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
			<img v-if="imgUrl" :src="imgUrl" />
		</div>
</template>
<script>
export default {
	name:'previewImg',
    components:{},
	data(){
	    return{
				htlx:'',
				ywbh:'',
				imgUrl:''
	    }
	},
	mounted() {
		if(this.$route.query&&this.$route.query.tlxx_previewImg){
			let tlxx_previewImg = this.$route.query.tlxx_previewImg;
			this.htlx = tlxx_previewImg.split('_')[0];
			this.ywbh = tlxx_previewImg.split('_')[1];
			console.log(this.htlx,this.ywbh)
			this.imgUrl = window.baseConfig.baseUrl+'/downloadContractImg?htlx='+this.htlx+'&ywbh='+this.ywbh;
		}else{
			alert(JSON.stringify(this.$route.query))
			this.$confirm('参数错误,缺少ywbh或htlx!');
		}
	},
	methods:{
		//预览合同图片
		previewImg(index) {
		  let newarray = [''];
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
