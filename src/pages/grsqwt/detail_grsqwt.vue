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
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input v-model='saveObj.hd.bz' :disabled="!canEditFn()"     auto-grow label="授权原因" ></bit-input>
                                    </v-col>
                                    <v-col cols="12" sm="12" md="6" lg="4">
                                        <bit-date label="授权开始时间"  :today="false"></bit-date>
                                    </v-col>
                                    <v-col cols="12" sm="12" md="6" lg="4">
                                        <bit-date label="授权结束时间"  :today="false"></bit-date>
                                    </v-col>
                                    <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <v-select  prefix="是否开启电子签名签章" v-model="tlqzzt" :items="sfqzqzxz" itemText="text" @change="selectchange" itemValue="value"></v-select>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                        <v-card outlined >
                            <bit-title :title="'录入授权人信息'">
                            
                            </bit-title>
                            <!-- <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span> -->
                            <v-card-text class="pa-1 pb-3 pt-1"  >
                                <div  v-for='(gr,index) in saveObj.jd_gr' :key="index+'jiafang'">
                                    <v-row class="pa-0 ma-0"  >
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input v-model='gr.grqch' :disabled="!canEditFn()" required :rules="formRules.NOEmpty"  auto-grow label="被授权人姓名" ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-select   noDefault auto-grow required :disabled="!canEditFn()"  label="被授权人证件种类"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input v-model='gr.zjhm' required :disabled="!canEditFn()" :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="被授权人证件号码" ></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input v-model='gr.lxdh' required :disabled="!canEditFn()" :rules="formRules.mobileRules" auto-grow label="被授权人电话号码"></bit-input>
                                        </v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                            <bit-input v-model='gr.dz' required :disabled="!canEditFn()" :rules="formRules.NOEmpty" auto-grow label="被授权人联系地址"></bit-input>
                                        </v-col>
                                    </v-row>
                                </div>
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
    </div>
 
</template>

<script>
import btn from '@/components/modules/btn';
import { formRules } from '@/common/validate-rules.js';
import upLoad from '@/components/uploads/zjdata';
import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';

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
            tlqzzt:'否',
            QianZiZhuangTai:{},
        }
    },
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        this.ywdy =  await this.getYwdy()
        await this.initHT()
        this.getFileList()
        this.saveObj = await this.$api.queryDetailData({ ywbh: this.ywbh })
        this.newQianZiZhang(()=>{
            this.btnTypeFn()
        })
        
       
      
    },
    methods:{
        init(){
            this.isLoad = true
            this.newQianZiZhang(()=>{
                this.btnTypeFn()
            })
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
                                if(resArr[0].isExist&&resArr[1].type=='fail'){
                                    if(resArr[0].signData.isFinish){ 
                                        await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                                        await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
                                    }
                                }
                                this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
                                if(this.QianZiZhuangTai.status==2){
                                    this.$loading.hide()
                                    this.init()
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
    }
    
}
</script>

<style scoped >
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
</style>