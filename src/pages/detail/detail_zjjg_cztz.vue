<template>
    <!-- 按业务进行 -->
    <div>
        <div v-if="!ifShow&&ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')<0&&ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')<0" class="page-zjjg" :class="{'page-zjjg-two':(ywdy.hddy.hdwzh!='首活动')}" ref="pageZjjg" >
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
                    
                    <div v-if="zjlbData.length>0"  >
                        <!-- <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div> -->
                        <up-load  :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
                    </div>
                </v-tab-item>

           
            </v-tabs>

        </div>
        <div v-if="!ifShow&&(ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0||ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0)"> 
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
                    <v-card   outlined>
                        <v-card-text  class="pa-2 pb-3 pt-1">
                            <v-row   class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="业务编号" v-model="ywbh"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="业务名称" v-model="ywdy.hddy.sjywmc"></bit-input>
                                </v-col>
                            </v-row>
                         
                        </v-card-text>
                    </v-card>
                    
                    
                </v-tab-item>
                <v-tab href="#tab_danwei"  key="tab_danwei" title="单位/个人">
					<span v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0">信息</span>
                    <span v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0">冲正信息</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_danwei" key="tab_danwei">
                    <v-card   outlined>
                        <v-form ref="money" lazy-validation >
                        <v-card-text  class="pa-2 pb-3 pt-1">
                            <v-row   class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="交易流水号" v-model="data.jylsh"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="交易时间" v-model="data.jysj"></bit-input>
                                </v-col>
                                <v-col v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="待分账金额" suffix="元" v-model="data.tzzje"></bit-input>
                                </v-col>
                                <v-col v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="待冲正金额" suffix="元" v-model="data.tzzje"></bit-input>
                                </v-col>
                                <v-col v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="监管账号"  v-model="data.jgzzh"></bit-input>
                                </v-col>
                            </v-row>
                            <v-row v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0">
                                
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select :noDefault='true' auto-grow label="退款方式" required :rules="formRules.NOEmpty" :items="tkfs"  item-text="text" item-value="value" v-model='data.mode' :disabled="!canEdit"></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.mode&&data.mode=='指定账户退款'">
                                        <bit-input auto-grow label="收款方名称" required :rules="formRules.NOEmpty" v-model='data.zhxx.skfyhhm'  :disabled="!canEdit"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2"  @click="showbankdialogFn" cols="12" sm="12" md="6" lg="4" v-if="data.mode&&data.mode=='指定账户退款'">
                                    <bit-input auto-grow label="收款方开户行" required :rules="formRules.NOEmpty" v-model='data.zhxx.skfyhmc'  :disabled="!canEdit"></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.mode&&data.mode=='指定账户退款'">
                                    <bit-input auto-grow label="收款方银行账号" required :rules="formRules.NOEmpty" v-model='data.zhxx.skfyhkh'  :disabled="!canEdit"></bit-input>
                                </v-col>
                            </v-row>
                            <div class="modules-content"  v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0">
                                <div class="bit-title">
                                    <bit-title :title="'录入调账信息'">
                                        <template slot="btn">
                                            <template >
                                                <v-btn title="添加" v-if="ywdy.hddy.hdmc=='申请'" @click="addInfo" class="add-btn px-0 ml-3" depressed text color="primary"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                                            </template>
                                        </template>
                                    </bit-title>
                                </div>
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0" v-for="(item,index) in data.tzxx" :key ="index+'tz'">
                                            <v-col v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow  label="项目名称" v-model="item.xmmc"></bit-input>
                                            </v-col>
                                            <v-col v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow  label="楼栋号" v-model="item.lh"></bit-input>
                                            </v-col>
                                            <v-col v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow  label="单元号" v-model="item.dyh"></bit-input>
                                            </v-col>
                                            <v-col v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input disabled auto-grow  label="房号" v-model="item.fh"></bit-input>
                                            </v-col>
                                            <div v-if = "data.tzxx.length>1&&ywdy.hddy.hdmc=='申请'" class="tool-btn-div" >
                                                <v-btn title="移除" @click="moveList(index)" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                                            </div>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :rules="formRules.NOEmpty" :disabled="!canEdit" auto-grow  label="合同编号" suffix="元" v-model="item.htbh"></bit-input>
                                            </v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                <bit-input :rules="formRules.moneyRules" :disabled="!canEdit" auto-grow  label="调入金额" suffix="元" v-model="item.trje"></bit-input>
                                            </v-col>
										</v-row>
									
									</v-card-text>
								</v-card>
							</div>
                        </v-card-text>
                        </v-form  >
                    </v-card>
                    
                    
                </v-tab-item>
                <v-tab href="#tab_fujian"  key="tab_fujian" title="附件">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                    
                    <div v-if="zjlbData.length>0&&ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')<0" class="modules-content" >
                        <!-- <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div> -->
                        <up-load  :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc == '申请'" :zjlbData="zjlbData"></up-load>
                    </div>
                    <no_ywbh_fileup v-if="zjlbData.length>0&&ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0" :ywbh="ywbh" :uploadAble="ywdy.hddy.hdmc == '申请'" :uoloadList="zjlbData"></no_ywbh_fileup>
                  
                </v-tab-item>

           
            </v-tabs>
        </div>
        <bankselect :title='titleString' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect>
        <btn ref="btn"  :btnType="btnType"></btn>

   

    </div>
</template>

<script>
//北海冲正也在这里
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import no_ywbh_fileup from '@/components/no_ywbh_fileup/no_ywbh_fileup';
import bankselect from '@/pages/cq_clf/components/bankselect.vue'
export default {
    name:'detail_zjjg_cztz',
    components: { btn,upLoad,no_ywbh_fileup,bankselect},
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
            zjjgdata:{},
            tkfs:[{text:'原路退回',value:'原路退回'},{text:'指定账户',value:'指定账户退款'}],
            showbankdialog:false,
            titleString:'收款企业',
        }
    },
    methods:{
        showbankdialogFn(){
			this.showbankdialog = true
		},
        khyhFn(obj){
			this.data.zhxx.skfyhmc = obj.yhmc
			this.data.zhxx.skfyhlhh = obj.lhh

		},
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
                    
                   
                    if(this.ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0){
                        this.canEdit = true;
                    }

                    if(this.ywdy.hddy.hdmc != "申请"){
                        this.canEdit = false;
                    }

                    resolve()
                });
            })
        },
        getdata(callback){
            if(this.ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0){
                //详情接口
                if(callback){
                    this.$http.post('/spfzjjg/rebackBmkTzInfo',{ywbh:this.ywbh}).then(res=>{
                        this.data = res
                        if(this.data.tzxx&&this.data.tzxx.length<1){
                            this.addInfo()
                        }
                        callback()
                    })
                    
                }
                return false
            }
            if(this.ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0){
                if(callback){
                    this.$http.post('/spfzjjg/rebackBmkCzInfo',{ywbh:this.ywbh}).then(res=>{
                        this.data = res
                        if(this.data.tzxx&&this.data.tzxx.length<1){
                            this.addInfo()
                        }
                        if(this.data.zhxx==''||this.data.zhxx==undefined||this.data.zhxx==null){
                            this.data.zhxx = {}
                        }
                        callback()
                    })
                    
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
            try {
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
            } catch (error) {
            }
          
            if(this.ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户调账')>=0&&this.ywdy.hddy.hdmc=='申请'){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                        {
                            str: `保存`,
                            color: '#FF9652',
                            fn:  () => {
                                if(!this.$refs.money.validate()){
                                    this.$message.error('请先填写数据!')
                                    return false
                                }
                
                                if(!this.moneyCheck()){
                                    this.$message.error('调入金额之和需等于待分账金额!')
                                    return false
                                }
                                this.$loading.show();
                               
                                this.$http.post('/spfzjjg/yszjjgBmkTzSq',{...this.data}).then(res=>{
                                    this.getdata(()=>{console.log('111')})
                                    this.$loading.hide();
                                    this.$message.success('保存成功!')
                                })
                            }
                        },
                        {
                            str: `提交`,
                            color: '#FF9652',
                            fn: async () => {

                                if(!this.$refs.money.validate()){
                                    this.$message.error('请先填写数据!')
                                    return false
                                }
                                await this.fileCheck()
                                if(!this.moneyCheck()){
                                    this.$message.error('调入金额之和需等于待分账金额!')
                                    return false
                                }
                                await this.fileCheck()
                                this.$loading.show();
                                await  this.$http.post('/spfzjjg/yszjjgBmkTzSq',{...this.data})
                                this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then( res4 => {
                                    this.$loading.hide();
                                    this.$confirm(`提交成功!`, [{
                                    text: '知道了', onPress: async () => {
                                         this.$bit.router.replace('/list_history');
                                    }
                                    }])
                                })
                            }
                        }
                    ]
                }
            }

            if(this.ywdy.hddy.sjywmc.indexOf('商品房资金监管主账户冲正')>=0&&this.data.hdmc=='申请'){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                    {
                            str: `保存`,
                            color: '#FF9652',
                            fn:  () => {
                                if(!this.$refs.money.validate()){
                                    this.$message.error('请先填写数据!')
                                    return false
                                }
                                this.$http.post('/spfzjjg/yszjjgBmkCzSq',{...this.data}).then(res=>{
                                    this.getdata(()=>{console.log('111')})
                                    this.$loading.hide();
                                    this.$message.success('保存成功!')
                                })
                            }
                        },
                        {
                            str: `提交`,
                            color: '#FF9652',
                            fn: async () => {
                                if(!this.$refs.money.validate()){
                                    this.$message.error('请先填写数据!')
                                    return false
                                }
                                await this.fileCheck()
                                this.$loading.show();
                                await  this.$http.post('/spfzjjg/yszjjgBmkCzSq',{...this.data})
                                this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then( res4 => {
                                    this.$loading.hide();
                                    this.$confirm(`提交成功!`, [{
                                    text: '知道了', onPress: async () => {
                                         this.$bit.router.replace('/list_history');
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
        moneyCheck(){
            let sum = 0
            this.data.tzxx.forEach(item=>{
                sum =parseFloat( item.trje) + parseFloat( sum) 
            })
            console.log(sum)
            console.log(this.data.tzzje)
            let check = false
            if(sum == this.data.tzzje){
                check = true
            }
            return check
        },
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
                this.zjlbData = this.zjlbData.filter(item=>{
                    return item.wjmc !='电子签名'
                })
            })
        },
        addInfo(){
            this.data.tzxx.push({})
        },
        moveList(index){
            this.data.tzxx.splice(index, 1)
        },
    }
}
</script>