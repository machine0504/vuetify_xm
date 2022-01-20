<template>
    <div>
       
		<div class="modules-div"  >
            <bit-title title="抵押权人">
            </bit-title>
            <v-card outlined>
                <template v-for="(gr, index) in data.yd_gr">
                <v-card-text v-if="gr.qllb=='抵押权'"  :key="'jd_gr'+index" class="pa-1 pb-3 pt-1">
                    <v-row  class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="姓名"  
                                v-model="gr.grqch"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="证件名称"  
                                v-model="gr.zjlb"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="证件号码"  
                                v-model="gr.zjhm"
                            ></bit-input>
                        </v-col>
                         <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="电话号码"  
                                v-model="gr.lxdh"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="微信号"  
                                v-model="gr.wxno"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="联系地址"  
                                v-model="gr.dz"
                            ></bit-input>
                        </v-col>
                    </v-row>
                </v-card-text>
                </template>
            </v-card>
        </div>
         <div class="modules-div"  >
            <bit-title title="贷款银行">
            </bit-title>
            <v-card outlined>
                <v-card-text  class="pa-1 pb-3 pt-1">
                    <v-row  class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-autocomplete
                                label="收款企业开户行"
                                placeholder='请输入收款企业开户行'
                                auto-grow
                                :items="yinhang"
                                itemText="dwqch"
                                itemValue="dwqch"
                                ></bit-autocomplete>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
        </div>
    </div>
</template>

<script>
export default {
    name:'diyaren',
    async mounted(){
         this.yinhang = await this.$http.post('/v2/business/query/queryDwListInfoByDwlb', { dwlb: '银行' });
    },
    props:{
        data:{
            type:Object,
            default(){
                return {}
            },
        },
    },
    data(){
         return{
             yinhang:[],
        }
    }
       
        

    
}
</script>

<style lang="scss" scoped>
.modules-content {
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
	.tip-span{
		padding: 0 8px;
		font-size: 16px;
		display: inline-block;
		text-indent: 5px;
		color: #F0AD4E;
		line-height: 20px;
	}
</style>