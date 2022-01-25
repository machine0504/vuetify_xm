<template>
    <div>
		<div class="modules-div"  >
            <v-card   outlined>
                <template  >
                <v-card-text    class="pa-1 pb-3 pt-1">
                    <v-row  class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="贷款类别"  
                               
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-date 
                                disabled
                                auto-grow 
                                label="债务履行起始日期"  
                                 v-model="data.jd_ql.dyq[0].qlqsrq"
                            ></bit-date>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="债务履行终止日期"  
                                 v-model="data.jd_ql.dyq[0].qljsrq"
                            ></bit-input>
                        </v-col>
                         <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="抵押物价值"  
                                 v-model="data.jd_ql.dyq[0].pgjg"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="被担保债权数额"  
                                v-model="data.jd_ql.dyq[0].cjjg"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="抵押合同号"  
                                 v-model="data.hd.ywbh"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="借款合同号"  
                                 v-model="data.hd.ywbh"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="担保范围"  
                              
                            ></bit-input>
                        </v-col>
                    </v-row>
                </v-card-text>
                </template>
            </v-card>
        </div>
    </div>
</template>

<script>
export default {
    name:'diyaxinxi',
    props:{
        data:{
            type:Object,
            default(){
                return {}
            },
        },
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