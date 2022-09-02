<template>
    <div class='pay-success'>
        <div class='pay-success-top'>
            <div class='pay-success-top-radiu'></div>
        </div>
        <div class='pay-success-title'>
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
                <div></div>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        name:'paysuccess'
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
        height: 110px;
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
        padding-left: 80px;
        padding-right: 80px;
        box-sizing: border-box;
        width: 100%;
        height: calc(100% - 110px);
    }
    .pay-success-content-box{
        width: 100%;
        height: 100%;
        background: #FFFFFF;
        border-radius: 14px 14px 0px 0px;
    }
    .pay-success-content-icon{
        height: 160px;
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
        height: 80px;
        width: 100%;
        display: flex;
        align-items: center;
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
</style>
