<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input placeholder="请输入业务编号/坐落/卖方姓名/买方姓名查询"  v-model='query' class="search-input"  auto-grow  ></bit-input>
                    <v-btn @click='searchClick' class="mb-1 ml-2 mt-1" color="primary">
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
            <template v-slot:item.btns="{ item}">
                <v-btn @click="clfmmShenQing(item)" v-if="zt==0"   class="ml-1 l0"  color="primary" >
					全款买房
                </v-btn>
                <v-btn @click="clfmmdyShenQing(item)" v-if="zt==0"    class="ml-1 l0"  color="primary" >
                    贷款买房
                </v-btn>
                 <v-btn @click='detail(item)' v-if="zt==0"  class="ml-1 l0"  color="primary" >
                    详情
                </v-btn>

                <v-btn v-if="item.hdmc!='申请'&&zt==1"  @click='wqbiangeng(item)'   class="ml-1 l0"  color="primary" >
                    网签变更
                </v-btn>
                <v-btn v-if="item.hdmc!='申请'&&zt==1"  @click='wqzhuxiao(item)'  class="ml-1 l0"  color="primary" >
                    网签注销
                </v-btn>
                 <v-btn @click='detail2(item)' v-if="zt==1"  class="ml-1 l0"  color="primary" >
                    详情
                </v-btn>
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
                        <v-col cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="业务创建时间" v-model="item.cjsj2" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                        <v-col v-if="zt==1" cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="成交价格" v-model="item.cjjg" disabled></bit-input>
						</v-col>
                        <v-col v-if="zt==0" cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="委托售价" v-model="item.cjjg" disabled></bit-input>
						</v-col>
                        <v-col v-if="zt==0" cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="小区名称" v-model="item.xmmc" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="业务名称" v-model="item.sjywmc" disabled></bit-input>
						</v-col>
                        <v-col v-if="zt==0" cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="经纪人名称" v-model="item.cjrmc" disabled></bit-input>
						</v-col>
                        <v-col v-if="zt==1" cols="12" sm="12" md="6" lg="3">
							<bit-input auto-grow label="当前步骤" v-model="item.hdmc" disabled></bit-input>
						</v-col>
                        
                      
                    </v-row>
                </v-card-text>
                <v-card-actions class="d-flex justify-space-around">
                <!-- <v-btn @click='detail(item)' v-if="zt==0"   color="primary" >详情</v-btn> -->
                
                <v-btn @click="clfmmShenQing(item)" v-if="zt==0&&ywxh=='15991'"  :disabled="item.hdmc=='申请'"   color="primary" >合同网签</v-btn>
                <v-btn @click="clfmmdyShenQing(item)" v-if="zt==0&&ywxh=='17869'"  :disabled="item.hdmc=='申请'"  color="primary" >合同网签</v-btn>
                
                <v-btn @click='detail2(item)' v-if="zt==1"    color="primary" >详情</v-btn>
                <v-btn @click='goYSFAPdfViewFn(item)' v-if="zt==1"    color="primary" >合同预览</v-btn>
                <v-btn v-if="zt==1&&versionType.indexOf('重庆')>=0&&ywxh!=16316&&(grInfo.dwinfo.dwlb=='经纪企业'||(grInfo.dwinfo.dwlb=='有房家庭'&&ywxh=='80290'))"  :disabled="item.hdmc=='申请'"  @click='wqbiangeng(item)'    color="primary" >网签变更</v-btn>
                <v-btn v-if="zt==1&&ywxh!=80290&&(grInfo.dwinfo.dwlb=='经纪企业'||grInfo.dwinfo.dwlb=='有房单位'||(grInfo.dwinfo.dwlb=='有房家庭'&&ywxh=='16316'))"   @click='wqzxts(item)'    color="primary" >
                    <span v-if="versionType.indexOf('北海')>=0">解除买卖合同</span>
                    <span v-else>网签解除</span>
                </v-btn>
                
				</v-card-actions>
            </v-card>
        </div>
	    <v-bottom-navigation v-if="versionType.indexOf('重庆')>=0&&grInfo.dwinfo.dwlb!='有房家庭'&&ywxh!=16316&&ywxh!=80290"  v-model="zt" @change="searchFndata()" fixed color="blue lighten-1">
            <v-btn>
                <span>未网签</span>
                <v-icon>mdi-clipboard-arrow-right</v-icon>
            </v-btn>
            <v-btn>
                <span>已网签</span>
                <v-icon>mdi-clipboard-check</v-icon>
            </v-btn>
		</v-bottom-navigation>
	  

       
		
	</div>
</template>

<script>
    import { peopleInfo } from './commonFn.js';
	export default {
        name:'list_clf_zjwq',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			zt: 0,
			listData: [],
	        resultRefH:0,
			headers:[
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '成交价格', align: 'center', value: 'cjjg' },
                { text: '当前步骤', align: 'center', value: 'hdmc' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 200,
            },
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            lsShow:false,
            showLIstMore:false,
            ywxh:'',
            query:''
            }
		},
        watch: {
			listData: function () {
			    this.listData.forEach(item=>{
                    let sj  = this.$bit.bitDateFormat(item.cjsj)
                    item.cjsj2 = (sj+'').substring(0,10)
                    if(item.fyfb==true){
                         item.fyfb2='是'
                    }else{
                         item.fyfb2='否'
                    }
                   
                })
			}
		},
		async created() {
            this.ywxh = this.$route.query.ywxh
            if(this.versionType.indexOf('重庆')<0){
                this.zt = 1
            }
            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
               this.zt = 1 
            }
            if(this.grInfo.dwinfo.dwlb=='经纪企业'&&(this.ywxh==16316||this.ywxh==80290)){
               this.zt = 1 
            }
            if(this.grInfo.dwinfo.dwlb=='住建/房管'&&(this.ywxh==16316||this.ywxh==80290)){
               this.zt = 1 
            }
		    this.searchFndata()
		},
        async mounted(){
            this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
            this.$refs.scroll.style.height = `calc(100% - ${120}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            searchClick(){
                this.$loading.show()
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 20,
                }
                this.listData = []
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQWeituoList',{cxqxlb:'dwDown',query:this.query,...this.pageInfo,nonWq:'true',nonShenQing : 'true'}).then(res=>{
                        this.listData = res.rows
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQNonZjjgList',{query:this.query,...this.pageInfo,nonZjjg:'false'}).then(res=>{
                        this.listData = res.rows
                    })
                }
            },
            searchFndata(){
                this.query = ''
                if(this.zt==0){
                    this.headers=[
                        { text: '业务编号 ', align: 'center', value: 'ywbh' },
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
                        { text: '成交价格', align: 'center', value: 'cjjg' },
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
                this.searchFn()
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
                    let pagesearch = {
                        ...this.pageInfo
                    }
                    if(this.zt==0){
                        url='/bms/search/pageQueryCQWeituoList'
                        pagesearch.nonWq = 'true'
                        pagesearch.nonShenQing = 'true'
                        pagesearch.cxqxlb = 'dwDown'
                    }else if(this.zt==1){
                        url='/bms/search/pageQueryCQNonZjjgList'
                        pagesearch.nonZjjg =false
                    }
					this.$http.post(url,{...pagesearch}).then(res=>{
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
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQWeituoList',{cxqxlb:'dwDown',...this.pageInfo,nonWq:'true',nonShenQing : 'true'}).then(res=>{
                        this.listData = res.rows
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQNonZjjgList',{... this.pageInfo,nonZjjg:'false'}).then(res=>{
                        this.listData = res.rows
                    })
                }
                
			},
           
			//存量房买卖业务申请
            async clfmmShenQing(item){
                this.$loading.show()
                //
                // let validate = await this.$bit.cqvalidateHouse(2,'',item.ywbh)
                // if(!validate.isPass){
                //     this.$loading.hide()
                //     this.$message.error(validate.mesg)
                //     return false
                // }

                //校验业务是否进行过买卖业务
                let cf =  await this.$http.get('/validate/validate/repeat/contract?ywbh='+item.ywbh)
                if(!cf.isPass){
                    this.$loading.hide()
                    let str = cf.mesg.split('-')
                    this.$message.error(`该房屋已被${str[0]}发起网签业务:${str[1]}`)
                    return false
                }
               
                this.$loading.show()
                let infoObj = await this.$api.queryDetailData({ywbh:item.ywbh})
                //是否在卖方名下
                // let obj = {ywbh:item.ywbh,validateSeller:{grqch:infoObj.jd_gr[0].grqch,zjhm:infoObj.jd_gr[0].zjhm,hdjdydm:infoObj.jd_f.zhlist[0].hlist[0].hdjdydm},validateBuyer:null}
                // let mfmx = await this.$http.post('/validate/validate/house/change',obj)
                // if(!mfmx.isPass){
                //     this.$message.error(mfmx.mesg)
                //     this.$loading.hide()
                //     return false
                // }
                //校验是否存在限制情况
                let validateObj = {
                    hdjdydm:'',
                    grqch:"",
                    zjhm:'',
                    bdcqzh:'',
                }
                infoObj.jd_gr.forEach(item=>{
                    if(item.qllb=='所有权'){
                        validateObj.grqch = item.grqch
                        validateObj.zjhm = item.zjhm
                    }
                })
                validateObj.hdjdydm = infoObj.jd_f.zhlist[0].hlist[0].hdjdydm
                validateObj.bdcqzh = infoObj.jd_ql.syq[0].djywzmzshm
                let houseIsAccept = await this.$http.post('/validate/validate/limit/seal',{...validateObj})
                if(!houseIsAccept.validate){
                    this.$message.error(houseIsAccept.result)
                    return false
                }

                this.$loading.show()
                let data = {}
                data.hd = {ywxlxh:'18233'}
                if(infoObj.hd.agentInfo){
                    data.hd.agentInfo = infoObj.hd.agentInfo
                }
                if(infoObj.hd.fzjgqxdm){
                    data.hd.fzjgqxdm = infoObj.hd.fzjgqxdm
                }
                data.ywxh = '15991'
                data.yd_gr  =  infoObj.jd_gr
                data.yd_f  =  infoObj.jd_f
                data.yd_ql  =  infoObj.jd_ql
                //20220524  后台要求存关联业务编号
                data.glywbh = item.ywbh
                data.yd_gr.forEach(item=>{
                    if(item.qllb=='所有权'){
                        item.js='出让方'
                        item.grlb = '出让方'
                    }
                    if(item.qllb=='抵押权'){
                        item.js='抵押人'
                        item.grlb = '抵押人'
                    }
                    if(item.qllb=='用益权'){
                        item.js='出租方'
                        item.grlb = '出租方'
                    }
                    if(item.qllb=='限制权'){
                        item.js='被限制方'
                        item.grlb = '被限制方'
                    }
                })
                data.zjr = infoObj.zjr
                data.zjr.forEach(zjr=>{
                    if(zjr.grlb=='法定代理人'){
                       zjr.zjrlb = '已登代理人' 
                    }
                })
                //添加修改 经纪机构下的所有人员都能发起买卖业务
                data.zjr.forEach(zjr=>{
                    if(zjr.grlb=='代理人'){
                       zjr.grqch = this.grInfo.grqch
                       zjr.zjhm = this.grInfo.zjhm
                       zjr.lxdh = this.grInfo.lxdh
                       zjr.dwqch = this.grInfo.dwinfo.dwqch
                       zjr.dwxh = this.grInfo.dwinfo.dwxh
                       zjr.dwxx.dwqch = this.grInfo.dwinfo.dwqch
                       zjr.dwxx.dwxh = this.grInfo.dwinfo.dwxh
                       zjr.dwxx.zjhm = this.grInfo.dwinfo.zjhm
                       zjr.dwxx.zjlb = this.grInfo.dwinfo.zjlb
                    }
                })
                this.$api.saveData(data).then(async res=>{
                    this.$loading.show()
                    this.$router.push({path:'/fwmm_xq',query:{ywbh:res,ywxh:'15991'}})
                })
            },
            //存量房买卖加抵押申请
            async clfmmdyShenQing(item){
                this.$loading.show()
                
                //查询是否有有抵押或者查封
                // let validate = await this.$bit.cqvalidateHouse(2,'',item.ywbh)
                // if(!validate.isPass){
                //     this.$loading.hide()
                //     this.$message.error(validate.mesg)
                //     return false
                // }

                //校验业务是否进行过买卖业务
                let cf =  await this.$http.get('/validate/validate/repeat/contract?ywbh='+item.ywbh)
                if(!cf.isPass){
                    this.$loading.hide()
                    let str = cf.mesg.split('-')
                    this.$message.error(`该房屋已被${str[0]}发起网签业务:${str[1]}`)
                    return false
                }

                this.$loading.show()
                let infoObj = await this.$api.queryDetailData({ywbh:item.ywbh})
                //校验是否在卖方名下
                // let obj = {ywbh:item.ywbh,validateSeller:{grqch:infoObj.jd_gr[0].grqch,zjhm:infoObj.jd_gr[0].zjhm,hdjdydm:infoObj.jd_f.zhlist[0].hlist[0].hdjdydm},validateBuyer:null}
                // let mfmx = await this.$http.post('/validate/validate/house/change',obj)
                // if(!mfmx.isPass){
                //     this.$message.error(mfmx.mesg)
                //     this.$loading.hide()
                //     return false
                // }

                let validateObj = {
                    hdjdydm:'',
                    grqch:"",
                    zjhm:'',
                    bdcqzh:'',
                }
                infoObj.jd_gr.forEach(item=>{
                    if(item.qllb=='所有权'){
                        validateObj.grqch = item.grqch
                        validateObj.zjhm = item.zjhm
                    }
                })
                validateObj.hdjdydm = infoObj.jd_f.zhlist[0].hlist[0].hdjdydm
                validateObj.bdcqzh = infoObj.jd_ql.syq[0].djywzmzshm
                let houseIsAccept = await this.$http.post('/validate/validate/limit/seal',{...validateObj})
                if(!houseIsAccept.validate){
                    this.$message.error(houseIsAccept.result)
                    return false
                }
                this.$loading.show()
                let data = {}
                data.hd = {
                    ywxlxh:'17789'
                }
                if(infoObj.hd.agentInfo){
                    data.hd.agentInfo = infoObj.hd.agentInfo
                 
                }
                if(infoObj.hd.fzjgqxdm){
                    data.hd.fzjgqxdm = infoObj.hd.fzjgqxdm
                }
                data.ywxh = '17869'
                data.yd_gr  = infoObj.jd_gr
            
                data.yd_f  =  infoObj.jd_f
                data.yd_ql  =  infoObj.jd_ql
                data.glywbh = item.ywbh
                data.yd_gr.forEach(item=>{
                    if(item.qllb=='所有权'){
                        item.js='出让方'
                        item.grlb = '出让方'
                    }
                    if(item.qllb=='抵押权'){
                        item.js='抵押人'
                        item.grlb = '抵押人'
                    }
                    if(item.qllb=='用益权'){
                        item.js='出租方'
                        item.grlb = '出租方'
                    }
                    if(item.qllb=='限制权'){
                        item.js='被限制方'
                        item.grlb = '被限制方'
                    }
                })
                data.zjr = infoObj.zjr
                data.zjr.forEach(zjr=>{
                    if(zjr.grlb=='法定代理人'){
                       zjr.zjrlb = '已登代理人' 
                    }
                })
                //添加修改 经纪机构下的所有人员都能发起买卖业务 上级经纪企业也可以发起下级经纪企业的业务
                data.zjr.forEach(zjr=>{
                    if(zjr.grlb=='代理人'){
                       zjr.grqch = this.grInfo.grqch
                       zjr.zjhm = this.grInfo.zjhm
                       zjr.lxdh = this.grInfo.lxdh
                       zjr.dwqch = this.grInfo.dwinfo.dwqch
                       zjr.dwxh = this.grInfo.dwinfo.dwxh
                       zjr.dwxx.dwqch = this.grInfo.dwinfo.dwqch
                       zjr.dwxx.dwxh = this.grInfo.dwinfo.dwxh
                       zjr.dwxx.zjhm = this.grInfo.dwinfo.zjhm
                       zjr.dwxx.zjlb = this.grInfo.dwinfo.zjlb
                    }
                })
                this.$api.saveData(data).then(async res=>{
                    this.$loading.show()
                    this.$router.push({path:'/fwmm_xq',query:{ywbh:res,ywxh:'17869'}})
                })
            },
            async wqbiangeng(item){
                //校验是否发起了变更
                let bgyw = await this.$http.get('/validate/validate/can/delete?type=change&removeYwbh='+item.ywbh)
                if(bgyw&&!bgyw.isPass){
                    this.$message.error(`该买卖业务已发起了变更业务`)
                    return false
                }
                //查询是否有抵押业务
                let res =  await this.$http.post('/query/have/mortgage',[item.ywbh])
                //查询房屋是否查封是否抵押
                let validate = await this.$bit.cqvalidateHouse(4,'',item.ywbh)
                
                if(res.haveMortgage!=true&&validate.isPass){
                    let maimai =  await this.$api.queryDetailData({ywbh:item.ywbh})
                    //需要由同一个人或者单位管理员来发起
                    if(this.isChongQing&&!peopleInfo(maimai,this.grInfo)){
                        this.$message.error('需要由买卖业务经纪人来发起，或该单位的管理员发起!')
                        return false
                    }
                    //查询是否还在卖方名下
                    let obj = {ywbh:item.ywbh,validateSeller:{grqch:maimai.yd_gr[0].grqch,zjhm:maimai.yd_gr[0].zjhm,hdjdydm:maimai.yd_f.zhlist[0].hlist[0].hdjdydm},validateBuyer:null}
                    let mfmx = await this.$http.post('/validate/validate/house/change',obj)
                    if(!mfmx.isPass){
                        this.$message.error(mfmx.mesg)
                        return false
                    }

                    let data = {}
                    data.hd = {}
                    data.ssywbh = item.ywbh
                    
                    if(maimai.zjr.length>0&&this.grInfo.dwinfo.dwlb=='有房家庭'){
                        this.$loading.hide()
                        this.$message.error('该业务更正仅能经纪人发起')
                        return false
                    }
                    data.ssywbh = item.ywbh

                    data.ywxh = '80290';
                    data.hd.ywxlxh =  '80280';

                    data.jd_gr  =  maimai.jd_gr
                    data.jd_f  =  maimai.jd_f
                    data.jd_ql  =  maimai.jd_ql
                    
                    data.yd_gr  =  maimai.yd_gr
                    data.yd_f  =  maimai.yd_f
                    data.yd_ql  =  maimai.yd_ql

                    data.zjjg =  maimai.zjjg
                    data.zjr = maimai.zjr
                    if(maimai.hd.agentInfo){
                        data.hd.agentInfo = maimai.hd.agentInfo
                       
                    }
                    if(maimai.hd.fzjgqxdm){
                        data.hd.fzjgqxdm = maimai.hd.fzjgqxdm
                    }
                    this.$api.saveData(data).then(async res=>{
                        await this.$http.get(`/v2/business/copy/ywbh?ywbh=${item.ywbh}&newYwbh=${res}`)
                        await this.$http.get(`/v2/business/copy/annex?oldYwbh=${item.ywbh}&newYwbh=${res}`)
                        this.$loading.show()
                        this.$router.push({path:'/fwmm_clf_bg',query:{ywbh:res,ywxh:80290}})
                    })
                }else{
                    this.$message.error('该业务无法申请变更')
                }
            },
            async wqzhuxiao(item){
                //校验是否已经发起了注销业务
                let zxjy =  await this.$http.get('/validate/validate/repeat/cancel?ywbh='+item.ywbh)
                if(zxjy&&!zxjy.isPass){
                    this.$message.error(`存在在办或办结的注销业务:${zxjy.mesg}`)
                    return false
                }
                //校验是否发起了变更
                let bgyw = await this.$http.get('/validate/validate/can/delete?type=cancellation&removeYwbh='+item.ywbh)
                if(bgyw&&!bgyw.isPass){
                    this.$message.error(`该买卖业务已发起了变更业务:${bgyw.mesg}`)
                    return false
                }
                //判断北海是否过户
                if(this.versionType.indexOf('北海')>=0){
                    let dengbu = await this.$http.get(`/validate/validate/is/complete?ywbh=${item.ywbh}`)
                    if(dengbu&&!dengbu.isPass){
                        this.$message.error(dengbu.mesg)
                        return false
                    }
                }
                
                
                //第一个校验是否有抵押业务
                //第二个校验是否有 过户
                this.$loading.show()
                let res = []
                if(this.isChongQing){
                    res =  await this.$http.all([this.$http.post('/query/have/mortgage',[item.ywbh]),
                                                this.$http.post('/validate/validate/house/byType',{ywbh:item.ywbh,type:'买卖业务'})
                                            ])
                }
                 
                if(!this.isChongQing||(res[0]&&res[0][0].haveMortgage!=true&&res[1].result)){
                    let data = {}
                    data.hd = {}
                    data.ssywbh = item.ywbh
                    data.hd.ywxlxh = 16311
                    data.ywxh ='16316'
                    let maimai =  await this.$api.queryDetailData({ywbh:item.ywbh})

                    //判断北海经纪企业是否完成
                    //判断北海是否过户 经纪企业需要判断是否授权完毕
                    if(this.versionType.indexOf('北海')>=0&&this.grInfo.dwinfo.dwlb=='经纪企业'){
                        let shouquan = await this.$http.post('/v2/business/queryZxywMmsfsqData',{ywbh:'',mmywbh:item.ywbh})
                        if(JSON.stringify(shouquan)=='{}'){
                            await this.$http.post('/v2/business/saveZxywMmsfsqData',{ywxh:'15796',mmywbh:item.ywbh})
                            this.$confirm(`需要买卖双方授权同意,是否分享二维码？`,[
                                {text:'取消',onPress:async ()=>{}},
                                {text:'确定',onPress:async ()=>{
                                    let shareConfig1={
                                        config1: '业务类型:',
                                        config2: '买卖注销业务授权',
                                        config11: '业务编号:',
                                        config22: item.ywbh,
                                        config3: `请买卖双方使用${this.$bit.setAppName('APP应用')}扫描此二维码`,
                                    }
                                    this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${item.ywbh}&ywxh=${item.hddyxh}&zhuxiao=zhuxiao`)
                                }},
                            ])
                            return false
                        }else{
                            let grArr = []
                            let shouquangr = JSON.parse(shouquan.sqinfo.ycsjz) 
                            let shouquanzjhm = []
                            let sfjdty = false
                            let sfydty = false
                            shouquangr.forEach(item=>{
                                if(shouquanzjhm.indexOf(item.zjhm)<0){shouquanzjhm.push(item.zjhm)}
                            })
                            maimai.jd_gr.forEach(item=>{
                                if(item.qllb=='所有权'){
                                    if(shouquanzjhm.indexOf(item.zjhm)>=0){
                                        sfjdty = true
                                    }
                                }
                            })
                            maimai.yd_gr.forEach(item=>{
                                if(item.qllb=='所有权'){
                                    if(shouquanzjhm.indexOf(item.zjhm)>=0){
                                        sfydty = true
                                    }
                                }
                            })
                            if(!sfjdty||!sfydty){
                                this.$confirm(`需要买卖双方授权同意,是否分享二维码？`,[
                                    {text:'取消',onPress:async ()=>{}},
                                    {text:'确定',onPress:async ()=>{
                                        let shareConfig1={
                                            config1: '业务类型:',
                                            config2: '买卖注销业务授权',
                                            config11: '业务编号:',
                                            config22: item.ywbh,
                                            config3: `请买卖双方使用${this.$bit.setAppName('APP应用')}扫描此二维码`,
                                        }
                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${item.ywbh}&ywxh=${item.hddyxh}&zhuxiao=zhuxiao`)
                                    }},
                                ])
                                return false
                            }
                            
                        }
                    }
                    //需要由同一个人或者单位管理员来发起
                    if(this.isChongQing&&!peopleInfo(maimai,this.grInfo)){
                        this.$message.error('需要由买卖业务经纪人来发起，或该单位的管理员发起!')
                        return false
                    }
                    if(this.isChongQing){
                        //添加校验 解除-发起时->房源核验卖方名下或回备库数据校验非买方名下可发起
                        let obj = {ywbh:item.ywbh,
                                validateSeller:{grqch:maimai.yd_gr[0].grqch,zjhm:maimai.yd_gr[0].zjhm,hdjdydm:maimai.yd_f.zhlist[0].hlist[0].hdjdydm},
                                validateBuyer:{grqch:maimai.jd_gr[0].grqch,zjhm:maimai.jd_gr[0].zjhm,hdjdydm:maimai.yd_f.zhlist[0].hlist[0].hdjdydm}}
                        let mfhbmx = await this.$http.post('/validate/validate/house/change',obj)
                        if(!mfhbmx.isPass){
                            this.$message.error(mfhbmx.mesg)
                            return false
                        }
                    }
                    
                    let zjjgywbh =  ''
                    if(maimai.zjjg&&maimai.zjjg.zjjgywbh){
                        zjjgywbh = maimai.zjjg.zjjgywbh
                    }
                    try{
                        data.hd.clfzjjgYhkhJdZjhm =maimai.hd.clfzjjgYhkhJdZjhm
                        data.hd.clfzjjgYhkhYdZjhm =maimai.hd.clfzjjgYhkhYdZjhm 
                        data.hd.clfzjjgYhkhJdLianHangHao = maimai.hd.clfzjjgYhkhJdLianHangHao
                        data.hd.clfzjjgYhkhYdLianHangHao = maimai.hd.clfzjjgYhkhYdLianHangHao

                         data.hd.clfzjjgYhkhYdHm =maimai.hd.clfzjjgYhkhYdHm 
                        data.hd.clfzjjgYhkhYdYhmc = maimai.hd.clfzjjgYhkhYdYhmc 
                        data.hd.clfzjjgYhkhYdYhkh = maimai.hd.clfzjjgYhkhYdYhkh 

                        data.hd.clfzjjgYhkhJdHm = maimai.hd.clfzjjgYhkhJdHm ,
                        data.hd.clfzjjgYhkhJdYhmc = maimai.hd.clfzjjgYhkhJdYhmc 
                        data.hd.clfzjjgYhkhJdYhkh = maimai.hd.clfzjjgYhkhJdYhkh 

                        data.hd.zjjgydjkrq = maimai.hd.zjjgydjkrq 

                        data.hd.zjjgcqddyjy = maimai.hd.zjjgcqddyjy 
                        data.hd.zjjgcqyhkyh = maimai.hd.zjjgcqyhkyh? maimai.hd.zjjgcqyhkyh:''
                        data.hd.zjjgcqyhkyhzh = maimai.hd.zjjgcqyhkyhzh ? maimai.hd.zjjgcqyhkyhzh:''
                    }catch{}
                   
                    data.jd_gr  =  maimai.jd_gr
                    data.jd_f  =  maimai.jd_f
                    data.jd_ql  =  maimai.jd_ql
                    data.yd_gr  =  maimai.yd_gr
                    data.yd_f  =  maimai.yd_f
                    data.yd_ql  =  maimai.yd_ql
                    data.zjjg =  maimai.zjjg
                    //data.zjr = maimai.zjr
                    data.zjr = []
                    data.jd_gr = data.jd_gr.filter(item=>{
                        return item.js.indexOf('代理')<0&&item.grlb.indexOf('代理')<0
                    })
                    data.yd_gr = data.yd_gr.filter(item=>{
                        return item.js.indexOf('代理')<0&&item.grlb.indexOf('代理')<0
                    })
                    
                    if(this.versionType.indexOf('北海')>=0){
                        maimai.zjr.forEach(item=>{
                            if(item.dwxx.dwlb == '有房家庭' ){
                                data.zjr.push(item)
                            }
                        })
                        if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                            data.jd_gr = data.jd_gr.filter(item=>{
                                return item.grlb.indexOf('代理')<0
                            })
                            data.yd_gr = data.yd_gr.filter(item=>{
                                return item.grlb.indexOf('代理')<0
                            })
                        }
                       
                    }
                    if(this.versionType.indexOf('北海')>=0&&this.grInfo.dwinfo.dwlb=='有房单位'){
                        data.jd_gr = data.jd_gr.filter(item=>{
                            return item.grlb.indexOf('代理')<0
                        })
                        data.yd_gr = data.yd_gr.filter(item=>{
                            return item.grlb.indexOf('代理')<0
                        })
                        let isType = ''
                        data.jd_gr.forEach(jd=>{
                            if(jd.zjhm == this.grInfo.dwinfo.zjhm){
                                isType = 'jd'
                            }
                        })
                        data.yd_gr.forEach(yd=>{
                            if(yd.zjhm == this.grInfo.dwinfo.zjhm){
                                isType = 'yd'
                            }
                        })
                        let dlr = {
                            grlb:'',
                            grqch: this.grInfo.grqch,
                            zjhm: this.grInfo.zjhm,
                            js:'',
                            zjlb:this.grInfo.zjlb,
                            lxdh:this.grInfo.lxdh

                        }
                        if(isType == 'jd'){
                            dlr.js = '受让方受托代理'
                            dlr.grlb = '受让方受托代理'
                            data.jd_gr.push(dlr)
                            
                        }
                        if(isType == 'yd'){
                            dlr.js = '出让方受托代理'
                            dlr.grlb = '出让方受托代理'
                            data.yd_gr.push(dlr)
                        }
                    }
                    if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                        data.zjr.push(
                            {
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
                                sfyd:'',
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
						)
                    }
                    if(maimai.hd.agentInfo){
                        data.hd.agentInfo = maimai.hd.agentInfo
                      
                    }
                    if(maimai.hd.fzjgqxdm){
                        data.hd.fzjgqxdm = maimai.hd.fzjgqxdm
                    }
                    this.$loading.show()
                    this.$api.saveData(data).then(async res=>{
                        this.$loading.show()
                        if(zjjgywbh!=''&&zjjgywbh!=null&&zjjgywbh!=undefined){
                            let zjjgzxywbh = await this.zjjgzhuxiao(zjjgywbh)
                            this.$api.queryhtpage({ ywbh:zjjgzxywbh})
                            await this.$http.post('/v2/business/save/pre/store',[{ywbh:res,type:'存量房网签注销',name:'clfzjjgzxywbh',data:zjjgzxywbh,sm:'存量房网签注销',}])
                        }
                        if(this.versionType.indexOf('重庆')>=0||this.versionType.indexOf('延安')>=0||this.versionType.indexOf('体验区')>=0||this.versionType.indexOf('连云港')>=0){
                            this.$router.push({path:'/fwmm_xq',query:{ywbh:res,ywxh:16316}})
                        }else{
                            if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                                this.$router.push({path:'/detail_zjr',query:{ywbh:res,ywxh:16316}})
                            }else{
                                this.$router.push({path:'/detail_clf',query:{ywbh:res,ywxh:16316}})
                            }
                           
                        }
                       
                    })
                }else{
                    this.$loading.hide()
                    this.$message.error('该业务无法申请注销,原因为:'+res[1].tips+'或已经生成抵押业务')
                }
            },
            wqzxts(item){
                let obj = item
                if(this.versionType.indexOf('北海')>=0){
                    this.$confirm(`温馨提示：（1）解除买卖合同的同时将一并申请买卖合同网签备案撤销;（2）如您已选择资金监管，解除买卖合同的同时将一并申请资金监管撤销！`,[
                        {text:'取消',onPress:async ()=>{}},
                        {text:'确定',onPress:async ()=>{
                            this.wqzhuxiao(obj)
                        }},
                    ])
                }else{
                    this.$confirm(`温馨提示：如您已选择资金监管，买卖合同解除的同时将一并解除资金监管!`,[
                        {text:'取消',onPress:async ()=>{}},
                        {text:'确定',onPress:async ()=>{
                            this.wqzhuxiao(obj)
                        }},
                    ])
                }
                
                
            },
            //同步生成资金监管注销业务 不需要等待注销业务生成完毕  只需要调用到生成就可以
            zjjgzhuxiao(zjjgywbh){
                //使用资金监管业务编号生成资金监管业务注销
                return new Promise(resolve=>{
                    this.$api.queryDetailData({ywbh:zjjgywbh}).then(zjjg=>{
                        let datat = {}
                        datat.hd = {}
                        datat.ssywbh = zjjgywbh
                        datat.hd.ywxlxh = 80092
                        datat.ywxh ='80093'
                        try{
                            datat.hd.clfzjjgYhkhJdZjhm =zjjg.hd.clfzjjgYhkhJdZjhm
                            datat.hd.clfzjjgYhkhYdZjhm =zjjg.hd.clfzjjgYhkhYdZjhm 
                            datat.hd.clfzjjgYhkhJdLianHangHao = zjjg.hd.clfzjjgYhkhJdLianHangHao
                            datat.hd.clfzjjgYhkhYdLianHangHao = zjjg.hd.clfzjjgYhkhYdLianHangHao

                            datat.hd.clfzjjgYhkhYdHm =zjjg.hd.clfzjjgYhkhYdHm 
                            datat.hd.clfzjjgYhkhYdYhmc = zjjg.hd.clfzjjgYhkhYdYhmc 
                            datat.hd.clfzjjgYhkhYdYhkh = zjjg.hd.clfzjjgYhkhYdYhkh 

                            datat.hd.clfzjjgYhkhJdHm = zjjg.hd.clfzjjgYhkhJdHm ,
                            datat.hd.clfzjjgYhkhJdYhmc = zjjg.hd.clfzjjgYhkhJdYhmc 
                            datat.hd.clfzjjgYhkhJdYhkh = zjjg.hd.clfzjjgYhkhJdYhkh 

                            datat.hd.zjjgydjkrq = zjjg.hd.zjjgydjkrq 

                            datat.hd.zjjgcqddyjy = zjjg.hd.zjjgcqddyjy 
                            datat.hd.zjjgcqyhkyh = zjjg.hd.zjjgcqyhkyh? zjjg.hd.zjjgcqyhkyh:''
                            datat.hd.zjjgcqyhkyhzh = zjjg.hd.zjjgcqyhkyhzh ? zjjg.hd.zjjgcqyhkyhzh:''

                            if(zjjg.hd.agentInfo ){
                                datat.hd.agentInfo = zjjg.hd.agentInfo 
                            }
                            if(zjjg.hd.fzjgqxdm ){
                                datat.hd.fzjgqxdm = zjjg.hd.fzjgqxdm 
                            }
                        }catch{

                        }
                        datat.jd_gr  =  zjjg.jd_gr
                        datat.jd_f  =  zjjg.jd_f
                        datat.jd_ql  =  zjjg.jd_ql
                        datat.yd_gr  =  zjjg.yd_gr
                        datat.yd_f  =  zjjg.yd_f
                        datat.yd_ql  =  zjjg.yd_ql
                        datat.zjjg =  zjjg.zjjg
                        datat.zjr = zjjg.zjr
                        this.$api.saveData(datat).then(res=>{
                            resolve(res)
                        })
                        
                    })
                })
               
            },
		    detail(item){
                this.$router.push({path:'fwwt_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
            detail2(item){
                if(this.versionType.indexOf('重庆')>=0||this.versionType.indexOf('延安')>=0||this.versionType.indexOf('连云港')>=0){
                    if(item.sjywmc.indexOf('更内容')>=0){
                        this.$router.push({path:'fwmm_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
                    }else{
                        this.$router.push({path:'fwmm_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
                    }
                }else{
                    this.$router.push({path:'detail_clf',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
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
    padding-bottom:60px ;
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
</style>
