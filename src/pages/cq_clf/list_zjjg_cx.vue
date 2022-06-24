<template>
	<div class='cx-content'>
        <div class='cx-content-header'>
			<div class='cx-content-money one'>
				<div class='cx-content-title'>协议金额</div>
				<div class='cx-content-number'>{{ this.moneydata.xyje}}</div>
			</div>
			<div class='cx-content-money two'>
				<div class='cx-content-title'>收款金额</div>
				<div class='cx-content-number'>{{ this.moneydata.skje}}</div>
			</div>
			<div class='cx-content-money three'>
				<div class='cx-content-title'>出款金额</div>
				<div class='cx-content-number'>{{ this.moneydata.ckje}}</div>
			</div>
			<div class='cx-content-money four'>
				<div class='cx-content-title'>账户余额</div>
				<div class='cx-content-number'>{{ this.moneydata.ye}}</div>
			</div>
			<div class='cx-content-money five'>
				<div class='cx-content-title'>利息总额</div>
				<div class='cx-content-number'>{{ this.moneydata.lxze}}</div>
			</div>
		    <div class='cx-content-money six'>
				<div class='cx-content-title'>退款金额</div>
				<div class='cx-content-number'>{{ this.moneydata.tkje}}</div>
			</div>
		</div>
	</div>
</template>

<script>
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
    overflow: hidden;
}
.cx-content-header{
	height: 140px;
	width: 100%;
    display: flex;
	align-items: center;
	justify-content:space-around,
	
}
.cx-content-money{
	width: 220px;
	height: 120px;
	border-radius: 5px;
	
}
.one{
        background: #b02203;
	}
	.two{
        background: #d49f2a;
	}
	.three{
        background: #9f80ba;
	}
	.four{
        background: #58b978;
	}
	.five{
        background: #0b90db;
	}
    .six{
        background: #ce9e2c;
	}
.cx-content-title{
	height: 80px;
	line-height: 80px;
	text-align: center;
	color: #fff;
	font-size: 22px;
	letter-spacing:3px;
}
.cx-content-number{
	height: 40px;
	text-align: center;
	color: #fff;
	font-size: 14px;
	
}
</style>
