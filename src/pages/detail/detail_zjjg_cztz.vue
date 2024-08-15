<template>
    <!-- 按业务进行调账 -->
    <div>
        <div v-if="ywxh!='820770'&&!ifShow" class="page-zjjg" :class="{'page-zjjg-two':(ywdy.hddy.hdwzh!='首活动')}" ref="pageZjjg" >
            <v-tabs
                v-model="tab"
                class="bit-tabs"
                :class="{ vertical: $bit.deviceType == 'PC' }"
                dark
                center-active
                :centered="false"
                :vertical="$bit.deviceType == 'PC' ? true : false"
                :grow="$bit.deviceType == 'PC' ? false : true"
                :prev-icon="undefined"
                :next-icon="undefined"
		    >
                <v-tab href="#tab_yewu"  key="tab_yewu" title="业务">
					<span>业务</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_yewu" key="tab_yewu">
                    <div class="modules-content" style="margin-top: 20px;">
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                </v-tab-item>

                <v-tab href="#tab_budongchan"  key="tab_budongchan" title="不动产">
					<span>不动产</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_budongchan" key="tab_budongchan">
                    <div class="bit-title">
                        <bit-title title="不动产-基本信息"></bit-title>
                    </div>
                    <v-form ref="form_xiangmu" lazy-validation >
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row v-for='f in data.yd_f.zhlist[0].hlist' :key='f.hdjdydm' class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled
                                auto-grow 
                                label="登记单元代码" 
                                v-model="f.hdjdydm"
                                :rules="formRules.length(28)"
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
                                label="房屋类型" 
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
                                    suffix="㎡"
                                v-model="f.jzmj"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input 
                                disabled 
                                auto-grow 
                                label="套内建筑面积"
                                suffix="㎡"
                                v-model="f.tnjzmj"
                            ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input
                                disabled
                                auto-grow 
                                label="所在层"
                                v-model="f.qsc"
                            ></bit-input>
                        </v-col>
                        </v-row>
                    </v-card-text>
                    </v-card>
                   
                    </v-form>
                </v-tab-item>

                <v-tab href="#tab_danwei"  key="tab_danwei" title="单位/个人">
					<span>冲正信息</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_danwei" key="tab_danwei">
                    <v-card   outlined>
                        <v-card-text  class="pa-2 pb-3 pt-1">
                            <v-row   class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="监管子账号" v-model="zjjgdata.jgzzh"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="银行流水号" v-model="zjjgdata.yhlsh"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="入账时间" v-model="zjjgdata.rzsj"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="入账金额" suffix="元" v-model="zjjgdata.rzje"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="冲正金额" suffix="元" v-model="zjjgdata.czje"></bit-input>
                                </v-col>
                           
                            </v-row>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

           

             
       

                <v-tab href="#tab_fujian"  key="tab_fujian" title="附件">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                    
                    <div v-if="zjlbData.length>0" class="modules-content" >
                        <!-- <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div> -->
                        <up-load  :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
                    </div>
                </v-tab-item>

           
            </v-tabs>

        </div>
        <div v-if="ywxh=='820770'&&!ifShow"> 
            <v-tabs
                v-model="tab"
                class="bit-tabs"
                :class="{ vertical: $bit.deviceType == 'PC' }"
                dark
                center-active
                :centered="false"
                :vertical="$bit.deviceType == 'PC' ? true : false"
                :grow="$bit.deviceType == 'PC' ? false : true"
                :prev-icon="undefined"
                :next-icon="undefined"
		    >
           

                <v-tab href="#tab_danwei"  key="tab_danwei" title="单位/个人">
					<span>调账信息</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_danwei" key="tab_danwei">
                    <v-card   outlined>
                        <v-card-text  class="pa-2 pb-3 pt-1">
                            <v-row   class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="交易流水号" v-model="data.yhlsh"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="交易时间" v-model="data.rzsj"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="待分账金额" suffix="元" v-model="data.rzje"></bit-input>
                                </v-col>
                            </v-row>
                            <div class="modules-content" >
                                <div class="bit-title">
                                    <bit-title :title="'录入调账信息'">
                                        <template slot="btn">
                                            <template >
                                                <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                                            </template>
                                        </template>
                                    </bit-title>
                                </div>
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0" v-for="(item,index) in data.tzxx" :key ="index+'tz'">
                                            <div class="tool-btn-div" >
                                                <v-btn title="移除" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                                            </div>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow  label="合同编号" suffix="元" v-model="item.rzje"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow  label="调入金额" suffix="元" v-model="item.rzje"></bit-input>
                                            </v-col>
										</v-row>
									
									</v-card-text>
								</v-card>
							</div>
                        </v-card-text>
                    </v-card>
                    
                    
                </v-tab-item>
           

           
            </v-tabs>
        </div>
        <btn ref="btn"  :btnType="btnType"></btn>

   

    </div>
</template>

<script>
//北海冲正也在这里
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
export default {
    name:'detail_zjjg_cztz',
    components: { btn,upLoad},
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        this.$loading.show()
        await this.getYwdy()
        this.getfujian()
        this.$loading.show()
        this.getdata(()=>{
            this.btnTypeFn()
        })
    },
    data(){
        return {
            ifShow:true,
            ywdy:{},
            tab:null,
            showTabItem:false,
            versionType:window.baseConfig.versionType,
            data:null,
            btnType:{},
            zjlbData:[],
            nameExit,
            formRules,
            zjjgdata:{}
        }
    },
    methods:{
        getYwdy() {
            return new Promise((resolve,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                    this.ywdy = res;
                    if (this.ywdy.ywxl&&this.ywdy.ywxl.length == 0) {
                        this.ywdy.ywxl.push(this.ywdy.ywdy);
                    }
                    if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                        this.canEdit = true;
                        this.showTabItem = true
                        if(this.ywdy.hddy.llywmc.indexOf('注销')>=0||this.ywdy.hddy.sjywmc.indexOf('退款')>=0){
                            this.canEdit = false;
                        }

                        
                    } else {
                        this.canEdit = false;
                    }
                    resolve()
                });
            })
        },
        getdata(callback){
            if(this.ywxh == '820770'){
                //调账详情接口
                if(callback){
                    callback()
                }
                return false
            }
            this.$api.queryDetailData({ywbh:this.ywbh}).then(async res=>{
                this.data = res
                this.$http.post('/spfzjjg/getCzxx',{ jylsh:this.data.hd.jylsh}).then(res=>{
                    this.zjjgdata = res
                })
                if(callback){
                    callback()
                }
            })
            
        },
        btnTypeFn(){
            if (this.ywdy.hddy.hdwzh === '首活动' && this.data.hd.hdwzh === '首活动') {
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                    {
                        str: `提交冲正`,
                        color: '#FF9652',
                        fn: async () => {
                          await this.fileCheck()
                          await this.$loading.show();
                          this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async res4 => {
                            await this.$loading.hide();
                            await this.$confirm(`提交成功!`, [{
                              text: '知道了', onPress: async () => {
                                await this.$bit.router.replace('/list_history');
                              }
                            }])
                          })
                        }
                    }
                    ]
                }
            }
           
            this.ifShow = false
            this.$loading.hide()
        },
        fileCheck(){
            return new Promise(res=>{
                let fileCheck = {
                    isPass:true,
                    fileName:[]
                }
                this.zjlbData.forEach(item=>{
                    if(item.sfbc&&item.sfbc==1&&item.uploadList.length<=0){
                        fileCheck.isPass = false
                        fileCheck.fileName.push(item.wjmc)
                    }
                })
                if(fileCheck.isPass){
                    res()
                }else{
                    this.$confirm( `附件未上传完成，请先上传${fileCheck.fileName.toString()}`, [ {
                        text: '知道了'
                    } ] );
                }
            })
        },
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
            })
        },
    }
}
</script>