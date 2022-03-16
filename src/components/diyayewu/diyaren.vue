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
                        <v-col class="pa-0 px-2 ma-2" cols="12" sm="12" md="6" lg="4">
                            <v-autocomplete
                                v-model="yinhangchange"
                                :items="yinhangarr"
                                dense
                                chips
                                no-data-text='搜索不到相关数据'
                                label="请选择贷款银行"
                                :disabled='!canedit'
                            ></v-autocomplete>
                        </v-col>
                        
                    </v-row>
                   
                </v-card-text>
            </v-card>
        </div>
        <div class="modules-div"  v-if='yinhangdata.yhslyj||yinhangdata.yhspyj'>
            <bit-title title="贷款银行受理信息" >
            </bit-title>
            <v-card outlined>
                <v-card-text  class="pa-1 pb-3 pt-1">
                    <v-row  class="pa-0 ma-0">
                        <v-col v-if='yinhangdata.yhslyj' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="银行受理意见"  
                                v-model="yinhangdata.yhslyj"
                            ></bit-input>
                        </v-col>
                        <v-col v-if='yinhangdata.yhslyj' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="银行审批意见"  
                                v-model="yinhangdata.yhspyj"
                            ></bit-input>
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
        if(this.data.jd_gr.length>0){
            this.data.jd_gr.forEach(item=>{
                if(item.qllb=='抵押权'){
                    this.yinhangchange =  item.grqch
                }
            })
        }
    },
    watch:{
        yinhangchange:function(){
            console.log(this.yinhangchange)
            this.$emit('changeyinhang',this.yinhangchange)
        },
       
    },
    props:{
        data:{
            type:Object,
            default(){
                return {}
            },
        },
        yinhangarr:{
            type:Array,
            default(){
                return []
            },
        },
        yinhangdata:{
            type:Object,
            default(){
                return []
            },
        },
        canedit:{
            type:Object,
            default(){
                return false
            },
        },
        
    },
    data(){
         return{
            yinhang:[],
            yinhangchange:''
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
::v-deep .theme--light.v-chip{
    background: none;
}
</style>