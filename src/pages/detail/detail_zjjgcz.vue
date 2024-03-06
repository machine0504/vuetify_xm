<template>
    <div>
        <div class="page-zjjg" :class="{'page-zjjg-two':(ywdy.hddy.hdwzh!='首活动')}" ref="pageZjjg" v-if="!ifShow">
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
					<span>单位/个人</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_danwei" key="tab_danwei">
                    <!-- <div class="bit-title">
                        <bit-title title="监管银行"></bit-title>
                    </div>
                    
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0" >
                            <bit-input disabled auto-grow  label="监管银行名称" v-model="jianguan.dwqch"></bit-input>
                        </v-row>
                    </v-card-text>
                    </v-card> -->

                    <div class="bit-title">
                        <bit-title title="卖方"></bit-title>
                    </div>
                    <v-card   outlined>
                        <v-card-text v-for='(dw,indext) in  maimaidata.yd_gr'  :key="dw.dwqch+indext"  class="pa-2 pb-3 pt-1">
                            <v-row  v-if="dw.qllb == '所有权'"     class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="姓名" v-model="dw.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件名称" v-model="dw.zjlb"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件号码" v-model="dw.zjhm"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="电话号码" v-model="dw.lxdh"></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                                </v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="联系地址" v-model="dw.dz"></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    

                     <div class="bit-title">
                        <bit-title title="买方"></bit-title>
                    </div>
                  
                    <v-card  outlined>
                        <v-card-text v-for='(dw,indext) in maimaidata.jd_gr' :key="dw.dwqch+indext" class="pa-2 pb-3 pt-1">
                            <v-row  v-if="dw.qllb == '所有权'"     class="pa-0 ma-0">
                                <v-col v-if="jdyddlr&&grInfo.dwinfo.dwlb=='住建/房管'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                   <v-btn title="签名" class="tool-btn" depressed color="primary" @click="signature(gr)">签名</v-btn>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="姓名" v-model="dw.grqch"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件名称" v-model="dw.zjlb"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="证件号码" v-model="dw.zjhm"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="电话号码" v-model="dw.lxdh"></bit-input>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="微信号" v-model="gr.wxno"></bit-input>
                                </v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="联系地址" v-model="dw.dz"></bit-input>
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
        
        <btn ref="btn"  :btnType="btnType"></btn>

   

       
     
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
export default {
    name:'detail_zjjgcz',
    components: { btn},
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
            data:null,
            btnType:{},
            zjlbData:[]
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
            this.$api.queryDetailData({ywbh:this.ywbh}).then(async res=>{
                this.data = res
                if(callback){
                    callback()
                }
            })
            
        },
        btnTypeFn(){
            this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                    {
                        str: `提交冲正`,
                        color: '#FF9652',
                        fn: async () => {
                          await this.$loading.show();
                          await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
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
            this.ifShow = false
            this.$loading.hide()
        },
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
            })
        },
    }
}
</script>