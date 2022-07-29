<template>
    <div class='hz-content'>
        <div class='hz-secondarya'>
            <v-card class='hz-card'>
                <v-tabs
                    v-model="tab"
                    class='hz-tab'
                >
                <v-tab href="#tab_yw" key="tab_yw">
                    <span>业务</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_yw" key="tab_yw">
                    <div class='info-title'>
                        <div class='info-title-icon'></div>
                        <span>业务信息</span>
                    </div>
                     <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="业务名称"  disabled></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="业务编号" disabled></bit-input></v-col>
                        </v-row>
                </v-tab-item>
                <v-tab href="#tab_user" key="tab_user">
                    <span>单位/个人</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <div class='info-title'>
                        <div class='info-title-icon'></div>
                        <span>开发企业</span>
                    </div>
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="开发企业名称"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人全称" disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人电话"  disabled></bit-input></v-col>
                    </v-row>
                    <div class='info-title'>
                        <div class='info-title-icon'></div>
                        <span>监管银行</span>
                    </div>
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监管银行名称"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人全称" disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="代理人电话"  disabled></bit-input></v-col>
                    </v-row>
                    <div class='info-title'>
                        <div class='info-title-icon'></div>
                        <span>监理企业</span>
                    </div>
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="监理企业名称"  disabled></bit-input></v-col>
                    </v-row>
                    
                </v-tab-item>
                
                <v-tab href="#tab_xm" key="tab_xm">
                    <span>项目</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_xm" key="tab_xm">
                    <div class='info-title'>
                        <div class='info-title-icon'></div>
                        <span>项目信息</span>
                    </div>
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="省"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="市"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="区县"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目名称"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目坐落"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目监管协议编号"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="项目监管资金账号"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="付款幢"  disabled></bit-input></v-col>
                    </v-row>
                    <div class='info-title'>
                        <div class='info-title-icon'></div>
                        <span>幢号：#1</span>
                    </div>
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="幢号"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="幢坐落"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="资金类别"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="付款节点"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="节点比例"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="付款用途"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="网签合同总金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="网签合同到账总金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="协议确定幢监管金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="已申请拨付总金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="已申请拨付金额-重点"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="已申请拨付金额-非重点"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="预售资金余额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="预售资金余额-重点"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="预售资金余额-非重点"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="本次可支付的重点监管资金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="本次支付的重点监管资金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="本次剩余重点监管资金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="本次可支付的非重点监管资金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="本次支付的非重点监管资金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="本次剩余非重点监管资金额"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="收款企业全称"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="收款企业开户行"  disabled></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="收款企业账号"  disabled></bit-input></v-col>
                    </v-row>
                </v-tab-item>
                <v-tab  href="#tab_fj" key="tab_fj">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fj" key="tab_fj">
                    4
                </v-tab-item>
                </v-tabs>
            </v-card>
        </div>
        
    </div>
</template>

<script>
export default {
    name:'hztable',
    mounted(){
        
    },
    data(){
        return {
            tab:''
        }
    },
    methods:{
      
    },
}
</script>

<style lang="scss" scoped>
.hz-content{
    background: #252e4f;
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
    padding: 50px;
    box-sizing: border-box;
}
.hz-tab{
    min-height: 700px;
    ::v-deep.v-tabs-slider{
        display: none;
    }
    ::v-deep.v-item-group{
        height: 40px;
    }
    ::v-deep.v-tab{
        min-width: 120px;
        height: 40px;
        background: #ebf1ff;
        border-radius: 8px 8px 0px 0px;
        position: relative;
        
    }
    ::v-deep.v-tab::after{
        content:"";
        display: inline-block;
        width: 1px;
        height: 20px;
        background: #DDDDDD;
        position: absolute;
        right: 0px;
        top:10px;
        z-index: 10;
    }
    ::v-deep.v-tab:last-child::after{
        display: none;
    }
    ::v-deep.v-tab--active{
        background: #3C79FA;
        color: #FFFFFF ;
    }
    ::v-deep.v-tab--active::after{
        content:"";
        display: inline-block;
        width: 1px;
        height: 20px;
        background: #3C79FA;
        position: absolute;
        right: 0px;
        top:10px;
        z-index: 20;
    }
    ::v-deep.v-window{
        height: 660px;
        border: 1px solid #3C79FA;
        border-radius: 0px 8px 8px 8px;
        padding: 20px 40px;
        overflow-y: scroll;
        box-sizing: border-box;
    }
    ::v-deep.v-window__container{
        height: 560px;
    }
}
.info-title{
    height: 46px;
    width: 100%;
    display: flex;
    align-items: center;
    .info-title-icon{
      width: 7px;
      height: 20px;
      background: #3C79FA;
      border-radius: 7px 7px 7px 7px;
    }
    span{
        margin-left: 7px;
        font-size: 16px;
        font-family: Microsoft YaHei-Bold, Microsoft YaHei;
        font-weight: bold;
        color: #333333;
    }
}
</style>