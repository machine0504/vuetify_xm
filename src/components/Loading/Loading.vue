<template>
	<div @touchmove.prevent class="bit-mask">
		<v-overlay :value="active" class="bit-loading" style="z-index: 9999;" fixed><v-progress-circular indeterminate size="50"></v-progress-circular></v-overlay>
	</div>
</template>

<script>
export default {
	name: 'Loading',
	props: {
		active: Boolean
	}
};
</script>

<style scoped>
	.bit-mask{
		position: relative;
	}
</style>
