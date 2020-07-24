<template>
	<v-dialog v-model="show" max-width="80%">
		<v-card>
			<v-timeline>
				<v-timeline-item :color="rz.tjfx =='提交'?'blue':'red'" right small v-for="(rz,index) in ywrz" :key="index">
					<span slot="opposite" class="text-center" style="text-align: center;">{{'开始时间：'+rz.cjsj}}<br>{{'完成时间：'+rz.wcsj}}</span>
					<div class="font-weight-black">
						{{rz.hdmc}}
					</div>
					<span class="">
						{{rz.cjrmc+"："+rz.yjnr}}
					</span>
				</v-timeline-item>
				<v-timeline-item right small v-if="ywrz.length==0">
					目前无日志
				</v-timeline-item>
			</v-timeline>
		</v-card>
	</v-dialog>
</template>
<script>
	export default {
		name: "Ywrz",
		data() {
			return {
				show: false,
				ywrz: []
			};
		},
		created() {},
		methods: {}
	};
</script>
<style scoped>
</style>
