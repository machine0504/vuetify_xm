<template>
    <v-container style="display: flex;flex-direction: column; justify-content: center;align-items: center;padding-top: 10%;">
		<v-img 
		src="@/assets/empty.png" 
		aspect-ratio="1"
		max-width="50%"
		min-width="45%"
		></v-img>
		<div style="display: flex;justify-content: center;align-items: center;">
			<span style="margin-right: 10px;color: #bbb;">{{tip}}</span>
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
