<template>
	<!--为echarts准备一个具备大小的容器dom-->
	<div id="main" class="mychart"></div>
</template>
<script>
	import echarts from 'echarts'
	export default {
		name: '',
		data() {
			return {
				charts: ''
			}
		},
		methods: {
			drawPie(id) {
				//console.log(id);
				this.charts = echarts.init(document.getElementById(id))
				var that = this;

				this.$http.post('/restGridController/getAllGridData.do?_code=202007010001', {}).then(
					function(res) {
						var sj = res[0].sj;
						that.charts.setOption({
							title: {
								text: '卖房效率统计'
							},
							tooltip: {},
							legend: {
								data: ['时间']
							},
							xAxis: {
								data: ["铜陵", "全网", "全国"]
							},
							yAxis: {
								max: 200,
								axisLabel: {
									formatter: '{value}'
								}
							},
							series: [{
								name: '时间',
								type: 'bar',
								barWidth: 20,
								data: [60, 30, 200],
								itemStyle: {
									normal: {
										color: function(params) {
											var color;
											//console.log(params);
											if (params.name == '全网') {
												return "#1E90FF";
											} else
											if (params.name == '全国') {
												return "#FF8C00";
												
											} else
											if (params.data > 30) {
												color = "#C71585";
											} else if (params.data == 30) {
												color = "#FF8C00";
											} else {
												color = "#32CD32";
											}
											return color;
										}
									}
								}
							}]
						})
					}
				)

			}
		},
		//调用
		mounted() {
			this.$nextTick(function() {
				this.drawPie('main')
			})
		}
	}
</script>
<style scoped>
	* {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.mychart {
		width: 100%;
		height: 100%;
	}
</style>
