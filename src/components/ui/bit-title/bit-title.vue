<template>
    <div class="bit-title-com">
    	<div class="l">
			<span class="stripe"></span>
			<span class="title-text"><span>{{title}}</span><span v-if="tip!=''" class="tip-text">{{tip}}</span></span>
		</div>
		<div class="r">
			<slot name="btn"></slot>
		</div>
    </div>
</template>
<script>
export default {
    props:{
		title:{
			type:String,
			default:''
		},
		tip:{
			type:String,
			default:''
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
    .bit-title-com{
		display: flex;
		justify-content: space-between;
		flex-wrap: nowrap;
		align-items: center;
		line-height: 44px;
		background-image: linear-gradient(to right, #fff, #f5f6fa,#fff);
		.l{
			display: flex;
			justify-content: flex-start;
			align-items: center;
			flex: 1;
			.title-text{
				font-size: 18px;
				letter-spacing: 1px;
				line-height: 44px;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
				.tip-text{
					font-size: 14px;
					color: rgba(0,0,0,.6);
				}
			}
			.stripe{
				display: inline-block;
				width: 6px;
				min-width: 6px;
				height: 22px;
				background-color: #F0AD4E;
				margin-right: 8px;
			}
		}
		.r{
			flex: auto;
			display: flex;
			flex-wrap: wrap;
			justify-content: flex-end;
			align-items: center;
			padding-right: 7px;
		}
	}
</style>
