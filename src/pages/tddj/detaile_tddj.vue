<template>
    <div class="page" v-if='!isLoad'>
        <div  :class="{'page-content-two':ywdy.hddy.hdwzh!='首活动'}" class='page-content' >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
                :next-icon="undefined"
                
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>申请信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                 
                        <bit-title :title="'业务信息'">
                        
                        </bit-title>
                     
                        <v-card outlined>
                            <v-card-text class="pa-1 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled :required="canEdit()" :label="'业务编号'"  v-model="ywbh"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="业务名称" v-model="ywdy.hddy.sjywmc"></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                   
                    <div  class="bit-title">
                        <bit-title :title="'录入权力人信息'">
                            <template slot="btn">
                                <!-- 代理人模式 所有权-->
                                <template v-if="canEdit()">
                                    <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                                </template>
                            </template>
                        </bit-title>
                    </div>
                    <v-form ref="submitform" lazy-validation>
                    <template v-if="datainfo&&datainfo.jd_gr&&datainfo.jd_gr.length > 0">
                        <template v-for="(gr, index) in datainfo.jd_gr">
                            <template v-if="gr.qllb == ywdy.hddy.hdczqllb&&(gr.grlb == '受让方' || gr.grlb == '抵押权人' || gr.grlb == '承租方' || gr.grlb == '限制方')">
                                <div class="modules-content" style='margin-bottom:10px' :key="'index_jd_gr' + index">
                                    <v-card outlined>
                                        <div class="tool-btn-div" v-if="caneditinfo&&datainfo.jd_gr.length>1">
                                            <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                                        </div>
                                        <v-card-text class="pa-1 pb-3 pt-1">
                                            <v-row class="pa-0 ma-0">
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input 
                                                        :disabled="!canEdit()" 
                                                        :required="canEdit()"
                                                        auto-grow 
                                                        :label="'权利人名称'"  
                                                        v-model="gr.dwqch"
                                                        :rules="canEdit()?formRules.NOEmpty:[]"
                                                    ></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select
                                                        disabled
                                                        noDefault
                                                        :required="canEdit()" 
                                                        auto-grow 
                                                        label="证件种类" 
                                                        v-model="gr.zjlb" 
                                                        :items="tempSelectList.zjzl_ty" 
                                                        itemValue="dickey" 
                                                        itemText="dicvalue" 
                                                        :rules="canEdit()?formRules.NOEmpty:[]"
                                                    ></bit-select>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input
                                                        :disabled="!canEdit()" 
                                                        :required="canEdit()"
                                                        auto-grow 
                                                        label="证件号码" 
                                                        v-model="gr.zjhm"
                                                        :rules="(gr.zjlb=='居民身份证'&&canEdit())?[...formRules.NOEmpty,...formRules.IDRules]:(canEdit(gr)?formRules.NOEmpty:[])"
                                                    ></bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-select 
                                                    :disabled="!canEdit()"
                                                    required 
                                                    auto-grow 
                                                    label="共有情况" 
                                                    v-model="gr.ql_gyqk"
                                                    :items="tempSelectList.gyqk"
                                                    itemValue="dicvalue" 
                                                    itemText="dickey"
                                                    @change="selectchange"
                                                    noDefault
                                                    >
                                                    </bit-select>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="gr.ql_gyqk == '按份共有'">
                                                    <bit-input
                                                        :disabled="!canEdit()"
                                                        required 
                                                        auto-grow 
                                                        label="共有份额"
                                                        v-model="gr.ql_gyfe"
                                                        suffix="%"
                                                        :rules="formRules.gyfeRules">
                                                        </bit-input>
                                                </v-col>
                                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                                    <bit-input 
                                                        :disabled="!canEdit()" 
                                                        :required="canEdit()"
                                                        auto-grow 
                                                        :label="'联系电话'"  
                                                        v-model="gr.lxdh"
                                                        :rules="canEdit()?formRules.NOEmpty:[]"
                                                    ></bit-input>
                                                </v-col>
                                            </v-row>
                                        </v-card-text>
                                    </v-card>
                                </div>
                            </template>
                        </template>
                    </template>
                    <div class="bit-title">
                        <bit-title :title="'录入不动产信息'">
                        </bit-title>
                    </div>
                    <div v-if="datainfo&&datainfo.jd_f" class="modules-content" >
                        <v-card outlined>
                            <v-card-text class="pa-1 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'土地坐落'"  
                                            v-model="datainfo.jd_f.zl"
                                            :rules="canEdit()?formRules.NOEmpty:[]"
                                        ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'不动产单元号'"  
                                            v-model="datainfo.jd_f.zddjdydm"
                                            :rules="canEdit()?formRules.NOEmpty:[]"
                                        ></bit-input>
                                    </v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'不动产权证书号'"  
                                            v-model="datainfo.jd_f.zddjdydm"
                                            :rules="canEdit()?formRules.bdcdyhRules:[]"
                                        ></bit-input>
                                    </v-col> -->
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'用途'"
                                            v-model="datainfo.jd_f.tdyt"
                                            :rules="canEdit()?formRules.NOEmpty:[]"
                                        ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'面积'"  
                                            v-model="datainfo.jd_f.zdmj"
                                            :rules="canEdit()?formRules.NOEmpty:[]"
                                            suffix ="㎡"
                                        ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'土地使用权利起始期限'" 
                                            :today="false" 
                                            v-model='datainfo.jd_f.qsrq'
                                            :rules="canEdit()?formRules.NOEmpty:[]"
                                        ></bit-date>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-date 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'土地使用权利结束期限'" 
                                            :today="false" 
                                            v-model='datainfo.jd_f.zzrq'
                                            :rules="canEdit()?formRules.NOEmpty:[]"
                                        ></bit-date>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input 
                                            :disabled="!canEdit()" 
                                            :required="canEdit()"
                                            auto-grow 
                                            :label="'成交价格'" 
                                            v-model='tdcjjg'
                                            :rules="canEdit()?formRules.NOEmpty:[]"
                                        ></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    </v-form>
                </v-tab-item>
                <v-tab href="#tab_fujian" key="tab_fujian">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fujian" key="tab_fujian">
                    <up-load :ywbh="ywbh"  :uploadAble="caneditinfo" :zjlbData="fileList"></up-load>
                </v-tab-item>
            </v-tabs>
            
        </div>
        <btn ref="btn"  :btnType="btnType"></btn>
        
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
export default {
    name:'detaile_tddj',
    components:{btn,upLoad},
    data(){
        return {
            isLoad:true,
            datainfo:{
                jd_gr:[],
                jd_f:{},
                jd_ql:{
                    syq:[]
                }
            },
            formRules,
            caneditinfo:false,
            tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
            btnType:{},
            ywbh:"",
            fileList:[],
            tab:'',
            tdcjjg:'',
        }
    },
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        this.$loading.show()
        this.ywdy = await this.getYwdy()
        this.getFileList()
        await this.initYw()
        this.btnTypeFn()
    },
    methods:{
        //获取业务定义数组
        initYw(){
			return new Promise((reslove,reject)=>{
                this.$api.queryDetailData({ ywbh: this.ywbh }).then(res=>{
                    this.datainfo = res
                    this.tdcjjg = this.datainfo.jd_ql.syq[0].cjjg
                    this.datainfo.jd_gr.forEach(dw=>{
                        if(dw.qllb=='所有权'){
                            this.datainfo.jd_ql.syq.forEach(ql=>{
                                if(dw.zjhm==ql.zjhm){
                                    dw.ql_gyqk   = ql.gyqk  
                                    dw.ql_gyfe   = ql.gyfe  
                                }
                            })
                        }
                    })
                    reslove()
                })
            })
		},
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        //获取附件
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total
            })
        },
        //修改
		canEdit(){
			if(this.caneditinfo){
				return true
			}else{
				return  false
			}
		},
        selectchange(){
			 this.$forceUpdate();
		},
        addGrFn(){
            let gr = {}
            this.datainfo.jd_gr.push({
                qllb: gr.qllb?gr.qllb:this.ywdy.hddy.hdczqllb,
                grlb:'受让方',
                grqch: gr.grqch?gr.grqch:'',
                zjlb: gr.zjlb?gr.zjlb:'统一社会信用代码',
                zjhm: gr.zjhm?gr.zjhm:'',
                lxdh: gr.lxdh?gr.lxdh:'',
                hj: gr.hj?gr.hj:'',
                wxno: gr.wxno?gr.wxno:'',
                dz: gr.dz?gr.dz:'',
                mz: gr.mz?gr.mz:'',
                gj: gr.gj?gr.gj:'',
                sshy: gr.sshy?gr.sshy:'',
                fzjg: gr.fzjg?gr.fzjg:'',
                sfyx: '1'
            })
            this.datainfo.jd_ql.syq.push({})
		},
        async delGrFn(index){
			if(this.datainfo.jd_gr.length>1){
                this.datainfo.jd_gr.splice(index,1)
            }else{
                this.$message.error('至少需要一个权利人')
            }
		},
        //生产按钮，以及页面样式大小生成
	    savaDataFn(callback){
            if(this.datainfo.jd_gr.length<=0){
                this.$message.error('至少需要一个转入方')
                return false
            }
            if(!this.$refs.submitform.validate()){
                this.$message.error('请将信息填写完整')
                return false
            }
            this.datainfo.jd_ql = {
                syq:[]
            }
       
            this.datainfo.jd_gr.forEach(item=>{
                if(item.qllb=='所有权'){
                    this.datainfo.jd_ql.syq.push({
                        gyqk : item.ql_gyqk,
                        gyfe : item.ql_gyfe, 
                        dwqch : item.dwqch ,
                        zjhm : item.zjhm ,
                        qlqsrq:this.datainfo.jd_f.qsrq  ,
                        qljsrq:this.datainfo.jd_f.zzrq  ,
                        cjjg:this.tdcjjg
                    })
                }
            })
            this.$loading.show()
            this.$api.saveData(this.datainfo).then(async res=>{
                this.$loading.hide()
                this.$message.success('保存信息成功')
                if(callback){
                    callback()
                }
            })
        },
        btnTypeFn(){
            this.btnType = {backFn:'否',btns:[]}
            if(this.ywdy.hddy.hdwzh=='首活动'){
                this.caneditinfo = true
                this.btnType.btns.push({
                    str: `保存`,
                    color: '#FF9652',
                    fn: async () =>{
                        this.savaDataFn()
                    }
                })
                this.btnType.btns.push({
                    str: `提交`,
                    color: '#FF9652',
                    fn: async () =>{
                        this.$loading.show();
                        this.savaDataFn(()=>{
                            this.$loading.show()
                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(res=>{
                                this.$loading.hide();
                                this.$message.success("提交成功!");
                                this.$bit.router.replace("/index");
                            })
                        })
                    }
                })
            }
            this.isLoad = false
            this.$loading.hide()
        },
      
    },
}
</script>

<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height: 100%;
}
.page-content{
    box-sizing: border-box;
    padding: 10px;
    height: calc(100% - 120px);
    overflow-y: scroll;
    overflow-x: hidden;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: calc(100% - 60px);
    overflow-y: scroll;
    overflow-x: hidden;
}
::v-deep .v-window-item{
    height: 100%;
}
.tool-btn-div{
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -4px;
		padding:2px 9px 0 ;
	}
	.del-btn {
		position: relative;
		min-width: initial !important;
		padding: 0 !important;
		margin-left: 5px;
	}
    .add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
::v-deep .v-window-item{
    height: 100%;
}
</style>