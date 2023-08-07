<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input v-model='query' placeholder="请输入业务编号/坐落/卖方姓名/买方姓名查询"  class="search-input"  auto-grow  ></bit-input>
                    <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                </div>    
            </div>
        </div>
        <div v-show='false' class="result-area" ref="resultRef">
        <v-data-table
            class="bit-table-2"
            :headers="headers"
            :items="listData"
            hide-default-footer
            fixed-header
            disable-pagination
            :height="resultRefH-1"
            v-tablePullLoading:[listLoad]="pullLoadingFn"
            disable-filtering
            disable-sort
            >
            <template v-slot:item.cjsj="{ item }">
                <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
            </template>
             <template v-slot:item.tuikuan="{ item }">
                <span>{{item.zzhye-item.jgzjzje}}</span>
            </template>
            <template v-slot:item.btns="{ item}">
                <div style="text-align:right">
                    <div  v-if='zt==0'>
                    <v-btn   @click="goYSFAPdfViewFn(item)" style='margin-top:5px'   class="ml-1 l0"  color="primary" >
                        协议预览
                    </v-btn>
                    <v-btn  v-if="item.hdmc!='申请'" @click="biangeng(item)" style='margin-top:5px'   class="ml-1 l0"  color="primary" >
                        申请变更
                    </v-btn>
                    <v-btn @click="tuikuan(item)" v-if="grInfo.dwinfo.dwlb=='有房家庭'"  style='margin-top:5px'    class="ml-1 l0"  color="primary" >
                        申请退款
                    </v-btn>
                    <v-btn v-if="item.hdmc!='申请'&&grInfo.dwinfo.dwlb=='有房家庭'"  @click="liushui(item)"  style='margin-top:5px'    class="ml-1 l0"  color="primary" >
                        银行流水
                    </v-btn>
                    <v-btn v-if="item.hdmc=='发起结算'" @click='jiesuanshenqing(item)' style='margin-top:5px'  class="ml-1 l0"  color="primary" >
                        发起结算
                    </v-btn>
                    <v-btn @click='xiangqing(item)'  style='margin-top:5px'  class="ml-1 l0"  color="primary" >
                        详情
                    </v-btn>
                    </div>
                    <div v-if='zt==1'>
                    <v-btn  @click="goYSFAPdfViewFn(item)" v-if='zt==1'   class="ml-1 l0"  color="primary" >
                      查看买卖合同
                    </v-btn>
                    <v-btn @click="getZJJG(item)"   v-if='zt==1'  class="ml-1 l0"  color="primary" >
                        发起资金监管
                    </v-btn>
                    <v-btn @click="maimaixiangqing(item)"  v-if='zt==1'   class="ml-1 l0"  color="primary" >
                        详情
                    </v-btn>
                    </div>
                    <div v-if='zt==2'>
                        <v-btn   @click="xiangqing(item)"   class="ml-1 l0"  color="primary" >详情</v-btn>
                    </div>
                </div>
               
            </template>
            <!-- 未获取到或匹配到数据 -->
            <template v-slot:no-data>
                <bit-empty tip=""></bit-empty>
            </template>
            <template v-slot:no-results>
                <bit-empty tip=""></bit-empty>
            </template>
        </v-data-table>
        </div>
        <div ref='scroll'  class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
            <v-card   class="mb-6 orange lighten-5" v-for="(item,index) in listData" :key="index">
                <v-card-text class="py-0">
                    <v-row>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务创建时间" v-model="item.cjsj2" disabled></bit-input>
						</v-col>

                         <v-col v-if='zt==0' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="合同编号" v-model="item.glywbh" disabled></bit-input>
						</v-col>
                        <v-col v-if='zt==0' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管银行" v-model="item.jgyhqc" disabled></bit-input>
						</v-col>
                         <v-col v-if='zt==0' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="监管金额" v-model="item.jgzjzje" disabled></bit-input>
						</v-col>
                        
                        <v-col v-if='zt==0' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="到账金额" v-model="item.dzje" disabled></bit-input>
						</v-col>
                        <v-col v-if='zt==0' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="已用金额" v-model="item.ykje" disabled></bit-input>
						</v-col>
                        <v-col v-if='zt==0' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="资金余额" v-model="item.zzhye" disabled></bit-input>
						</v-col>

                        <v-col v-if='zt==1||zt==2' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                        <v-col v-if='zt==1' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="成交价格" v-model="item.cjjg" disabled></bit-input>
						</v-col>
                         <v-col v-if='zt==2' cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="退款金额" v-model="item.tkje" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="当前步骤" v-model="item.hdmc" disabled></bit-input>
						</v-col>
                      
                    </v-row>
                </v-card-text>
                <v-card-actions :class="{'justify-space-around':isPC}" class="d-flex huanhang ">
                    <v-btn @click='xiangqing(item)' v-if='zt==0'  style='margin-top:10px;margin-left:10px'  color="primary" >详情</v-btn>
                    <v-btn   style='margin-top:10px;' v-if='zt==0'   @click="goYSFAPdfViewFn(item)"   color="primary" >协议预览</v-btn>
                    <v-btn v-if="isChongQing&&grInfo.dwinfo.dwlb=='有房家庭'&&zt==0"  style='margin-top:10px'  @click='jiesuanshenqing(item)' :disabled="item.hdmc!='签字完成'"   color="primary" >我要结算</v-btn>
                    <v-btn v-if="zt==0"    :disabled="item.hdmc=='申请'"  style='margin-top:10px'  @click="biangeng(item)"      color="primary" >监管变更</v-btn>
                    <v-btn v-if="grInfo.dwinfo.dwlb=='有房家庭'&&zt==0"   style='margin-top:10px'   @click="liushui(item)"    color="primary" >银行流水</v-btn>
                    <v-btn v-if="isChongQing&&grInfo.dwinfo.dwlb=='有房家庭'&&zt==0"  :disabled="item.tuikuan2<=0" style='margin-top:10px;'   @click="tuikuan(item)"     color="primary" >我要退款</v-btn>
                    
                    <v-btn @click="maimaixiangqing(item)"  v-if='zt==1'  style='margin-top:10px'    color="primary" >详情</v-btn>
                    <v-btn  @click="goYSFAPdfViewFn(item)" v-if='zt==1'  style='margin-top:10px'      color="primary" >合同预览</v-btn>
                    <v-btn @click="getZJJG(item)"   v-if='zt==1'  style='margin-top:10px'    color="primary" >申请资金监管</v-btn>
                    
                    <v-btn   @click="xiangqing(item)" v-if='zt==2'  style='margin-top:10px'     color="primary" >详情</v-btn>
                    <v-btn   @click="goProcessFn(item)" v-if='zt==2'  style='margin-top:10px'     color="primary" >退款进度</v-btn>
                 
				</v-card-actions>
            </v-card>
        </div>
	    <v-bottom-navigation v-if="isChongQing" v-model="zt" @change="searchFndata()" fixed color="blue lighten-1">
				<v-btn>
					<span>资金监管</span>
					<v-icon>mdi-home-lock</v-icon>
				</v-btn>
				<v-btn>
					<span>未资金监管</span>
					<v-icon>mdi-home-lock-open</v-icon>
				</v-btn>
                <v-btn v-if="grInfo.dwinfo.dwlb!='经纪企业'">
					<span>退款业务</span>
					<v-icon>mdi-cash-multiple</v-icon>
				</v-btn>
		</v-bottom-navigation>

	    <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
            <v-card>
            <v-card-title></v-card-title>
            <v-card-text style="padding: 0 10px;">
                <div v-for="(ls,index) in jyzjls" :key="index" style="background-color: #e5f3fe !important;color: #2196f3 !important;font-size: 16px;padding: 10px;margin-bottom: 16px;border-radius: 4px;">
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易金额：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jyje}}元</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易时间：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jysj}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">交易类型：</v-col>
                    <v-col cols="7" class="text-right">{{ls.jylx}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">银行流水号：</v-col>
                    <v-col cols="7" class="text-right">{{ls.yhlsh}}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                    <v-col cols="5" class="text-left">实际交易金额：</v-col>
                    <v-col cols="7" class="text-right">{{ls.sjjyje}}</v-col>
                </v-row>
                </div>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions style="display: flex;justify-content: center;">
                <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
            </v-card-actions>
            </v-card>
        </v-dialog>

        <v-dialog v-model="jiesuan" max-width="99%">
			<v-card v-if="jiesuan">
				<v-card-title class="headline">
					权证号校验
				</v-card-title>
				<v-card-text >
					<div>
                       <qzhSearch ref='qzhSearch' :showNew='false'  @qzhSearchClicj='searchClick' :date="'2022'" :showbtn='false'  :anniu="'发起结算'"  ></qzhSearch>
                    </div>
				</v-card-text>
				<v-card-actions>
					<!-- v-if="ywxh!=21418&&ywxh!=80039" -->
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu'  color="#f54743" rounded
					@click="jiesuan=false;qzh=''">
						取消
					</v-btn>
                    <v-btn  class='tijiaoanniu'  color="#f54743" rounded
					@click="jiesuanclick">
						确定
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
		
        <v-dialog v-model="jianguan" max-width="99%">
            <v-form ref="form_zjjg" lazy-validation>
			<v-card >
				<v-card-title class="headline">
					请先填写监管信息
				</v-card-title>
				<v-card-text v-if='datainfo&&datainfo.zjjg&&datainfo.zjjg.jgxx'>
					<v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select
                                label="监管银行" 
                                v-model="datainfo.zjjg.jgxx.dwxh"
                                :items="jgyh"
                                itemText="dwqch"
                                itemValue="dwxh"
                                :noDefault='true'
                                @change="yhChange"
                                :rules="formRules.NOEmpty"
                            ></bit-select>
                        </v-col>
                        <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input
                                auto-grow 
                                uppercase
                                label="监管金额" 
                                suffix="元"
                                v-model="datainfo.zjjg.jgxx.cjjg"
                                @blur="jgpd"
                                :rules="formRules.NOEmpty"
                            ></bit-input>
                        </v-col>
                    </v-row>
				</v-card-text>
				<v-card-actions>
					<!-- v-if="ywxh!=21418&&ywxh!=80039" -->
					<v-spacer></v-spacer>
					<v-btn  class='huituianniu'  color="#f54743" rounded
					@click="jianguan=false;qzh=''">
						取消
					</v-btn>
                    <v-btn  class='tijiaoanniu'  color="#f54743" rounded
					@click="createzjjg">
						确定
					</v-btn>
				</v-card-actions>
			</v-card>
            </v-form >
		</v-dialog>
	</div>
</template>

<script>
	
	import { formRules } from '@/common/validate-rules.js';
    import qzhSearch from '@/components/qzhSearch/qzhSearch'
    import {http_no_response} from '@/common/http'
	export default {
        name:'list_clf_zjjg',
		components: {
		    qzhSearch
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
			listData: [],
            formRules,
			searchData:"",
	        resultRefH:0,
            isPC :this.$bit.deviceType=='PC',
			headers:[
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '监管银行', align: 'center', value: 'jgyhqc' },
                { text: '监管金额', align: 'center', value: 'jgzjzje' },
                { text: '入金金额', align: 'center', value: 'zzhye' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            headerszjjg:[
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '成交价格', align: 'center', value: 'cjjg' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
            headerstk:[
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '退款金额', align: 'center', value: 'tuikuan' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

           
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			

			showbtn:false,
            lsShow:false,
            jyzjls:[],
            jiesuan:false,
            jiaoyaoywbh:'',
            showLIstMore:false,
            jianguan:false,
            datainfo:null,
            zjjgywbh:'',
            query:''
            }
		},
        watch: {
			listData: function () {
			    this.listData.forEach(item=>{
                    let sj  = this.$bit.bitDateFormat(item.cjsj)
                    item.cjsj2 = (sj+'').substring(0,10)
                    item.zzhye = Number(item.zzhye)
                    item.jgzjzje = Number(item.jgzjzje)
                    item.tuikuan2 = item.zzhye-item.jgzjzje
                    console.log(item.tuikuan2)
                   
                })
			}
		},
		async created() {
		    this.searchFn()
            this.jgyh =  await this.$api.getDwListByDwlb({dwlb:'监管银行'})
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchFndata(){
                this.query = ''
                if(this.zt==0){
                    this.headers=[
                        { text: '业务编号 ', align: 'center', value: 'ywbh' },
                        { text: '业务创建时间', align: 'center', value: 'cjsj' },
                        { text: '监管银行', align: 'center', value: 'jgyhqc' },
                        { text: '监管金额', align: 'center', value: 'jgzjzje' },
                        { text: '到账金额', align: 'center', value: 'dzje' },
                        { text: '已用金额', align: 'center', value: 'ykje' },
                        { text: '资金余额', align: 'center', value: 'zzhye' },
                        { text: '当前步骤', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }else if(this.zt==1){
                    this.headers=[
                        { text: '业务编号', align: 'center', value: 'ywbh' },
                        { text: '业务创建时间', align: 'center', value: 'cjsj' },
                        { text: '房屋坐落', align: 'center', value: 'zl' },
                        { text: '成交价格', align: 'center', value: 'cjjg' },
                        { text: '当前步骤', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }else{
                    this.headers=[
                        { text: '业务编号', align: 'center', value: 'ywbh' },
                        { text: '业务创建时间', align: 'center', value: 'cjsj' },
                        { text: '房屋坐落', align: 'center', value: 'zl' },
                        { text: '退款金额', align: 'center', value: 'tuikuan' },
                        { text: '当前步骤', align: 'center', value: 'hdmc' },
                        { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
                    ]
                }
                this.showLIstMore = false
                this.listData = []
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 20,
                }
                this.searchFn()
            },
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
                this.listData = []
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQzjjgList',{... this.pageInfo,query:this.query}).then(res=>{
                        this.listData = res.rows
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQNonZjjgList',{... this.pageInfo,query:this.query}).then(res=>{
                        this.listData = res.rows
                    })
                }
                else{
                    this.$http.post('/bms/search/pageQueryCQzjjgTKList',{... this.pageInfo,query:this.query}).then(res=>{
                        this.listData = res.rows
                    })
                }
            },
            //滚动时列表查询
            pullLoadingFn(){
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
               
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
					let url = ''
                    if(this.zt==0){
                        url='/bms/search/pageQueryCQzjjgList'
                    }else if(this.zt==1){
                        url='/bms/search/pageQueryCQNonZjjgList'
                    }else{
                        url='/bms/search/pageQueryCQzjjgTKList'
                    }
					this.$http.post(url,{...this.pageInfo}).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.rows.length<20){
							this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.rows]
							this.showLIstMore = true
						}
						if(this.pageInfo.currPageNo==1){
							this.listData = res.rows
						}else{
							this.listData = [...this.listData,...res.rows]
						}
					})
                }
            },
            //初始化
			async searchFn(){
                this.listData = []
                this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQzjjgList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQNonZjjgList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }
                else{
                    this.$http.post('/bms/search/pageQueryCQzjjgTKList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                    })
                }
			},
            //申请变更业务
            async biangeng(item){
				this.$loading.show()
                //变更之前对业务进行校验 不能同时存在几个业务编号
                let biangeng = await this.$http.get('/validate/validate/repeat/fund/supervision?ywbh='+item.ywbh)
                if(!biangeng.data.isPass){
                    this.$loading.hide()
                    this.$message.error('已经存在在办或办结的资金监管变更业务:'+biangeng.data.mesg)
                    return false
                }
                //变更之前对业务进行校验 不能存在注销业务
                let sfzx = await this.$http.get('/validate/validate/exists/zjjg/cancel?ywbh='+item.ywbh)
                if(sfzx&&!sfzx.isPass){
                    this.$loading.hide()
                    this.$message.error(sfzx.mesg)
                    return false
                }
                
                if(this.isChongQing){
                    //校验是否在卖方名下
                    let validate = await this.$bit.cqvalidateHouse(5,'',item.ywbh)
                    if(!validate.isPass){
                        this.$loading.hide()
                        this.$message.error(validate.mesg)
                        return false
                    }
                }
               

                let data =  await this.$api.queryDetailData({ ywbh: item.ywbh })
                let obj = { ywbh:data.glywbh,
                            validateSeller:{
                                grqch:data.yd_gr[0].grxx[0].grqch,
                                zjhm:data.yd_gr[0].grxx[0].zjhm,
                                hdjdydm:data.yd_f.zhlist[0].hlist[0].hdjdydm},
                            validateBuyer:null}
                let mfmx = await this.$http.post('/validate/validate/house/change',obj)
                if(!mfmx.isPass){
                    this.$message.error(mfmx.mesg)
                    this.$loading.hide()
                    return false
                }
                let ywdata = {
                    hd:{}
                }
                ywdata.ywxh = '80250'
                ywdata.hd.ywxlxh = '80240'
                ywdata.ssywbh = item.ywbh
                ywdata.businessinfo = {}
                ywdata.businessinfo.ssywbh = item.ywbh
                ywdata.jd_gr = data.jd_gr
                ywdata.yd_f =  data.yd_f
                ywdata.yd_gr = data.yd_gr
                ywdata.zjjg =  data.zjjg
                //  2022年04月29日  变更业务因为没有在zjjg节点最外层回显cjjg 与 dwxh  后端又需要这个字段数据所以单独组装保存
                try{
                    ywdata.zjjg.cjjg =  ywdata.zjjg.jgxx.cjjg
                    ywdata.zjjg.dwxh =  ywdata.zjjg.jgxx.dwxh
                }catch(e){

                }
                 try{
                    ywdata.hd.clfzjjgYhkhJdZjhm =data.hd.clfzjjgYhkhJdZjhm
                    ywdata.hd.clfzjjgYhkhYdZjhm =data.hd.clfzjjgYhkhYdZjhm 
                    ywdata.hd.clfzjjgYhkhJdLianHangHao = data.hd.clfzjjgYhkhJdLianHangHao
                    ywdata.hd.clfzjjgYhkhYdLianHangHao = data.hd.clfzjjgYhkhYdLianHangHao

                    ywdata.hd.clfzjjgYhkhYdHm =data.hd.clfzjjgYhkhYdHm 
                    ywdata.hd.clfzjjgYhkhYdYhmc = data.hd.clfzjjgYhkhYdYhmc 
                    ywdata.hd.clfzjjgYhkhYdYhkh = data.hd.clfzjjgYhkhYdYhkh 

                    ywdata.hd.clfzjjgYhkhJdHm = data.hd.clfzjjgYhkhJdHm 
                    ywdata.hd.clfzjjgYhkhJdYhmc = data.hd.clfzjjgYhkhJdYhmc 
                    ywdata.hd.clfzjjgYhkhJdYhkh = data.hd.clfzjjgYhkhJdYhkh 

                    ywdata.hd.zjjgydjkrq = data.hd.zjjgydjkrq 

                    ywdata.hd.zjjgcqddyjy = data.hd.zjjgcqddyjy 
                    ywdata.hd.zjjgcqyhkyh = data.hd.zjjgcqyhkyh? data.hd.zjjgcqyhkyh:''
                    ywdata.hd.zjjgcqyhkyhzh = data.hd.zjjgcqyhkyhzh ? data.hd.zjjgcqyhkyhzh:''
                    
                    if(data.hd.clfzjjgSfjgajk !=null){
                        ywdata.hd.clfzjjgSfjgajk = data.hd.clfzjjgSfjgajk
                    } 

                                                
                    if(data.hd.agentInfo ){
                        ywdata.hd.agentInfo = data.hd.agentInfo 
                    }
                    if(data.hd.fzjgqxdm ){
                        ywdata.hd.fzjgqxdm = data.hd.fzjgqxdm 
                    }
                }catch{

                }
                ywdata.zjr =  data.zjr
                this.$api.saveData(ywdata).then(res=>{
                    this.$loading.show()
                    // this.$http.get(`v2/business/copy/ywbh?ywbh=${item.ywbh}&newYwbh=${res}`)
                    this.$bit.router.push('/detail_clf_zijin',{ywbh:res,ywxh:'80250'});
                })
            },
            //申请退款
            async tuikuan(item){
                try{
                    if(!item.zzhye||item.zzhye==''||parseFloat(item.zzhye)<=0){
                        this.$message.error('子账号余额不正确')
                        return false
                    }
                    if(!item.jgzjzje||item.jgzjzje==''||parseFloat(item.jgzjzje)<=0){
                        this.$message.error('监管资金总金额不正确')
                        return false
                    }
                }catch(e){
                    this.$message.error('您的数据不正确')
                    return false
                }
                if(item.zzhye<=item.jgzjzje){
                    this.$message.error('入金金额小于或者等于监管金额,无法申请退款')
                    return false
                }
                
                this.$loading.show()
                let tk = {
                    ywxh:'800150',
                    hd:{ywxlxh:'800140',clfzjjgtkcjjg:'',}
                }
                
                
                tk.hd.clfzjjgtkcjjg = (item.zzhye*10000 -  item.jgzjzje*10000)/10000
                let zjjg = await this.$api.queryDetailData({ ywbh: item.ywbh })
                this.$loading.show()
                tk.hd.zjjgydjkrq =  zjjg.hd.zjjgydjkrq
                tk.jd_gr = zjjg.jd_gr
                tk.jd_ql =zjjg.jd_ql
                tk.yd_f = zjjg.yd_f
                tk.yd_gr = zjjg.yd_gr
                tk.zjr = zjjg.zjr
                tk.zjjg = zjjg.zjjg
                tk.yd_ql = zjjg.yd_ql
                tk.ssywbh = item.ywbh
                this.$loading.show()
                this.$api.saveData(tk).then(async res=>{
                    this.$loading.show()
                    this.$router.push({path:'/detail_clf_zijin',query:{ywbh:res,ywxh:'800150'}})
                }) 
            },
            //查看流水
            async liushui(item){
                this.$loading.show();
                this.$http.post('/clfzjjg/queryZjjyJymx', { ywbh:item.ywbh}).then(async res => {
                    if (res && res.jymx && res.jymx.length > 0) {
                        this.jyzjls = res.jymx;
                        this.$loading.hide();
                        this.lsShow = true;
                    } else {
                            this.$loading.hide();
                            this.$message.warning('未查到进出账流水信息!')
                    }
                })
            },
            //发起结算
            async jiesuanshenqing(item){
                //parseFloat
                if(item.jgzjzje != item.dzje){
                    this.$message.error('到账金额需等于监管金额')
                    return false
                }
                this.jiaoyaoywbh = {}
                if(this.isChongQing){
                    this.jiesuan = true
                    this.jiaoyaoywbh = item
                }else{
                    this.$api.submitData({ hdxh: item.hddyxh, ywbh: item.ywbh, yijian: "同意" }).then(rest=>{
                        this.$loading.hide()
                        this.$message.success("发起结算成功!");
                        this.$bit.router.replace("/index");
                    })
                }
            },
            jiesuanclick(){
                this.$refs.qzhSearch.serach()
            },
            searchClick(string){
                this.qzh = string
                this.jiesuanpost()
            },
             //确认结算
            async jiesuanpost(){
                this.$loading.show()
                if(this.versionType.indexOf('重庆')>=0){
                    let pass =  await this.$http.get('/validate/validate/original/complete?ywbh='+this.jiaoyaoywbh.ywbh)
                    if(pass&&!pass.isPass){
                        this.$message.error(pass.mesg)
                        this.$loading.hide()
                        return false
                    }
                }
                this.$loading.show()
                //校验是否完成过户
                http_no_response.get(`/validate/${this.jiaoyaoywbh.ywbh}/${this.qzh}`).then(res=>{
                    if(res.data.data){
                        this.$loading.show()
                        this.$api.submitData({ hdxh: this.jiaoyaoywbh.hddyxh, ywbh: this.jiaoyaoywbh.ywbh, yijian: "同意" }).then(rest=>{
                            this.$loading.hide()
                            this.$message.success("发起结算成功!");
                            this.$bit.router.replace("/index");
                        })
                    }else{  
                        this.$loading.hide()
                        this.jiesuan = false
                        this.$confirm(res.data.msg,[{text:'确定',onPress:()=>{}}])
                        this.qzh = ''
                        
                    }
                })
            },
            //查看详情
            xiangqing(item){
                this.$router.push({path:'detail_clf_zijin',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
            maimaixiangqing(item){
                this.$router.push({path:'fwmm_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
            changezt(){
                if(this.zt==1){
                    this.zt = 0
                }else{
                    this.zt =1
                }
            },
            async getZJJG(item){
                this.$loading.show()
                this.datainfo  =  {
                    hd:{}
                }
                let data = await this.$api.queryDetailData({ ywbh: item.ywbh })
                if(data.hd.hdmc=='申请'){
                    this.$message.error('请网签完成后，再申请资金监管')
                    this.$loading.hide()
                    return false
                }
                let obj = { ywbh:item.ywbh,
                            validateSeller:{
                                grqch:data.yd_gr[0].grqch,
                                zjhm:data.yd_gr[0].zjhm,
                                hdjdydm:data.yd_f.zhlist[0].hlist[0].hdjdydm},
                            validateBuyer:null}
                let mfmx = await this.$http.post('/validate/validate/house/change',obj)
                if(!mfmx.isPass){
                    this.$message.error(mfmx.mesg)
                    this.$loading.hide()
                    return false
                }
                this.datainfo.ywxh = '18655'
                this.datainfo.optUserID = this.grInfo.grxh
                this.datainfo.hd.ywxlxh = '18651'
                this.datainfo.glywbh = item.ywbh
                this.datainfo.jd_gr = data.jd_gr
                this.datainfo.jd_ql = data.jd_ql
                this.datainfo.yd_f =  data.yd_f
                this.datainfo.yd_gr = data.yd_gr
                this.datainfo.yd_ql = data.yd_ql
                this.datainfo.zjr =  data.zjr
                this.datainfo.zjjg =  data.zjjg
                this.datainfo.zjjg = {
                    jgxx:{}
                }
                if(data.hd.agentInfo ){
                    this.datainfo.hd.agentInfo = data.hd.agentInfo 
                }
                if(data.hd.fzjgqxdm ){
                    this.datainfo.hd.fzjgqxdm = data.hd.fzjgqxdm 
                    
                }
                this.$loading.hide()
                this.jianguan = true
            },
            yhChange(e){
                if(e){
                    this.jgyh.forEach(val=>{
                        if(val.dwxh==e){
                            this.required = true;
                            this.datainfo.zjjg.jgxx.dwxh=val.dwxh;
                            this.datainfo.zjjg.jgxx.dwqch=val.dwqch;
                        }
                    })
                }else{
                    this.datainfo.zjjg.jgxx = {};
                    this.datainfo.zjjg.ydzhxx = {};
                    this.datainfo.zjjg.jdzhxx = {};
                }
            },
            jgpd(){
                if(Number(this.datainfo.zjjg.jgxx.cjjg)>Number(this.datainfo.yd_ql.syq[0].cjjg)){
                    this.$confirm('监管金额不能大于成交价格!',[
                        {
                            text:'知道了',
                            onPress:()=>{
                                this.datainfo.zjjg.jgxx.cjjg=''
                            }
                        }
                    ])
                } 
            },
            //创建资金监管业务
            async createzjjg(){
                if(this.$refs.form_zjjg.validate()){
                    this.$loading.show()
                    this.datainfo.hd.clfzjjgddfq = true
                    this.$http.post('/v2/business/create/sub',this.datainfo).then(res=>{
                        this.$loading.show()
                        this.$bit.router.push('/detail_clf_zijin',{ywbh:res,ywxh:'18655'});
                    })
                }else{
                    this.$message.error('请先填写监管信息')
                }
               
            },
		
		    goYSFAPdfViewFn(item){
                let url =''
                let str= ''
                if(item.sjywmc.indexOf('存量房资金监管')>=0){
                    str='交易服务协议'
                }else{
                    str='买卖合同'
                }
                console.log(item)
                console.log(str)
                this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.ywbh }).then(async res => {
                    let processHtData = res;
                    if(processHtData.length>0){
                        for(let i = 0; processHtData.length > i; i++) {
                            for (let j = 0; processHtData[i].wj.length > j; j++) {
                                if(processHtData[i].wj[j].mc.indexOf(str)!=-1){
                                    url=processHtData[i].wj[j].lj;
                                }
                            }
                        }
                        console.log(url)
                        this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + url)});
                    }
                });
            },
		
            async goProcessFn(item) {
			    this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
		    },
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
    padding-left: 10px;
    padding-right: 10px;
}
.table-div::-webkit-scrollbar {
  display: none;
}
.search {

    background: white;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
   
    .r {
        width: 80%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: nowrap;
        padding: 0 8px;
        margin-bottom: 10px;
        .search-input {
            flex: 2;
            margin-right: 20px;
        }
    }
}
.button-area{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.tijiaoanniu{
	background:#1d87d1 !important;
	border-color: #1d87d1 !important;
	color:#fff;
	border-radius: 3px;
}
.huituianniu{
	background:#f54743 !important;
	border-color: #f54743 !important;
	color:#fff;
	border-radius: 3px;
}
th{
    text-align: center !important;
}
.huanhang{
    flex-wrap: wrap;
}
</style>
