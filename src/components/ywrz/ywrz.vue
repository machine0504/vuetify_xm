<template>

	<v-dialog v-model="dialog" max-width="50%">
		<v-timeline>
			<v-timeline-item v-for="(rz,index) in ywrz" :key="index">{{rz.hdmc + rz.wcsj}}</v-timeline-item>
		</v-timeline>
	</v-dialog>
</template>
<script>
	export default {
		name: "Ywrz",
		data() {
			return {
				msg: "",
				e6: 1,
				dialog: true,
				ywbh: 1233,
				ywrz: []
			};
		},
		created() {
			this.$api.getProcess({
				ywbh: 2020071400030
			}).then(res => {
				console.log("公共业务日志组件，获取数据", res);
				this.ywrz = res.ywrz;
			}).catch(err => {
				this.$message.error(err);
			});
		},
		methods: {

		}
	};
</script>
<style scoped>
</style>
