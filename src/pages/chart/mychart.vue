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
				var charts = echarts.init(document.getElementById(id))
				var that = this;

				this.$http.post('/restGridController/getAllGridData.do?_code=202007010001', {}).then(
					function(res) {
						//console.log(res);
						var sj = res[0].sj;
						console.log(sj);
						var sj1 = res[0].sj1;
						charts.setOption({
							title: {
								text: '案例用时统计'
							},
							tooltip: {
								backgroundColor:'#000080',
								formatter: function(params) {
									//console.log(params);
									return params.name + params.data + "分钟"

								}
							},
							legend: {
								x: "200px",
								y: '15px',
								data: ['单位:分钟']
							},
							xAxis: {
								data: ["铜陵", "全网", "全国"]
							},
							yAxis: {
								max: 200,
								axisLabel: {
									formatter: '{value}分'
								}
							},
							series: [{
								name: '单位:分钟',
								type: 'bar',
								barWidth: 20,
								data: [sj, 30, 200],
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
											if (params.name == '铜陵' && params.data > 30) {
												color = "#C71585";
											} else if (params.name == '铜陵' && params.data == 30) {
												color = "#FF8C00";
											} else if (params.name == '铜陵' && params.data < 30) {
												color = "#32CD32";
											}
											return color;
										}
									}
								}
							}]
						})
						var that=this;
						var index = 0; //播放所在下标
						var mTime = setInterval(function() {
							charts.dispatchAction({
								type: 'showTip',
								seriesIndex: 0,
								dataIndex: index
							});
							index++;
							if (index > 2) {
								index = 0;
							}
						}, 3000);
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
		margin: 0.625rem;
		padding: 0;
		list-style: none;
	}

	.mychart {
		width: 100%;
		height: 100%;
	}
</style>
