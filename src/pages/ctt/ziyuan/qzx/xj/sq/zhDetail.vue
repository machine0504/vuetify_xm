<template>
	<v-container>
		<v-card class="">
			<v-form ref="form" v-model="valid">
				<v-container>
					<!-- 楼栋信息 -->
					<bit-res-zh1 :zh1="zhxx"></bit-res-zh1>
				</v-container>
			</v-form>
		</v-card>
	</v-container>
</template>
<script>
	import DatePicker from '@/components/date/DatePicker.vue'
	export default {
		data() {
			return {
				valid:false
			}
		},
		computed: {
			zhxx() {
				console.log("计算zhxx", this.$store.state.CTTYw.base.obj)
				return this.$store.state.CTTYw.base.obj
			}
		},
		created() {},
		methods: {}
	};
</script>
<style scoped>
</style>
