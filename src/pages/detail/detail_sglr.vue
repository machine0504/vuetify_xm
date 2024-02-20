<template>
    <div class="page" v-if="!isLoad">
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
                        :items="fangshi" v-model='ywxlxh'  item-text="text" item-value="value"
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
                        v-model='saveObj.yd_ql.syq[0].cjjg'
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
                    <div  v-for='(gr,index) in saveObj.yd_gr' :key="index+'jiafang'">
                        <div class="tool-btn-div" v-if=" saveObj.yd_gr.length>1">
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                        </div>
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch' required :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select   noDefault auto-grow required  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zjhm' required :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="证件号码" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' required :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input></v-col>
                        </v-row>
                   
                        
                    </div>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入房屋信息'">
                    <template >
                        <v-btn title="上传不动产证照" class=" px-0 ml-3" depressed text color="primary" @click="upload">上传不动产证照<v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                        <input style="display:none"  id="file" ref="files" @change="uploadData($event)"   type="file"   accept=".png,.jpeg,.jpg" />
                    </template>
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <v-row class="pa-0 ma-0"  >
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.hbdcdyhRules" v-model="saveObj.yd_f.zhlist[0].hlist[0].hdjdydm"  auto-grow label="不动产单元号" ></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model='saveObj.yd_ql.syq[0].djywzmzshm' auto-grow label="产权证号"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.yd_f.zhlist[0].hlist[0].zl" auto-grow label="房屋坐落" ></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.yd_f.zhlist[0].hlist[0].jzmj" auto-grow label="建筑面积"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.yd_f.zhlist[0].hlist[0].tnjzmj" auto-grow label="套内面积"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="建筑结构"  :rules="formRules.NOEmpty" required  :noDefault='true' v-model='saveObj.yd_f.zhlist[0].hlist[0].jzjg' :items="$selectList.jzjg" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="房屋户型"  :rules="formRules.NOEmpty" required  :noDefault='true' v-model='saveObj.yd_f.zhlist[0].hlist[0].hx' :items="$selectList.hxjg" item-text="dickey" item-value="dickey"></bit-select>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input required :rules="formRules.NOEmpty" v-model="saveObj.yd_f.zhlist[0].xmmc" auto-grow label="小区名称"></bit-input></v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select label="规划用途"  :rules="formRules.NOEmpty" required  :noDefault='true' v-model='saveObj.yd_f.zhlist[0].hlist[0].ghyt' :items="$selectList.fwlx" item-text="dickey" item-value="dickey"></bit-select>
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
import { formRules } from '@/common/validate-rules.js';
export default {
    name:'detail_sglr',
    components:{
        btn
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{
                hd:{},
                yd_f:{
                    zhlist:[{hlist:[{}]}],
                    
                },
                yd_ql:{syq:[{}]},
                yd_gr:[]
            },
            fangshi:[{text:'存量房买卖',value:'18176'},
                     {text:'存量房买卖抵',value:'17789'}],
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
     
            data:{},
            sfdy:'',
            sfcf:'',
            sfjz:'',
            sfcs:window.baseConfig.lb,
            qx:[],

            ywxlxh:null,
        }
    },
    mounted(){
        this.addGrFn()
        this.btnTypeFn()
        console.log('test')
        if(this.versionType.indexOf('重庆')>=0){
            this.fangshi = [{text:'存量房买卖',value:'18233'},{text:'存量房买卖抵',value:'17789'}]
        }
    },
    methods:{
        addGrFn(){
            this.saveObj.yd_gr.push({
                grqch: '',
                zjlb: '居民身份证',
                zjhm: '',
                grlb:'出让方',
                js:'出让方',
                dwlb:'有房家庭',
                qllb:'所有权'
					
            })
        },
        delGrFn(gr,index){
            this.saveObj.yd_gr.splice(index,1);
        },
        upload(){
            this.$refs.files.click()
        },
        uploadData(e){
            let file = Array.from(e.target.files)[0];
            let reader = new FileReader();
            reader.readAsDataURL(file);
            const that = this;
          
            reader.onload = function () {
                //base64为以下数据
                // this.result
                that.$loading.show()
                let base64 = this.result.split(';base64,')[1]
                that.$http.post('/bdcqzOrc/bdcqzOrc',{
								bdctpstr:base64
							}).then(async res=>{
								that.$loading.hide()
                                that.saveObj.yd_f.zhlist[0].hlist[0].hdjdydm = res.bdcdyh
								that.saveObj.yd_ql.syq[0].djywzmzshm=res.bdcqzh
								that.saveObj.yd_f.zhlist[0].hlist[0].zl=res.zl
                                that.$forceUpdate()
							})
                
            };
        },
         //生产按钮，以及页面样式大小生成
		btnTypeFn(){
			this.btnType = {
					backFn:'否',
					btns:[
						{
							str: `生成买卖业务`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    let data = {hd:{ywxlxh:this.ywxlxh}}
                                    //组装已登权利
                                    let ql = this.saveObj.yd_ql.syq[0]
                                    this.saveObj.yd_ql.syq = []
                                    let yd_gr = []
                                    this.saveObj.yd_gr.forEach(item=>{
                                        let qlobj = {}
                                        let syq = {...item}
                                        let dyq = {...item}
                                        let xzq = {...item}
                                        let yyq = {...item}
                                        syq.js='出让方'
                                        syq.grlb = '出让方'
                                        syq.qllb = '所有权'

                                        dyq.js='抵押人'
                                        dyq.grlb = '抵押人'
                                        dyq.qllb = '抵押权'

                                        yyq.js='出租方'
                                        yyq.grlb = '出租方'
                                        yyq.qllb = '用益权'

                                        xzq.js='被限制方'
                                        xzq.grlb = '被限制方'
                                        xzq.qllb = '限制权'

                                        yd_gr.push(syq)
                                        yd_gr.push(dyq)
                                        yd_gr.push(yyq)
                                        yd_gr.push(xzq)

                                        qlobj = {
                                            cjjg:ql.cjjg,
                                            grqch: item.grqch,
                                            zjhm:item.zjhm,
                                            djywzmzshm:ql.djywzmzshm,
                                            djdydm:this.saveObj.yd_f.zhlist[0].hlist[0].hdjdydm
                                        }
                                        this.saveObj.yd_ql.syq.push(qlobj)
                                    })
                                    data.yd_gr = yd_gr
                                    data.yd_ql =  this.saveObj.yd_ql
                                    data.yd_f = this.saveObj.yd_f
                                    if(this.ywxlxh == '18233'){
                                        data.ywxh = '15991'
                                    }else{
                                        data.ywxh = '17869'
                                    }
                                  
                                    //这里添加中介
                                    let zjr = {
                                        qllb: '',
                                        grlb: '代理人',
                                        grqch: this.grInfo.grqch,
                                        zjlb: this.grInfo.zjlb,
                                        zjhm: this.grInfo.zjhm,
                                        lxdh: this.grInfo.lxdh ? this.grInfo.lxdh : '',
                                        dz: this.grInfo.dz ? this.grInfo.dz : '',
                                        grxh:this.grInfo.grxh,
                                        js:'代理人',
                                        zjrlb:'经纪企业',
                                        dwxx:{
                                            dwqch: this.grInfo.dwinfo.dwqch,
                                            zjlb:this.grInfo.dwinfo.zjlb,
                                            zjhm: this.grInfo.dwinfo.zjhm,
                                            dz: this.grInfo.dwinfo.dz ? this.grInfo.dwinfo.dz : '',
                                            dwxh: this.grInfo.dwinfo.dwxh,
                                            dwlb:this.grInfo.dwinfo.dwlb,
                                            js:this.grInfo.dwinfo.dwlb,
                                            lxdh: this.grInfo.dwinfo.lxdh ?  this.grInfo.dwinfo.lxdh : '',
                                        }
                                    }
                                    data.zjr = []
                                    data.zjr.push(zjr)
                                    //这里添加业务序号
                                  
                                    this.$loading.show()
                                    this.$api.saveData(data).then(res=>{
                                        if(window.baseConfig.versionType.indexOf( '重庆' ) != -1){
                                            this.$bit.router.replace('/fwmm_xq',{ywbh:res,ywxh:data.ywxh})
                                        }else{
                                            this.$bit.router.replace('/detail_zjr',{ywbh:res,ywxh:data.ywxh})
                                        }
                                        
                                    })
                                
                                   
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
    }
    
}
</script>

<style scoped >
.page{
    padding-bottom: 100px;
}
</style>