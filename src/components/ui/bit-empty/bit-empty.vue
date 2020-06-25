<template>
    <v-container style="display: flex;flex-direction: column; justify-content: center;align-items: center">
		<v-img 
		src="@/assets/empty.png" 
		aspect-ratio="1"
		min-width="140px"
		max-width="250px"
		width="40%"
		></v-img>
		<div style="display: flex;justify-content: center;align-items: center;">
			<span style="margin:0 10px;color: #bbb;letter-spacing: 1px;">{{tip}}</span>
			<template>
				<slot name="btn"></slot>
			</template>
		</div>
	</v-container>
</template>
<script>
export default {
    props:{
		tip:{
			type:String,
			default:'暂无数据'
		}
	},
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
