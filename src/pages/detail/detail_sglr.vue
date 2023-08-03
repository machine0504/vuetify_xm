<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <v-form ref="submitform" lazy-validation>
            <div class="bit-title">
                <bit-title title="买卖信息"></bit-title>
            </div>
            <v-card outlined>
			<v-card-text class="pa-1 pb-3 pt-1">
          
            <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        required
                        label="买卖方式"
                        :noDefault='true'
                        :items="fangshi" v-model='saveObj.hd.ywxlxh'  item-text="text" item-value="value"
                    ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                        required
                        uppercase
                        auto-grow
                        label="房屋售价"
                        suffix="元"
                        :rules="formRules.moneyRules"
                        v-model='saveObj.jd_ql.syq[0].cjjg'
                        :noDefault='true'
                    ></bit-input>
                </v-col>
            </v-row>
            </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入卖方信息'">
                    <template slot="btn">
                        <!-- 代理人模式 所有权-->
                        <template >
                            <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                        </template>
                    </template>
                </bit-title>
                <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <div  v-for='(gr,index) in saveObj.jd_gr' :key="index+'jiafang'">
                        <div class="tool-btn-div" v-if=" saveObj.jd_gr.length>1">
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                        </div>
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch' required :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select   noDefault auto-grow required  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zjhm' required :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty" @input='changezjhm(gr,index)' auto-grow label="证件号码" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' required :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input></v-col>
                        </v-row>
                   
                        
                    </div>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入房屋信息'">
                  
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <v-row class="pa-0 ma-0"  >
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.hbdcdyhRules" v-model="saveObj.jd_f.zhlist[0].hlist[0].hdjdydm"  auto-grow label="不动产单元号" ></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].djywzmzshm' auto-grow label="产权证号"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.jd_f.zhlist[0].hlist[0].zl" auto-grow label="房屋坐落" ></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.jd_f.zhlist[0].hlist[0].jzmj" auto-grow label="建筑面积"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.jd_f.zhlist[0].hlist[0].tnjzmj" auto-grow label="套内面积"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="建筑结构"  :rules="formRules.NOEmpty" required  :noDefault='true' v-model='saveObj.jd_f.zhlist[0].hlist[0].jzjg' :items="$selectList.jzjg" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="房屋户型"  :rules="formRules.NOEmpty" required  :noDefault='true' v-model='saveObj.jd_f.zhlist[0].hlist[0].hx' :items="$selectList.hxjg" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.jd_f.zhlist[0].xmmc" auto-grow label="小区名称"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="规划用途"  :rules="formRules.NOEmpty" required  :noDefault='true' v-model='saveObj.jd_f.zhlist[0].hlist[0].ghyt' :items="$selectList.fwlx" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
            </v-form>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
export default {
    name:'detail_sglr',
    components:{
        btn
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{},
            fangshi:[{text:'按事件委托',value:'80012'},
                     {text:'按时间委托',value:'80011'}],
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            showstr:'重庆市房屋买卖合同签订之日止',
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            datetestobj:{
                alloweddate :date=>{
                    let nowvalDa = new Date()
                    let valDa = new Date(date)
                    let riqicha = nowvalDa - valDa
                    if(riqicha<86400000){
                        return true
                    }
                    if(valDa>=nowvalDa){
                        return true}
                    else{
                        return false
                    }
                    
                }
            },
            data:{},

            sfdy:'',
            sfcf:'',
            sfjz:'',
            sfcs:window.baseConfig.lb,
            qx:[]
        }
    },
}
</script>