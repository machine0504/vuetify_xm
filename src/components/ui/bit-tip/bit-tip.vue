<template>
    <div class="bit-tip-com">
		<span>{{tip}}</span>
	</div>
</template>
<script>
export default {
    name:"bit-tip",
	props:{
		tip:{
			type: String,
			default: ''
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
    .bit-tip-com{
		padding: 0 6px;
		padding-top: 2px;
		margin-bottom: 6px;
		line-height: 18px;
		&>span{
			font-size: 14px;
			letter-spacing: .5px;
			word-break: break-all;
			color:#F0AD4E;
			line-height: 18px;
			text-indent: 10px;
			display: inline-block;
		}
	}
</style>
