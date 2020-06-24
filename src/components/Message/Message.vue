<template>
	<!--   消息提示     -->
	<v-snackbar class="bit-snackbar" absolute v-model="status" :color="color" dismissible top :timeout="time">{{ msg }}</v-snackbar>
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

</style>
