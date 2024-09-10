<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <v-form ref="submitform" lazy-validation>
            <div class="bit-title">
                <bit-title title="委托协议"></bit-title>
            </div>
            <v-card outlined>
			<v-card-text class="pa-1 pb-3 pt-1">
          
            <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                        auto-grow
                        disabled
                        label="业务编号"
                        v-model='ywbh'
                    ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        required
                        label="委托方式"
                        :noDefault='true'
                        :items="fangshi" v-model='saveObj.hd.ywxlxh'  item-text="text" item-value="value"
                    ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :today="false" :allowed-dates="datetestobj.alloweddate" auto-grow date label="协议开始时间" required :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].qlqsrq'></bit-date>
                </v-col>
                <v-col v-if="saveObj.hd.ywxlxh!='80012'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :today="false" :allowed-dates="datetestobj.alloweddate" auto-grow date label="协议结束时间" required :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].qljsrq'></bit-date>
                </v-col>
                <v-col v-if="saveObj.hd.ywxlxh=='80012'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled :today="false" auto-grow  label="协议结束时间" :rules="formRules.NOEmpty" v-model="showstr"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                        required
                        uppercase
                        auto-grow
                        label="委托售价"
                        suffix="元"
                        :rules="formRules.moneyRules"
                        v-model='saveObj.jd_ql.syq[0].cjjg'
                        :noDefault='true'
                    ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        required
                        label="争议解决方式"
                        :noDefault='true'
                        @change="selectchange"
                        :items="zhengyi" v-model='yjnr'  item-text="text" item-value="value"
                    ></bit-select>
                </v-col>
                <v-col v-if="yjnr=='其他'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                        required
                        label="争议解决方式补充"
                        :noDefault='true'
                        :rules="formRules.NOEmpty"
                        v-model='bcyjnr'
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
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select @change="filechange(gr,index)"  noDefault auto-grow required  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zjhm' required :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty" @input='changezjhm(gr,index)' auto-grow label="证件号码" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' required :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input></v-col>
                        </v-row>
                        <v-card-text  v-if=" gr.clf_fddlr&& gr.clf_fddlr.length>0" >
                            <bit-title :title="'录入法定代理人信息'">
                                <template slot="btn">
                                    <!-- 代理人模式 所有权-->
                                    <template >
                                        <v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="addfddlr(gr)"><v-icon size="36">mdi-plus-circle</v-icon>添加代理人</v-btn>
                                    </template>
                                </template>
                            </bit-title>
                            <div   v-for='(item,index) in gr.clf_fddlr' :key="index+'jtcy'">
                                <v-btn v-if="gr.clf_fddlr.length>1" title="移除" class="del-btn" depressed text color="error" @click="delfddlr(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon>删除代理人</v-btn>
                                <v-row   >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input  required auto-grow :label="'法定代理人姓名'"  v-model="item.grqch" :rules="formRules.NOEmpty"></bit-input>
                                    </v-col>
                                    <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input required auto-grow :label="'法定代理人证件号码'"  v-model="item.zjhm" :rules="formRules.NOEmpty"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input required auto-grow :label="'法定代理人电话号码'"  v-model="item.lxdh" :rules="formRules.NOEmpty"></bit-input>
                                    </v-col>
                                </v-row>
                            </div>
                            
                        </v-card-text>
                        
                    </div>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入房屋信息'">
                  
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <v-row class="pa-0 ma-0"  >
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.hbdcdyhRules" v-model="saveObj.jd_f.zhlist[0].hlist[0].hdjdydm"  auto-grow label="不动产单元号" ></bit-input></v-col>
                        <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="发证机关所在区县"  :rules="formRules.NOEmpty"  :noDefault='true' v-model='saveObj.hd.fzjgqxdm' :items="qx" item-text="dickey" item-value="dicvalue"></bit-select>
                        </v-col>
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
                       

                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="是否抵押"  :rules="formRules.NOEmpty" required  :noDefault='true' v-model="sfdy" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="是否查封"  :rules="formRules.NOEmpty" required   :noDefault='true' v-model="sfcf" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="居住权有无" :rules="formRules.NOEmpty" required  :noDefault='true' v-model="sfjz" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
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
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import { analyzeIDCard } from './commonFn.js';
import {checkCard} from '@/common/idcardcheck';
export default {
    name:'fywt_sq',
    components:{
        btn
    },
    async mounted(){
        if(this.versionType.indexOf('重庆')>=0){
			this.zhengyi[0] = {
					text:'向重庆仲裁委员会申请仲裁',
					value:'向重庆仲裁委员会申请仲裁'
				}
            let xqqh =  JSON.parse(this.$bit.storage.getItem('allXZQH'))
            xqqh.forEach(sheng=>{
                if(sheng.dickey=='重庆市'){
                    this.qx = sheng.shiList[0].qxList
                }
            })
		}
        this.$loading.show()
        let reg = new RegExp('测试','g')
        let chengshi = this.versionType.replace(reg,'') 
        this.showstr = `${chengshi}市房屋买卖合同签订之日止`
        //获取ywdy
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		this.ywdy = await this.getYwdy()
        //获取回显信息
	    await this.initYw()
        //按钮生成
        this.btnTypeFn()
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{},
            zhengyi:[{text:'向仲裁委员会申请仲裁',value:'向仲裁委员会申请仲裁'},
                    {text:'向房屋所在地人民法院提起诉讼',value:'向房屋所在地人民法院提起诉讼'},
                    {text:'其他',value:'其他'}],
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
    methods:{
        selectchange(){
            if(this.yjnr=='其他'){

            }else{
                this.bcyjnr = ''
            }
            this.$forceUpdate();
        },
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        //监听输入的证件号码
		changezjhm(gr){
			if(this.versionType.indexOf('重庆')<0&&this.versionType.indexOf('延安')<0&&this.versionType.indexOf('连云港')<0){
                return false
			}
			if(gr.zjhm&&gr.zjhm.length<14&&gr.zjlb!='居民身份证'){
				return false
			}
			//小于18岁
			if(!analyzeIDCard(gr.zjhm)){
                if(!gr.clf_fddlr||gr.clf_fddlr.length<1){
					this.$nextTick(()=>{
                        if(gr.clf_fddlr&&gr.clf_fddlr.length>0){
                            return false
                        }else{
                            gr.clf_fddlr = []
                            gr.clf_fddlr.push({
                                grlb:'法定代理人',
                                grqch: '',
                                zjlb:  '居民身份证',
                                zjhm: '',
                                js:'法定代理人',
                                zjrlb:'将登代理人'
                            })
                        }
						
					})
				}
			}else{
				gr.clf_fddlr = []
			}
		},
        filechange(e){
         
        },
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$http.get('/v2/business/get/temp/data?ywbh='+ this.ywbh).then(res=>{
                        this.saveObj =  JSON.parse(res).data
                        if(this.saveObj.jd_ql.syq.length==0){
                            this.saveObj.jd_ql.syq.push({
                                qlqsrq:null,
                                qljsrq:null,
                                cjjg:null,
                                sm:null,
                            })
                        }
                        let yijianarr = []
                        this.zhengyi.forEach(item=>{
                            yijianarr.push(item.text)
                        })
                        if(this.saveObj.jd_ql.syq[0].sm==''||
                            this.saveObj.jd_ql.syq[0].sm==null||
                            this.saveObj.jd_ql.syq[0].sm==undefined){
                            this.yjnr = ''
                            this.bcyjnr = ''
                        }
                        else if(yijianarr.indexOf(this.saveObj.jd_ql.syq[0].sm)>=0){
                                this.yjnr = this.saveObj.jd_ql.syq[0].sm
                                this.bcyjnr = ''
                        }else{
                            this.yjnr = '其他'  
                            this.bcyjnr = this.saveObj.jd_ql.syq[0].sm
                        }
                        try{
                            this.qiye = this.saveObj.zjr[0].dwxx
                            this.jingjiren  = this.saveObj.zjr[0]
                        }catch(e){

                        }
                        if( this.saveObj.jd_gr.length<1){
                            this.addGrFn()
                        }
                        this.saveObj.jd_f = {
                            zhlist:[
                               { hlist:[{}]}
                            ]
                        }
                        reslove()
                })
            })
		},

        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
			this.btnType = {
					backFn:'否',
					btns:[
						{
							str: `分享二维码给卖方`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    let zjhmarr = []
                                    let zjhmjy = true
                                    this.saveObj.jd_gr.forEach(item=>{
                                        item.zjhm = item.zjhm.toLocaleUpperCase()
                                        if(item.zjlb=='居民身份证'&&zjhmarr.indexOf(item.zjhm)<0){
                                            zjhmarr.push(item.zjhm)
                                        }
                                    })
                                    for(let i =0;i<zjhmarr.length;i++){
                                        if(!checkCard(zjhmarr[i])){
                                            zjhmjy = false
                                        }
                                    }
                                    if(!zjhmjy&&this.sfcs.indexOf('测试') <0){
                                        return false
                                    }
                                    if(this.sfcf == '是'){
                                        this.$message.error('房屋有查封，不允许交易!')
                                        return false
                                    }
                                    if(this.yjnr == '其他'){
                                        this.saveObj.jd_ql.syq[0].sm = this.bcyjnr
                                    }else{
                                        this.saveObj.jd_ql.syq[0].sm =  this.yjnr 
                                    }
                                    let obj = this.saveObj.jd_ql.syq[0]
                                    this.saveObj.jd_ql.syq = []
                                    this.saveObj.jd_gr.forEach(item=>{
                                        let qlobj = {}
                                        qlobj = {
                                            cjjg:obj.cjjg,
                                            grqch: item.grqch,
                                            qljsrq: obj.qljsrq,
                                            qlqsrq:obj.qlqsrq,
                                            zjhm:item.zjhm,
                                            sm:obj.sm,
                                            djywzmzshm:obj.djywzmzshm
                                        }
                                        this.saveObj.jd_ql.syq.push(qlobj)
                                    })
                                 

                                    this.saveObj.hd.agentInfo ={}
                                    //这里添加法定代理人
                                    this.saveObj.jd_gr.forEach(item=>{
                                        if(item.clf_fddlr&&item.clf_fddlr.length>0){
                                            item.clf_fddlr.forEach(dlr=>{
                                                if(this.saveObj.hd.agentInfo[item.zjhm]==null||this.saveObj.hd.agentInfo[item.zjhm]==undefined){
                                                    this.saveObj.hd.agentInfo[item.zjhm] = [dlr.zjhm]
                                                }else{
                                                    if(this.saveObj.hd.agentInfo[item.zjhm].indexOf(dlr.zjhm)<0){
                                                        this.saveObj.hd.agentInfo[item.zjhm].push(dlr.zjhm)
                                                    }
                                                }
                                                let zjhmList = this.saveObj.zjr.map(zjr=>{
                                                    return zjr.zjhm
                                                })
                                                if(zjhmList.indexOf(dlr.zjhm)<0){
                                                    this.saveObj.zjr.push(dlr)
                                                }
                                            })
                                        }
                                    })

                                    //默认改变业务系类
				                    await this.$http.get(`/v2/business/change/ywbh/item?ywbh='${this.$route.query.ywbh}&item=${this.saveObj.hd.ywxlxh}`)
                                    this.$loading.show()
                                    let res = await this.$api.saveData(this.saveObj)
                                    let hunacundata = this.huancun({})
                                    hunacundata.forEach(data=>{
                                        data.ywbh = res
                                        data.sm = '房源委托'
                                    })
                                    let str = `请权利人使用${this.$bit.setAppName('APP应用')}扫描此二维码'`
                                    if(this.versionType.indexOf('重庆')>=0){
                                        str = '请权利人使用渝快办扫描此二维码'
                                    }
                                    await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
                                    let shareConfig={
                                        config1: `经办人${ this.grInfo.grqch}邀请您签字:`,
                                        config2: '房源委托申请',
                                        config11: '业务编号:',
                                        config22: res,
                                        config3: str,
                                        buttonControl:'房源委托申请'
                                    }   
                                    this.$bit.shareCodeFn(shareConfig, '/fwwt_xq', `ywxh=${80020}&ywbh=${res}`,false)
                                   
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						}
					]
			}
            this.isLoad = false;
		    this.$loading.hide()
			
		},
        addGrFn(){
            this.saveObj.jd_gr.push({
                grqch: '',
                zjlb: '居民身份证',
                zjhm: '',
                grlb:'受让方',
                js:'受让方',
                dwlb:'有房家庭',
                qllb:'所有权'
					
            })
        },
        delGrFn(gr,index){
            this.saveObj.jd_gr.splice(index,1);
        },
        delfddlr(gr,index){
            this.$nextTick(()=>{
                gr.clf_fddlr.splice(index,1);
                this.$forceUpdate()
            })
        },
        addfddlr(gr){
            this.$nextTick(()=>{
                gr.clf_fddlr.push({
                    grlb:'法定代理人',
                    grqch: '',
                    zjlb:  '居民身份证',
                    zjhm: '',
                    js:'法定代理人',
                    zjrlb:'将登代理人'
                })
                this.$forceUpdate()
            })
            
           
        },
        huancun(item){
            console.log(item)
            let key = ['wt_ywdy','wt_ywcf','wt_ywyg','wt_ywzl','wt_ywwq']
            let huancunArr = []
            key.forEach(key=>{
                let obj = {
                    ywbh:'',
                    type:'房源委托',
                    name:key,
                    data:'',
                    id:'',
                }
                huancunArr.push(obj)
            })
            huancunArr.forEach(data=>{
                if(data.name=='wt_ywdy'){
                    data.data = this.sfdy
                }
                if(data.name=='wt_ywcf'){
                    data.data = this.sfcf
                }
                if(data.name=='wt_ywzl'){
                    data.data = this.sfjz
                }
                if(data.name=='wt_ywyg'||data.name=='wt_ywwq'){
                    data.data = '无'
                }
            })
            return huancunArr
            
            
        },
    }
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
    padding: 10px;
    height: 100%;
    padding-bottom: 70px;
}
.page-content{
    height: calc(100% - 60px);
    overflow-y: scroll;
}
</style>>

