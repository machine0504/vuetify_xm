<template>
    <div class='pay-success'>
        <div class='pay-success-top'>
            <div class='pay-success-top-radiu'></div>
        </div>
        <div @click='newsse' class='pay-success-title'>
            <span>支付完成</span>
        </div>
        <div class='pay-success-content'>
            <div class='pay-success-content-box'>
                <div class='pay-success-content-icon'>
                    <img src='../../assets/paysuccess_pc.svg' />
                </div>
                <div class='pay-success-content-text'>
                    <span>恭喜你支付成功!</span>
                </div>
                <div class='pay-success-card'>
                    <div class='pay-success-content-jd'>
                        <div class='pay-success-content-jdbx'></div>
                    </div>
                    <div class='pay-success-content-card'>
                        <div class='pay-success-card-box'>
                            <div class='pay-success-card-title'>订单详情</div>
                            <div class='pay-success-card-text  text-first'>订单号:<span style="margin-left:10px">141592653211</span></div>
                            <div class='pay-success-card-text'><span>收款人:</span><span style="margin-left:10px"></span></div>
                            <div class='pay-success-card-text'><span>收款账号:</span><span style="margin-left:10px">8582641236555</span></div>
                            <div class='pay-success-card-text'><span>本次支付金额:</span ><span style="margin-left:10px"></span></div>
                            <div class='pay-success-card-text'><span>支付方式:</span><span style="margin-left:10px"></span></div>
                            <div class='pay-success-card-text'><span>支付时间:</span><span style="margin-left:10px"></span></div>
                        </div>
                    </div>
                </div>
                <div class='pay-success-button-box'>
                    <button>完成</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        name:'paysuccess',
        methods:{
            newsse(){
                let that = this
                let urltext = window.baseConfig.baseUrl
                let url  =  urltext.split('/ii-ui')[0] + `/message-push/message/sse/connect/${2022090200100}`
                
                this.sse = new EventSource(url)
                this.sse.onopen = function (event) { // 与服务器连接成功回调
                    console.log(event)
                }
                this.sse.onerror = function (error) { // 监听错误
                    console.log(error)
                }
                this.sse.onmessage  = function (e) { // 监听消息
                console.log(e)
                    if(e.type=='yczfts'){
                       alert('1111')
                    }
                }
            },
        }
    }
</script>

<style lang="scss" scoped>
    .pay-success{
        height: 1080px;
        width: 100%;
        position: relative;
    }
    .pay-success-top{
        height: 15%;
        width: 100%;
        background: linear-gradient(90deg, #59EBE1 0%, #2D61D3 100%);
        opacity: 1;
        filter: blur(undefinedpx);
        position: relative;
    }
    .pay-success-top-radiu{
        position: absolute;
        left: 0px;
        width: 100%;
        height: 100%;
        top: 50%;
        background: linear-gradient(90deg, #59EBE1 0%, #2D61D3 100%);
        box-shadow: 0px 0px 0px 0px rgba(0,0,0,0.15);
        opacity: 1;
        filter: blur(undefinedpx);
        border-radius: 50%;
    }
    .pay-success-title{
        position: absolute;
        top:0px;
        width: 100%;
        left: 0px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        span{
            font-size: 36px;
            font-weight: 400;
            color: #FFFFFF;
            letter-spacing: 44;
        }
    }
    .pay-success-content{
        position: absolute;
        top: 110px;
        width: 100%;
        padding-left: 4.5%;
        padding-right: 4.5%;
        box-sizing: border-box;
        width: 90;
        height: calc(100% - 110px);
    }
    .pay-success-content-box{
        width: 100%;
        height: 100%;
        background: #FFFFFF;
        border-radius: 14px 14px 0px 0px;
    }
    .pay-success-content-icon{
        height: 130px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        img{
            width: 130px;
            height: 130px;
        }
    }
    .pay-success-content-text{
        height: 60px;
        width: 100%;
        display: flex;
        justify-content: center;
        span{
            font-size: 28px;
            font-family: Microsoft YaHei-Regular, Microsoft YaHei;
            font-weight: 400;
            color: #2E64D3;
            line-height: 22px;
            letter-spacing: 40;
        }
    }
    .pay-success-card{
        width: 100%;
        position: relative;
        padding-top: 43px;
    }
    .pay-success-content-jd{
        position: absolute;
        top: 0px;
        left: 0px;
        height: 86px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 25px;
        width: 100%;
         z-index: 0;
        .pay-success-content-jdbx{
            height: 36px;
            width: 60%;
            background: #65E9C8;
            border-radius: 23px 23px 23px 23px;
        }
    }
    .pay-success-content-card{
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        z-index: 100;
    }
    .pay-success-card-box{
        width: 55%;
        height: 381px;
        box-shadow: 0px 6px 13px 1px rgba(211,211,211,0.5);
        border-radius: 6px 6px 6px 6px;
        z-index: 10;
        background: #FFFFFF;
    }
    .pay-success-card-title{
        width: 100%;
        height: 60px;
        box-sizing: border-box;
        padding-left: 80px;
        border-bottom: 1px dashed  #65E9C8;
        line-height: 60px;
        color: #666666;
        font-size: 20px;
        font-weight: 400;
    }
    .pay-success-card-text{
        width: 100%;
        height: 50px;
        box-sizing: border-box;
        padding-left: 80px;
        color: #666666;
        font-size: 18px;
        font-weight: 400;
    }
    .text-first{
        margin-top: 21px;
    }
    .pay-success-button-box{
        height: 100px;
        width: 100%;
        box-sizing: border-box;
     
        display: flex;
        justify-content: center;
        align-items: center;
        button{
            width: 220px;
            height: 55px;
            background: linear-gradient(90deg, #59EBE1 0%, #2D61D3 100%);
            box-shadow: 0px 8px 20px 1px rgba(0,0,0,0.05);
            border-radius: 12px 12px 12px 12px;
            color:#FFFFFF;
            font-size: 22px;
            font-weight: 400;
        }
    }
</style>
