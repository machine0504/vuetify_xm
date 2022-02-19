<template>
    <div>
        
        <div class="page-zjjg" :class="{'page-zjjg-two':ywdy.hddy.hdwzh!='首活动'}" ref="pageZjjg" v-if="!ifShow">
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
                        <v-row class="pa-0 ma-0">
                       
                        </v-row>
                    </v-card-text>
                    </v-card>
                   
                    </v-form>
                </v-tab-item>

                <v-tab href="#tab_danwei"  key="tab_danwei" title="单位/个人">
					<span>单位/个人</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_danwei" key="tab_danwei">
                    <div class="bit-title">
                        <bit-title title="经纪企业"></bit-title>
                    </div>
                  
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                       
                        </v-row>
                    </v-card-text>
                    </v-card>

                    <div class="bit-title">
                        <bit-title title="买卖双方"></bit-title>
                    </div>
                  
                    <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                       
                        </v-row>
                    </v-card-text>
                    </v-card>
                   
                </v-tab-item>

              


                <v-tab href="#tab_fujian"  key="tab_fujian" title="附件">
					<span>附件</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                   
                <div v-if="zjlbData.length>0" class="modules-content" >
                    <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
                    <up-load  :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
                </div>
        
                </v-tab-item>
            </v-tabs>

        </div>
        
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>

        <xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
    </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import btn from '@/components/modules/btn';

import { formRules } from "@/common/validate-rules.js";
import upLoad from '@/components/uploads/zjdata';
import xuanfukuang from '@/components/XuanFuKuang/index.vue';
export default {
    components: { btn,upLoad,xuanfukuang },
    name:'detail_clf_zijin',
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh

        this.$loading.show()
        this.getYwdy()
        this.getfujian()
        this.getConfirm()
        this.$loading.show()

        this.getdata(()=>{
            this.btnTypeFn()
        })
    },
    data(){
        return {
            ifShow:true,
            ywdy:{
                hddy:{}
            },

            tab:'',
            nameExit,

            ywbh:'',
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,

            showTabItem:false,

           
           
            canEdit:false,
            data:{},

            btnType:{},

         
            formRules,
       
            zjlbData:[],
            fujianshowbox:false,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pianqu:[],
            zipianqu:[],
        }
    },
    methods:{
        getdata(callback){
            this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                this.data = res
                
                if(callback){
                    callback()
                }
            })
        },
        
        getConfirm(){
            this.$http.post('/v2/business/getRightHolderConfirmData',{ ywbh: this.$route.query.ywbh},{bitload:false}).then(res=>{

            })
        },
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
            })
        },

        
        async getYwdy(callback) {
            await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                this.ywdy = res;
                if (this.ywdy.ywxl.length == 0) {
                    this.ywdy.ywxl.push(this.ywdy.ywdy);
                }
                if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                    this.canEdit = true;
                    this.showTabItem = true
                } else {
                    this.canEdit = false;
                }
                if (callback) {
                    callback();
                }
            });
        },
       
       
        
         
         btnTypeFn(){
            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化"&&this.grInfo.dwinfo.dwlb=='银行'){
                this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns:[
                        {str: `提交管理部门`,
                        color: '#FF9652',
                        fn: async () =>{
                             //验证附件是否上传完毕
                            let fujianBoolean = await this.validatefile()
                            if(!fujianBoolean){
                                this.$message.error('附件未上传完成')
                                this.tab = 'tab_fujian'
                                return false
                            }

                            this.$loading.show()
                            await this.$api.saveData(this.data)
                            this.$loading.show()
                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                await this.$loading.hide();
                                await this.$message.success("成功!");
                                this.$bit.router.replace("/index");
                            })
                        }
                        }
                    ]}
            }
            this.$loading.hide()
            this.ifShow = false

        },

        //附件验证
        async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.zjlbData.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
                            fujianvalidate = false
                        }
                    })
                resolve(fujianvalidate)
            })
        },
    }
}
</script>

<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
    height: calc(100% - 140px);
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
    overflow-x: hidden;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -12px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
.add-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  
  
}
.btn-box{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
}

.bit-required-dtyq{
    color: #ff5252 !important;
    font-weight: 700;
	label{
        padding-bottom: 4px;
    }
  
}
::v-deep.v-text-field .v-label{
    color: #ff5252 !important;
}
.page-zjjg-two{
     height: calc(100% - 60px);
}
</style>