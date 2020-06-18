<template>
	<v-row class="lpb" no-gutters>
		<!-- 楼层区 -->
		<v-col class="d-flex-column " cols="3" md="1">
			<v-card class="d-flex elevation-10" v-for="n in totalCeng" :key="n" outlined width="100%" height="116">
				<v-card-title class="d-flex justify-center align-center text-h2">第{{n}}层</v-card-title>
			</v-card>
		</v-col>
		<!-- 房间区 -->
		<v-col class="d-flex-column light-blue lighten-4" cols="9" md="11" style="overflow-x: scroll !important">
			<!-- 最高层房间开始 -->
			<v-row v-for="ceng in totalCeng" :key="ceng" class="ma-0 ">
				<v-col cols="12" class="d-flex pa-0">
					<v-card @click="clickFang(ceng,fang)" v-for="fang in ceng" :key="fang" class=" ma-2 d-flex justify-center align-center"
					 min-width="100" height="100">
						房间{{fang}}
					</v-card>
				</v-col>
			</v-row>
		</v-col>
	</v-row>

</template>

<script>
	export default {
		data: () => ({
			totalCeng: 15, //总层数
		}),
		components: {
			// SheetFooter: {
			// 	functional: true,

			// 	render(h, {
			// 		children
			// 	}) {
			// 		return h('v-sheet', {
			// 			staticClass: 'mt-auto align-center justify-center d-flex',
			// 			props: {
			// 				color: 'rgba(0, 0, 0, .36)',
			// 				dark: true,
			// 				height: 150,
			// 			},
			// 		}, children)
			// 	},
			// },
		},
		methods: {
			clickFang(ceng, fang) {
				console.log(ceng + "-" + fang)

			}
		}
	}
</script>

<style>
</style>
