<template>
    <div class="page-development pa-4">
			<bit-empty tip="此功能正在开发中...">
				<template v-slot:btn>
					<v-btn class="ml-1 l0" color="primary" @click="$bit.router.back()">返回</v-btn>
				</template>
			</bit-empty>
		</div>
</template>
<script>
export default {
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
