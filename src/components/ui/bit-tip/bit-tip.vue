<template>
    <div class="bit-tip-com" :style="{textAlign:center?'center':'left'}">
		<span :style="{whiteSpace:nowrap?'nowrap':'initial',textIndent:center?'0':'10px'}">{{tip}}</span>
	</div>
</template>
<script>
export default {
	props:{
		tip:{
			type: String,
			default: ''
		},
		center:{
			type:Boolean,
			default:false
		},
		nowrap:{
			type:Boolean,
			default:false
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
