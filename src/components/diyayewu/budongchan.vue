<template>
    <div>
		<div class="modules-div"  >
            <v-card  v-for="(zh, index) in data.yd_f.zhlist" :key="'index_zh'+index" outlined>
                <template  v-for="(f,indext) in zh.hlist">
                <v-card-text   :key="'h'+indext" class="pa-1 pb-3 pt-1">
                    <v-row  class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="登记单元代码"  
                                v-model="f.hdjdydm"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="坐落"  
                                v-model="f.zl"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="建筑结构"  
                                v-model="f.jzjg"
                            ></bit-input>
                        </v-col>
                         <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="规划用途"  
                                v-model="f.ghyt"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="其它"  
                                v-model="f.fwlx"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="户型结构"  
                                v-model="f.hxjg"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="建筑面积"  
                                v-model="f.jzmj"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="套内建筑面积"  
                                v-model="f.tnjzmj"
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
    name:'budongchan',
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