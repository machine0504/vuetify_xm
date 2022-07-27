<template>
	<div class='cx-content'>
		<div class='cx-content-header'>
			<div class='cx-content-header-content'>
				<div class='cx-content-header-title'>
					数据统计
					<div class='cx-content-header-search'>
						<span>今日</span>
						<div class='sanjiao'></div>
					</div>
				</div>
				<div class='cx-content-header-img'>
					<div class='cx-content-header-img-key xyje'>
						<div class='title-first'>协议金额</div>
						<div class='title-second'>{{moneydata.xyje}}</div>
					</div>
					<div class='cx-content-header-img-key skje'>
						<div class='title-first'>收款金额</div>
						<div class='title-second'>{{moneydata.skje}}</div>
					</div>
					<div class='cx-content-header-img-key ckje'>
						<div class='title-first'>出款金额</div>
						<div class='title-second'>{{moneydata.ckje}}</div>
					</div>
					<div class='cx-content-header-img-key zhye'>
						<div class='title-first'>账户余额</div>
						<div class='title-second'>{{moneydata.ye}}</div>
					</div>
					<div class='cx-content-header-img-key lxze'>
						<div class='title-first'>利息总额</div>
						<div class='title-second'>{{moneydata.lxze}}</div>
					</div>
					<div class='cx-content-header-img-key tkje'>
						<div class='title-first'>退款金额</div>
						<div class='title-second'>{{moneydata.tkje}}</div>
					</div>
					<div v-for='i in 5' :key="i+'333'" class='dingwei'></div>
				</div>
		    </div>
			<div class='tubiao'>
				<div class='tubiaohezi'>
					<div class='zhuzhuang'>
						<div class='biaoti'>
							<div class='gaoliang'></div>
							<span class='biaotiwenzi'>监管存取款数</span>
						</div>
						<div class='tubiaohezi' id='zhutu'></div>
					</div>
					<div style='margin-top:20px' class='zhuzhuang'>
						<div class='biaoti'>
							<div class='gaolianger'></div>
							<span class='biaotiwenzi'>存取金额</span>
						</div>
						<div class='tubiaohezi' id='zhexian'></div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
    import echarts from 'echarts'
	export default {
        name:'list_zjjg_cx',
		components: {
		    
		},
		data(){
            return {
			    moneydata:{},
            }
		},
		async created() {
		
           this.moneydata = await this.$http.post('/adiAllPost/clfzjjg-get-jyzjhz',{a:'a'})
		   let cx =  await this.$http.post('/clfzjjg/getClfzjjgJymxTB',{kssj:"2000-01-01",jssj:this.$bit.bitDateFormat(),})
		   var zhutu = echarts.init(document.getElementById('zhutu'))
		   zhutu.setOption({
		        xAxis: {
					data: cx.mx.map(item => item.sj)
				},
				legend: {
					data: ['收款', '出款'],
					type: 'scroll',
					orient: 'vertical',
					right: 40,
					
					bottom: 55,
				},
				series: [
					{   name:'收款',
						type: 'bar',
						data: cx.mx.map(item => item.sk),
						barGap: '25%',
						color: '#F86F6F',
						barWidth: '5%'
					},
					{   
						name:'出款',
						type: 'bar',
						data: cx.mx.map(item => item.yk),
						barGap: '25%',
						color: '#1594F0',
						barWidth: '5%'
					}
				],
	            yAxis: {},
  
		   })
		   var zhexian = echarts.init(document.getElementById('zhexian'))
		   zhexian.setOption({
			    yAxis: {},
		        xAxis: {
					data: cx.mx.map(item => item.sj)
				},
				legend: {
					data: ['月存款合计', '月支取合计'],
					type: 'scroll',
					orient: 'vertical',
					right: 40,
					bottom: 55,
				},
				series: [
					{   name:'月存款合计',
						type: 'line',
						data: cx.mx.map(item => item.sk),
						color: '#1594F0',
				        markPoint: {
							data: cx.mx.map((item,index) =>{ return{ name: item.sj}} )
						},


					},
					{   
						name:'月支取合计',
						type: 'line',
						data: cx.mx.map(item => item.yk),
						color: '#4FD7C4',
					}
				],
		   })
	       	let that = this
			window.onresize = function(){
				zhutu.resize()
				zhexian.resize()
			}	
		},
		methods: {
           InfoInit(){

           },
        }
}
</script>

<style lang="scss" scoped>
.cx-content{
    height: 100%;
    box-sizing: border-box;
    overflow: scroll;
	background:#f0f0f0 ;

}
.cx-content-header{
	min-height: 240px;
	width: 100%;
    margin-top: 20px;
	padding-left: 20px;
	padding-right: 20px;
	
}
.cx-content-header-title{
	height: 50px;
	width: 100%;
	font-size: 19px;
	line-height: 50px;
	color: #21333f;
	font-weight:550;
	letter-spacing:1px;
	padding-left: 20px;
	position: relative;
}
.cx-content-header-content{
	min-height: 240px;
	width: 100%;
	justify-content:space-around;
	background:#ffffff;
	border-radius: 10px;

}
.cx-content-header-search{
    position: absolute;
	width: 70px;
	height: 21px;
	background: #2780f8;
	left: 110px;
	top:15px;
	border-radius: 10px;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 10px;
	color: #ffffff;
	cursor: pointer;

}
.sanjiao{
    border-left: 3.5px solid transparent;  
	border-right: 3.5px solid transparent;  
	border-top: 6px solid #ffffff;  
	width: 0px;
	height: 0px;
	margin-left: 6px;
}
.cx-content-money{
	width: 220px;
	height: 120px;
	border-radius: 5px;

	
}
.cx-content-header-img{
	min-height: 190px;
	width: 100%;
	display: flex;
	align-items: center;
	justify-content:  space-evenly;
	flex-wrap:wrap;
}
.cx-content-header-img-key{
	width: 268px;
	height: 158px;
	.title-first{
		font-size:22px ;
		color: #ffffff;
		margin-top: 30px;
		margin-left: 41px;
		letter-spacing:5px;
		font-weight:600;
	}
	.title-second{
		font-size:9px ;
		color: #ffffff;
		margin-top: 28px;
		margin-left: 41px;
		letter-spacing:4px;
		
	}
}
.xyje{
    background: url('../../assets/cq/list/xyje.png');
	background-size:100% 100%;
}
.skje{
    background: url('../../assets/cq/list/skje.png');
	background-size:100% 100%;
}
.ckje{
    background: url('../../assets/cq/list/ckje.png');
	background-size:100% 100%;
}
.zhye{
    background: url('../../assets/cq/list/zhye.png');
	background-size:100% 100%;
}
.lxze{
    background: url('../../assets/cq/list/lxze.png');
	background-size:100% 100%;
}
.tkje{
    background: url('../../assets/cq/list/tkje.png');
	background-size:100% 100%;
}
.dingwei{
	width: 268px;
	height: 0px;
	
}
@media screen and (min-width: 1800px){
	.dingwei{
	    display: none ;
    }
}
.tubiao{
	min-height: 743px;
	width: 100%;
	border-radius: 10px;
	margin-top: 20px;
	
}
.tubiaodezi{
	width: 100%;
	height: 743px;
	float: left;
}
.zhuzhuang{
	width: 100%;
	height: 280px;
	background: #FFFFFF;
    border-radius: 10px 10px 10px 10px;
}
.biaoti{
	height: 56px;
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: left;
	padding-left: 20px;
}
.gaoliang{
	width: 12px;
	height: 36px;
	background: linear-gradient(180deg, #1594F0 0%, #2741E4 100%);
	opacity: 1;
	border-radius:5px;
	
}
.gaolianger{
	width: 12px;
	height: 36px;
	background: linear-gradient(90deg, #84FAB0 0%, #8FD3F4 100%);
	opacity: 1;
	border-radius:5px;
}
.biaotiwenzi{
	margin-left: 14px;
	font-size: 20px;
	font-family: Microsoft YaHei-Bold, Microsoft YaHei;
	font-weight: bold;
	color: #21333F;	
}
.tubiaohezi{
	width: 100%;
	height: 220px;
}
</style>
