<template>
	<!--   消息提示     -->
	<v-snackbar v-model="status" :color="color" dismissible top :timeout="time" class="snackbar">{{ msg }}</v-snackbar>
</template>

<script>
export default {
	name: 'Message',
	props: {
		value: Boolean,
		msg: String,
		time: Number,
		color: String
	},
	computed: {
		status: {
			get() {
				return this.value;
			},
			set(val) {
				this.$emit('input', val);
			}
		}
	}
};
</script>
<style scoped>
.snackbar{
	width: 80%;
	margin: 0 auto;
}
</style>
