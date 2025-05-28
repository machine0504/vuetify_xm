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
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>授权委托信息采集</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <v-form ref="submitform" lazy-validation>
                        <v-card outlined >
                            <bit-title :title="'业务信息'">
                            </bit-title>
                            <v-card-text class="pa-1 pb-3 pt-1"  >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='ywbh'  :rules="formRules.NOEmpty"  disabled auto-grow label="业务编号" ></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='saveObj.hd.sjywmc'  :rules="formRules.NOEmpty"  disabled auto-grow label="业务名称" ></bit-input>
                                    </v-col>
                                    <!-- <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <v-select  prefix="是否开启电子签名签章" v-model="tlqzzt" :items="sfqzqzxz" itemText="text" @change="selectchange" itemValue="value"></v-select>
                                    </v-col> -->
                                </v-row>
                            </v-card-text>
                        </v-card>
                        <v-card outlined style="margin-top: 5px;" >
                            <bit-title :title="'委托人信息'"></bit-title>
                            <!-- <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span> -->
                            <v-card-text class="pa-1 pb-3 pt-1"  >
                                    <v-row class="pa-0 ma-0"  >
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled :value="$store.getters['desensitize/isShowAll']?saveObj.yd_gr[0].grqch:$desensitize.name(saveObj.yd_gr[0].grqch)"   :rules="formRules.NOEmpty"  auto-grow label="委托人姓名" ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-select disabled  noDefault auto-grow v-model='saveObj.yd_gr[0].zjlb'   label="委托人证件名称"  :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled :value="$store.getters['desensitize/isShowAll']?saveObj.yd_gr[0].zjhm:$desensitize.idCard(saveObj.yd_gr[0].zjhm)"    auto-grow label="委托人证件号码" ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled :value="$store.getters['desensitize/isShowAll']?saveObj.yd_gr[0].lxdh:$desensitize.phone(saveObj.yd_gr[0].lxdh)"   auto-grow label="委托人电话号码"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input disabled :value="$store.getters['desensitize/isShowAll']?saveObj.yd_gr[0].dz:$desensitize.lxdz(saveObj.yd_gr[0].dz)" required   :rules="formRules.NOEmpty" auto-grow label="委托人联系地址"></bit-input>
                                        </v-col>
                                        
                                    </v-row>
                            </v-card-text>
                        </v-card>
                        <v-card outlined style="margin-top: 5px;" >
                            <bit-title :title="'受托人信息'">
                            
                            </bit-title>
                            <!-- <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span> -->
                            <v-card-text class="pa-1 pb-3 pt-1"  >
                                <div  v-for='(gr,index) in saveObj.jd_gr' :key="index+'jiafang'">
                                    <v-row class="pa-0 ma-0"  >
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input :value="$store.getters['desensitize/isShowAll']?gr.grqch:$desensitize.name(gr.grqch)" disabled required :rules="formRules.NOEmpty"  auto-grow label="受托人姓名" ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-select   noDefault auto-grow required disabled  label="受托人证件种类"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input :value="$store.getters['desensitize/isShowAll']?gr.zjhm:$desensitize.idCard(gr.zjhm)" required disabled :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="受托人证件号码" ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input :value="$store.getters['desensitize/isShowAll']?gr.lxdh:$desensitize.phone(gr.lxdh)"  required disabled :rules="formRules.mobileRules" auto-grow label="受托人电话号码"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input :value="$store.getters['desensitize/isShowAll']?gr.dz:$desensitize.lxdz(gr.dz)"  required disabled :rules="formRules.NOEmpty" auto-grow label="受托人联系地址"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <v-select
                                                    label="授权事项"
                                                    v-model="saveObj.hd.sqsx"
                                                    :rules="formRules.NOEmpty"
                                                    :disabled="!canEditFn()"
                                                    :items="tempSelectList.sqwtsx"
                                                    itemText="dickey"
                                                    itemValue="dicvalue"
                                                    :noDefault='true'
                                                    :multiple = 'true'
                                                    hint="授权事项可多选，选其它时请手工添加事项。选项中新建商品房转移登记、预购商品房预告登记转房屋所有权登记、和所有各类的不动产转移登记，其授权委托仅限转入方授权且转入方为单独所有或共同共有的情形"
                                                    @change="changeSqsx"
                                                    class="bit-required-dtyq"
                                                    persistent-hint
                                                ></v-select>
                                        </v-col>
                                        <v-col v-if="saveObj.hd.sqsx&&saveObj.hd.sqsx.indexOf('其它')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input :disabled="!canEditFn()" v-model="saveObj.hd.sqsxqt" required  :rules="formRules.NOEmpty" auto-grow label="授权事项（其它）"></bit-input>
                                        </v-col>
                                      
                                        <v-col cols="12" sm="12" md="6" lg="4">
                                            <bit-date v-model='saveObj.hd.kssj' label="授权开始时间" required :disabled="!canEditFn()" :rules="formRules.NOEmpty" noDefault auto-grow  :today="false"></bit-date>
                                        </v-col>
                                        <v-col cols="12" sm="12" md="6" lg="4">
                                            <bit-date v-model='saveObj.hd.jssj' label="授权结束时间"  required :disabled="!canEditFn()" :rules="formRules.NOEmpty"  noDefault auto-grow :today="false"></bit-date>
                                        </v-col>
                                    </v-row>
                                </div>
                            </v-card-text>
                        </v-card>
                        <v-card outlined style="margin-top: 5px;" >
                            <bit-title :title="'录入房产信息'">
                            
                            </bit-title>
                            <!-- <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span> -->
                            <v-card-text class="pa-1 pb-3 pt-1"  >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='saveObj.hd.fwxx' :disabled="!canEditFn()"    auto-grow label="授权的房产坐落名称" ></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
        
                    </v-form>
                </v-tab-item>


				<!-- 委托协议 -->
                <template  v-for="(ht, index) in ht">
                    <v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
                        <span>{{ht.mc}}</span>
                        <!-- //<span class="bit-hidden">{{initTabFn(`tab_ht_1`)}}</span> -->
                    </v-tab>
                    <v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
                        <template >
                            <htyl :isComponent="true" :urlStr="ht.lj"></htyl>
                        </template>
                    </v-tab-item>
                </template>
				
                <v-tab  href="#tab_fujian" key="tab_fujian">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fujian" key="tab_fujian">
                    <up-load :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc=='申请'"  :sfzupload='false' :zjlbData="fileList"></up-load>
                </v-tab-item>
            </v-tabs>
        </div>
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>

        <v-dialog class='qzxx-box' v-model="showQzlj" style="height: 600px!important;overflow: hidden!important;"  max-width="600" >
        <v-card class='qzxx-box-content'  max-width="600" >
          <v-card-title>
            <span class="text-h6 font-weight-bold">签字链接</span>
          </v-card-title>
          <v-card-text  >
            <span>请您确认与此业务相关所有人，如果有谁没有收到e签宝的短信而无法完成电子签署的，请将下面该人员对应的签字链接点“复制”按钮，或直接选全该链接复制下来，发给该人员（此签署网址需用浏览器打开）</span>
          </v-card-text>
          <v-card-text  v-for='(item,index) in qzxx' :key="index+'i'"  >
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                  <v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">姓名:</span></v-col>
                  <v-col cols="7" class="text-right">{{item.userName}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                  <v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">签字链接:</span></v-col>
                  <v-col cols="7" class="text-right">
                    <v-textarea
                      solo
                      name="input-7-4"
                      label="Solo textarea"
                      :value="item.signUrl"
                      :id="'signUrl'+index"
                    ></v-textarea>
                  </v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                  <v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">操作:</span></v-col>
                  <v-col cols="7" class="text-right"><v-btn
                    color="green"
                    class='qz-btn'
                    @click="copy(index)"
                  >
                    复制
                  </v-btn></v-col>
              </v-row>
          </v-card-text>
         
        </v-card>
        <v-card>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="ml-1 l0" color="primary"  @click="showQzlj=!showQzlj" >
              关闭
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
 
</template>

<script>
import btn from '@/components/modules/btn';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import {http_no_response} from '@/common/http'
import htyl from '@/pages/pdfView/pdfView.vue';
export default {
    name:'detail_grsqwt',
    components:{
        btn,upLoad,htyl
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
			updateWdTb,
            saveObj:{
                hd:{},
                jd_gr:[{
                    grlb:'受让方',
                    
                }],
                yd_gr:[],
                yd_f:{}
            },
            tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
     
          
            sfcs:window.baseConfig.lb,
            qx:[],

            ywxlxh:null,
            htwh:[],
            sfqzqzxz: [{ text: '是', value: "是" }, { text: '否', value: "否" }],
            sqyy: [{ text: '因交税需要，申请复印相关资料或摘抄证明', value: "因交税需要，申请复印相关资料或摘抄证明" }, 
                   { text: '因贷款需要，申请复印相关资料或摘抄证明', value: "因贷款需要，申请复印相关资料或摘抄证明" },
                   { text: '因拆迁安置，申请查询名下住房登记信息', value: "因拆迁安置，申请查询名下住房登记信息" },
                   { text: '因公证需要，申请复印相关资料或摘抄证明', value: "因公证需要，申请复印相关资料或摘抄证明" },
                   { text: '因迁户口需要，申请复印相关资料或摘抄证明', value: "因迁户口需要，申请复印相关资料或摘抄证明" },
                   { text: '因异地购房需要，申请查询名下住房登记信息', value: "因异地购房需要，申请查询名下住房登记信息" },
                   { text: '因子女入学需要，申请查询名下住房登记信息或摘抄证明', value: "因子女入学需要，申请查询名下住房登记信息或摘抄证明" },
                   { text: '不动产灭失注销登记', value: "不动产灭失注销登记" },
                   { text: '不动产证换证', value: "不动产证换证" },
                   { text: '遗失补证', value: "遗失补证" },
                   { text: '不动产预告登记', value: "不动产预告登记" },
                ],
            tlqzzt:'否',
            QianZiZhuangTai:{},
            showQzlj:false,
            qzxx:[],
            tab:null,
        }
    },
   
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        this.ywdy =  await this.getYwdy()
        await this.initHT()
        this.getFileList()
        this.saveObj = await this.$api.queryDetailData({ ywbh: this.ywbh })
        if(this.saveObj.hd.sqsx == ''||this.saveObj.hd.sqsx == null||this.saveObj.hd.sqsx == undefined){
            this.saveObj.hd.sqsx = []
        }
        this.newQianZiZhang(()=>{
            this.btnTypeFn()
        })
        
       
      
    },
    methods:{
        changeSqsx(){
            this.$nextTick(()=>{
                this.$forceUpdate()
            })
        },
        init(){
            this.isLoad = true
            this.newQianZiZhang(()=>{
                this.btnTypeFn()
            })
        },
        async copy(index){
            let id = 'signUrl' + index
            var copycode = document.getElementById(id);
                    copycode.select(); // 选择对象
                    document.execCommand("Copy"); // 执行浏览器复制命令
                    this.$message.success("链接复制成功!");
        },
          //铜陵添加签章签字流程
        async newQianZiZhang(callback){
            this.tlqzzt = '否'
            //铜陵签字状态
            if(this.versionType.indexOf('铜陵')>=0){
                let qzqz = await this.$http.post('/jgdzqz/hqywqzzt', { ywbh: this.ywbh })
                if(qzqz&&(qzqz.ywsfxyqz=='是'||qzqz.ywsfxyqz=='远程签名')){
                    this.tlqzzt = '是'
                }
            }
            if(this.versionType.indexOf('铜陵')<0||this.tlqzzt != '是'){
                if(callback){
                    callback()
                }
                return false
            }
            this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
            if(this.qianZhangObj.status=='2'){
                let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
                                this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
                if(resArr[0].isExist&&resArr[1].type=='fail'){
                    if(resArr[0].signData.isFinish){ 
                        await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                        await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
                    }
                }
                this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
            }
            if(callback){
                callback()
            }
        },
        selectchange(e) {
            if (e == '否') {
                this.$confirm('确认取消电子签名或签章,如果取消将删除所有的电子签名签章数据!', [
                {
                    text: '取消', onPress: async () => {
                    this.tlqzzt = '是'
                    }
                },
                {
                    text: '确定', onPress: async () => {
                    this.$loading.show()
                    this.tlqzzt = '否'
                    await this.$http.post('/jgdzqz/deleteDzqzInfo', { ywbh: this.ywbh })
                    await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '否' })
                    this.init()
                    this.$loading.hide()
                    }
                },
                ])
            }else {
                this.$confirm('确认需要开启电子签名签章？', [
                {
                    text: '取消', onPress: async () => {
                    this.tlqzzt = '否'
                    }
                },
                {
                    text: '确定', onPress: async () => {
                    this.$loading.show()
                    this.tlqzzt = '是'
                    this.$api.saveData(this.saveObj)
                    await this.$http.post('/jgdzqz/deleteDzqzInfo', { ywbh: this.ywbh })
                    await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '是' })
                    this.init()
                    this.$loading.hide()
                    }
                },
                ])


            }
        },
        getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        //是否可编辑
		canEditFn() {
			if (this.ywdy.hddy.hdwzh === '首活动' && this.saveObj.hd.hdwzh === '首活动') {
				return true;
			} else {
				return false;
			}
		},
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total
            })
        },
        initHT(){
			this.$loading.show()
			return new Promise((resolve,reject)=>{
                this.$api.queryhtpage({ywbh: `${this.ywbh}`}).then(res=>{
				    this.ht = res.htyl
				    this.$loading.hide()
				    resolve()
			    })
			})
			
		},
         //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            if(this.ywdy.hddy.hdwzh=='首活动'&&this.saveObj.hd.hdwzh=='首活动'){
                this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `保存`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.$refs.submitform.validate()){
                                    
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$api.saveData({...this.saveObj }).then(res=>{
											//更新輸出
											updateWdTb(this.ywbh);
                                            this.$loading.hide()
                                            this.$message.success('保存数据成功')
                                        })
                                    }else{
                                        this.$message.error('必填信息未填写完整，或格式错误')
                                    }
                                
                                }
                            },
                            {
                                str: `提交`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.$refs.submitform.validate()){
                                    
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$api.saveData({...this.saveObj }).then(res=>{
                                            this.$loading.show()
                                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(res=>{
                                                this.$loading.hide()
                                                this.$message.success('提交业务成功')
                                                this.$router.replace({path:"/index",query:{ywbh:this.ywbh}})
                                            })
                                        })
                                    }else{
                                        this.$message.error('必填信息未填写完整，或格式错误')
                                    }
                                
                                }
                            }
                        ]
                }
                if(this.tlqzzt=='是'&&this.QianZiZhuangTai.status&&this.QianZiZhuangTai.status==0){
                    this.btnType.btns = [
                        {
                            str: `保存`,
                            color: '#1976d2',
                            fn: async () => {
                                if(this.$refs.submitform.validate()){
                                
                                    //这里添加业务序号
                                    this.$loading.show()
                                    this.$api.saveData({...this.saveObj }).then(res=>{
										//更新輸出
										updateWdTb(this.ywbh);
                                        this.$loading.hide()
                                        this.$message.success('保存数据成功')
                                    })
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
                            }
                        },
                        {
                            str: `电子签名(章)`,
                            color: '#1976d2',
                            fn: async () => {
                                this.$loading.show()
                                await this.ywPdfPushTrigger()
                                this.$loading.show()
                                await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
                                this.$loading.show()
                                let qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
                                this.$loading.show()
                                await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:qianziobj.flowId})
                                this.$loading.show()
                                await this.$http.post('/jgdzqz/saveGrKey',{ywbh:this.$route.query.ywbh})
                                this.$loading.show()
                                await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
                                this.$confirm(`请注意查收E签宝的手机短信，通过短信链接完成电子签署!`, [{
                                text: '知道了', onPress: async () => {
                                    this.init()
                                }
                                }])

                            }
                        },
                        
                    ]
                }
                if(this.tlqzzt=='是'&&this.QianZiZhuangTai.status&&this.QianZiZhuangTai.status==1){
                    this.btnType.btns = [
                        {
                        str: `分享电子签名(章)链接`,
                        color: '#1976d2',
                        fn: async () => {
                            let res = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
                            this.qzxx = res.signUrlData
                            this.showQzlj = false
                            this.showQzlj = true
                        }
                        },
                        {
                            str: `下一步`,
                            color: '#1976d2',
                            fn: async () => {
                                this.$loading.show()
                                let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
                                                    this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
                                this.$loading.show()
                                if(resArr[0].isExist&&resArr[1].type=='fail'){
                                    if(resArr[0].signData.isFinish){ 
                                        await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                                        await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
                                    }
                                }
                                this.$loading.show()
                                this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
                                if(this.QianZiZhuangTai.status==2){
                                    this.$loading.hide()
                                    window.location.reload()
                                }else{
                                    this.$loading.hide()
                                    this.$confirm(`电子签名(章)未完成，请等待!`, [{
                                        text: '知道了', onPress: async () => {
                                        this.init()
                                        }
                                    }])
                                }
                                
                            }
                        }
                    ]
                }
                if(this.tlqzzt=='是'&&this.QianZiZhuangTai.status&&this.QianZiZhuangTai.status==2){
                    this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `提交`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.$refs.submitform.validate()){
                                    
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$api.saveData({...this.saveObj }).then(res=>{
                                            this.$loading.show()
                                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(res=>{
                                                this.$loading.hide()
                                                this.$message.success('提交业务成功')
                                                this.$router.replace({path:"/index",query:{ywbh:this.ywbh}})
                                            })
                                        })
                                    }else{
                                        this.$message.error('必填信息未填写完整，或格式错误')
                                    }
                                
                                }
                            }
                        ]
                }
                }
            }
            this.isLoad = false;
		    this.$loading.hide()
			
		},
        ywPdfPushTrigger() {
		    let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=1650&id=68&ywbh=${this.ywbh}&mustupload=true`
		    return http_no_response.post(pdfUrl)
		},
    }
    
}
</script>

<style lang="scss" scoped >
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
    height: calc(100% - 100px);
    overflow-y: scroll;
    overflow-x: hidden;
}
::v-deep .v-window-item{
    height: 100%;
}
::v-deep .v-window__container{
   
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
::v-deep .v-messages__message{
    color: #ff5252 !important;
}
</style>