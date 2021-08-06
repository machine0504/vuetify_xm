<template>
	<div v-if="tip" class="bit-tip-com" :style="{ textAlign: center ? 'center' : 'left' }">
		<span :style="{ whiteSpace: nowrap ? 'nowrap' : 'initial', textIndent: center ? '0' : '10px' }" :class="{'red-bold':redBold}">{{ tip }}</span>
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
		},
		redBold:{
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
.bit-tip-com {
	padding: 0 6px;
	padding-top: 2px;
	line-height: 18px;
	& > span {
		font-size: 14px;
		letter-spacing: 0.5px;
		word-break: break-all;
		color: #f0ad4e;
		line-height: 18px;
		text-indent: 10px;
		display: inline-block;
		&.red-bold{
			font-size: 16px;
			color: #ff5252;
			font-weight: 600;
		}
	}
}
</style>
