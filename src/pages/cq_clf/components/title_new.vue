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
    name:'title_new',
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
	font-size: 14px;
	.stripe {
		display: inline-block;
		width: 6px;
		min-width: 6px;
		height: 13px;
		background-color: #FFB25A;
		margin-right: 8px;
	}
}
.title-text{
	font-size: 17px;
}
</style>
