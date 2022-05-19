<template>
	<div class="bit-title-com" :class="{ b: type == 'b' }">
		<div class="l">
			<span class="stripe"></span>
			<span class="title-text">
				<span>{{ title }}</span>
				<span v-if="tip != ''" class="tip-text">{{ tip }}</span>
				<slot></slot>
			</span>
		</div>
		<div class="r"><slot name="btn"></slot></div>
	</div>
</template>
<script>
export default {
	props: {
		title: {
			type: String,
			default: ''
		},
		tip: {
			type: String,
			default: ''
		},
		type: {
			type: String,
			default: 'a'
		}
	},
	data() {
		return {};
	},
	mounted() {},
	methods: {}
};
</script>
<style lang="scss" scoped>
.bit-title-com {
	display: flex;
	justify-content: space-between;
	flex-wrap: nowrap;
	align-items: center;
	line-height: 44px;
	//background-image: linear-gradient(to right, #fff, #4c9ed9, #fff);
	&.bit-title-xm{
		line-height: 30px;
		height: 30px;
		.l .stripe{
			height: 20px;
		}
	}
	.line{
		border-bottom: solid 1px #ECEEEF;
		width: 100%;
	}
	&.b{
		//background:#d3e7f5
	}
	.l {
		display: flex;
		justify-content: flex-start;
		align-items: center;
		flex: 1;
		.title-text {
			font-size: 17px;
			letter-spacing: 1px;
			line-height: 44px;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
			color: #000;
			.tip-text {
				font-size: 14px;
				color: rgba(0, 0, 0, 0.6);
				letter-spacing: 0;
			}
		}
		.stripe {
			display: inline-block;
			width: 6px;
			min-width: 6px;
			height: 13px;
			background-color: #FFB25A;
			margin-right: 8px;
		}
	}
	.r {
		flex: auto;
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		align-items: center;
		padding-right: 5px;
	}
}
</style>
