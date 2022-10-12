<template>
    <div class='hz-content'>
        <div class='hz-secondarya'>
            <v-card class='hz-card'>
                <div class='hz-card-title'>
                    <div class='hz-card-title-sign'></div>
                    <span>监管信息</span>
                </div>
                <div class='card-info'>
                    <div class='card-img'>
                        <div class='card-text'>
                            <div class='card-text-title'>监管金额汇总</div>
                            <div class='card-text-data'>
                                <div class='card-text-data-item'>1.累计总监管金额 ￥ 8989898989</div>
                                <div class='card-text-data-item'>2.累计重点监管金额 ￥ 8989898989</div>
                                <div class='card-text-data-item'>3.累计非重点监管金额 ￥ 8989898989</div>
                                <div class='card-text-data-item'>4.本年度累计监管金额 ￥ 8989898989</div>
                            </div>
                        </div>

                        <img src='../../assets/hz/zjjghz.svg'>
                    </div>
                    <div class='card-img'>
                        <img src='../../assets/hz/zjbfhz.svg'>
                        <div class='card-text'>
                            <div class='card-text-title'>资金拨付汇总</div>
                            <div class='card-text-data'>
                                <div class='card-text-data-item'>1.累计资金拨付业务 898笔</div>
                                <div class='card-text-data-item'>2.累计资金拨付金额 ￥ 8989898989</div>
                                <div class='card-text-data-item'>3.累计拨付重点监管资金额 ￥ 8989898989</div>
                                <div class='card-text-data-item'>4.累计拨付非重点监管资金额 ￥ 8989898989</div>
                            </div>
                        </div>
                    </div>
                    <div class='card-img'>
                        <img src='../../assets/hz/yszjsk.svg'>
                        <div class='card-text'>
                            <div class='card-text-title'>预售资金收款</div>
                            <div class='card-text-data'>
                                <div class='card-text-data-item'>1.累计资金收款业务 898笔</div>
                                <div class='card-text-data-item'>2.累计资金收款金额 ￥ 8989898989</div>
                                <div class='card-text-data-item'>3.累计退款业务 88笔</div>
                                <div class='card-text-data-item'>4.累计退款金额 ￥ 8989898989</div>
                            </div>
                        </div>
                    </div>
                    <div class='card-img'>
                        <img src='../../assets/hz/qthz.svg'>
                        <div class='card-text'>
                            <div class='card-text-title'>其他汇总</div>
                            <div class='card-text-data'>
                                <div class='card-text-data-item'>1.合同签约30天未入账业务 898笔</div>
                                <div class='card-text-data-item'>2.合同签约30天未入账金额 ￥ 8989898989</div>
                                <div class='card-text-data-item'>3.贷款超期60天未发放业务 898笔</div>
                                <div class='card-text-data-item'>4.贷款超期60天未发放金额 ￥ 8989898989</div>
                            </div>
                        </div>
                    </div>
                    <div class='card-img'>
                        <img src='../../assets/hz/jgxxhz.svg'>
                        <div class='card-text'>
                            <div class='card-text-title'>监管信息汇总</div>
                            <div class='card-text-data'>
                                <div class='card-text-data-item'>1.监管协议 898笔</div>
                                <div class='card-text-data-item'>2.监管项目 89009个</div>
                                <div class='card-text-data-item'>3.监管银行 8家</div>
                                <div class='card-text-data-item'>4.解除监管协议 90笔</div>
                            </div>
                        </div>
                    </div>
                    <div class='card-img'>
                        <img src='../../assets/hz/bmrzhz.svg'>
                        <div class='card-text'>
                            <div class='card-text-title'>不明入账汇总</div>
                            <div class='card-text-data'>
                                <div class='card-text-data-item'>1.不明入账 898笔</div>
                                <div class='card-text-data-item'>2.不明入账金额￥ 8989898989</div>
                              
                            </div>
                        </div>
                    </div>
                </div>
               
            </v-card>

            <v-card style="margin-top:20px" class='hz-card'>
                <div class='hz-card-title'>
                    <div class='hz-card-title-sign'></div>
                    <span>监管存取款数</span>
                </div>
                <div class='tubiao'  id='zhutu'></div>
            </v-card>
        </div>
        
    </div>
</template>

<script>
import echarts from 'echarts'
export default {
    name:'hzindex',
    mounted(){
        this.init()
    },
    methods:{
        init(){
            var zhutu = echarts.init(document.getElementById('zhutu'))
            let cx = {
                mx:[{sj:'五月',jgje:151010,bfje:120505},{sj:'六月',jgje:201010,bfje:150505},{sj:'七月',jgje:101010,bfje:50505}]
            }
		    zhutu.setOption({
		        xAxis: {
					data: cx.mx.map(item => item.sj)
				},
				legend: {
					data: ['监管金额','拨付金额'],
					type: 'scroll',
					orient: 'vertical',
					right: 40,
					bottom: 55,
				},
				series: [
					{   name:'收款',
						type: 'bar',
						data: cx.mx.map(item => item.jgje),
						barGap: '25%',
						color: '#F86F6F',
						barWidth: '5%'
					},
					{   
						name:'出款',
						type: 'bar',
						data: cx.mx.map(item => item.bfje),
						barGap: '25%',
						color: '#1594F0',
						barWidth: '5%'
					}
				],
	            yAxis: {},
  
		   })
            window.addEventListener('resize', () => {
                zhutu.resize()
            })
        },
    },
}
</script>

<style lang="scss" scoped>
.hz-content{
    background: #328CD1;
    width: 100%;
    height: 100%;
    padding-right: 10px;
    
    box-sizing: border-box;
}
.hz-secondarya{
    
    width: 100%;
    height: 100%;
    background: #F0F0F0 ;
    border-radius: 10px 10px 0 0;
    box-sizing: border-box;
    padding: 20px;
}
.hz-card{
    width:100%;
    padding-top: 10px;
}
.hz-card-title{
    height: 40px;
    display: flex;
    width: 100%;
    box-sizing: border-box;
    padding-left: 40px;
    align-items: center;
    span{
        font-size: 20px;
        font-family: Microsoft YaHei-Bold, Microsoft YaHei;
        font-weight: bold;
        color: #21333F;
        margin-left: 10px;
    }
}
.hz-card-title-sign{
   width: 12px;
    height: 36px;
    background: linear-gradient(180deg, #1594F0 0%, #2741E4 100%);
    opacity: 1;
    border-radius: 5px;
}
.card-img{
    width:450px ;
     height: 186px;
     position: relative;
     .card-text{
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0px;
        top:0px;
        z-index:30;
     }
    img{
        width:450px;
        height: 186px;
    }
}
.card-info{
    display: flex;
    width: 100%;
    justify-content:  space-evenly;
	flex-wrap:wrap;
}
.card-text-title{
    height: 51px;
    line-height: 51px;
    width: 100%;
    font-size: 16px;
    font-family: Microsoft YaHei-Bold, Microsoft YaHei;
    font-weight: bold;
    color: #FFFFFF;
    letter-spacing: 3px;
    padding-left: 56px;
    box-sizing: border-box;

}
.card-text-data{
    width: 100%;
    box-sizing: border-box;
    padding-left: 141px;
    padding-top: 7px;
    
}
.card-text-data-item{
    height: 26px;
    font-size: 14px; 
    line-height: 26px;
    font-family: Microsoft YaHei-Regular, Microsoft YaHei;
    font-weight: 400;
    color: #F6F7F9;
}
.tubiao{
    height:220px ; 
    width: 100%;
}
</style>