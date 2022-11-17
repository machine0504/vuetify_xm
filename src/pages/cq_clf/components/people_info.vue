<template>
    <div>
        <div v-if="ywdy.hddy.sjywmc.indexOf('注销')>=0" class="bit-title">
            <bit-title :title="'注销原因'"></bit-title>
        </div>
        <v-card v-if="ywdy.hddy.sjywmc.indexOf('注销')>=0" outlined>
            <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                    <bit-input 
                        :disabled="!caneditinfo"
                        auto-grow 
                        :label="'注销原因'"  
                        v-model="datainfo.hd.zxyy"
                    ></bit-input>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
        <bit-title :title="'卖方信息'">
        </bit-title>
        <template v-for="(gr, index) in datainfo.yd_gr">
            <template v-if="gr.qllb == '所有权'">
                <div class="modules-content padding-margin" :key="index+'gr'">
                    <v-card outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <!-- 权利人 -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  :label="'姓名'"  v-model="gr.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled  auto-grow  label="证件名称" v-model="gr.zjlb" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input
                                ></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                                </v-col>
                                <v-col v-if="versionType.indexOf('连云港')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input required disabled auto-grow label="家庭住房套次" v-model="gr.jtzfts"></bit-input>
                                </v-col>
                            </v-row>
                            <template  v-for='(dlr,index) in datainfo.zjr'>
                                <v-row v-if=' dlr.bdlrzjhm&&dlr.bdlrzjhm==gr.zjhm' :key="'dlr'+index"  class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="法定代理人姓名" v-model='dlr.grqch'></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="法定代理人身份证号码" v-model='dlr.bdlrzjhm'></bit-input>
                                    </v-col>
                                </v-row>
                            </template>
                        </v-card-text>
                        <familyMembers v-if="versionType.indexOf('重庆')<0" :data="gr" :ywdy="ywdy" :ywbh="ywbh" :canEdit="ywdy.hddy.hdwzh=='首活动'"></familyMembers>
                    </v-card>
                    
                </div>
            </template>
        </template>
        <bit-title :title="'买方信息'">
        </bit-title>
        <template v-for="(gr, index) in datainfo.jd_gr">
            <template v-if="gr.qllb == '所有权'&&(gr.grlb == '受让方'||gr.grlb == '出让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方')">
                <div class="modules-content padding-margin" :key="'index_jd_gr' + index">
                    <v-card outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <!-- 权利人 -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  :label="'姓名'"  v-model="gr.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled  auto-grow  label="证件名称" v-model="gr.zjlb" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input
                                ></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="电话号码" v-model="gr.lxdh"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                     <bit-select 
                                                        disabled
                                                        auto-grow 
                                                        label="共有情况" 
                                                        v-model="gr.ql_gyqk"
                                                        :items="gyqk"
                                                        itemValue="dicvalue" 
                                                        itemText="dickey"
                                                        noDefault
                                                        >
                                                     </bit-select>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="gr.ql_gyqk == '按份共有'">
                                                    <bit-input
                                                        disabled
                                                        auto-grow 
                                                        label="共有份额"
                                                        v-model="gr.ql_gyfe"
                                                        suffix="%"
                                                        :rules="formRules.gyfeRules">
                                                     </bit-input>
                                                </v-col>
                                <v-col v-if="versionType.indexOf('连云港')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input required disabled auto-grow label="家庭住房套次" v-model="gr.jtzfts"></bit-input>
                                </v-col>
                            </v-row>
                            <template  v-for='(dlr,index) in datainfo.zjr'>
                                <v-row v-if='dlr.bdlrzjhm&&dlr.bdlrzjhm==gr.zjhm' :key="index+'2222'"  class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="法定代理人姓名" v-model='dlr.grqch'></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="法定代理人身份证号码" v-model='dlr.bdlrzjhm'></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow  :label="'法定代理人电话号码'"  v-model="dlr.lxdh"></bit-input>
                                    </v-col>
                                </v-row>
                            </template>
                        </v-card-text>
                      <familyMembers v-if="versionType.indexOf('重庆')<0" :data="gr" :ywdy="ywdy" :ywbh="ywbh" :canEdit="ywdy.hddy.hdwzh=='首活动'"></familyMembers>
                    </v-card>
                  
                  
                </div>
            </template>
        </template>
        
        <template v-for="(zjr,index) in datainfo.zjr">
            <div :key='zjr.zjhm' v-if="zjr.grlb!='法定代理人'" class="bit-title">
                <bit-title title="经办人信息"></bit-title>
            </div>
            <v-card :key="index+'dlrkey'" v-if="zjr.grlb!='法定代理人'" outlined >
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <v-row class="pa-0 ma-0"  >
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="企业名称" v-model='zjr.dwqch'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                            <bit-input disabled auto-grow label="企业信用代码" v-model='zjr.dwxx.zjhm'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input disabled auto-grow label="经办人姓名" v-model='zjr.grqch'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input   disabled auto-grow label="经办人身份证号码" v-model='zjr.zjhm'></bit-input>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
        </template>
       

        <div v-if="versionType.indexOf('重庆')<0" class="bit-title">
            <bit-title :title="'成交价格'"></bit-title>
        </div>
        <v-card v-if="versionType.indexOf('重庆')<0" outlined>
            <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                    <bit-input 
                        disabled
                        auto-grow 
                        :label="'成交价格'"  
                        v-model="datainfo.yd_ql.syq[0].cjjg"
                        suffix="元"
                    ></bit-input>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </div>
</template>

<script>
import familyMembers from '@/components/modules/familyMembers.vue';
export default {
    name:'people_info',
    components:{
        familyMembers
    },
    props:{
        datainfo: {
			type: Object,
			default: () => {
				return {};
			}
		},
        ywbh:{
            type: String,
			default: () => {
				return '';
			}
        },
        ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		},
        caneditinfo:{
			type: Boolean,
			default: true
		},
    },
    data() {
		return {
			versionType:window.baseConfig.versionType,
            gyqk:[],
            tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
		};
	},
    mounted(){
         this.gyqk = this.tempSelectList.gyqk
        
    }
}
</script>

<style>
.padding-margin{
    margin-bottom: 10px;
}
</style>