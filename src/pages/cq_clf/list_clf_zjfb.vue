<template>
	<div class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search'  ref='search'>
                <div class="r">
                    <bit-input v-model='query' placeholder="请输入业务编号/坐落/卖方姓名/买方姓名查询" class="search-input"  auto-grow  ></bit-input>
                    <v-btn @click='searchClickFn' class="mb-1 ml-2 mt-1" color="primary">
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
                    <span style="width: 0 !important;"></span>
                    <v-btn @click='detail(item)' v-if='zt==0' class="ml-1 l0"  color="primary" >
                        详情
                    </v-btn>
                    <v-btn @click="fbshenqing(item)"  v-if='zt==0'  class="ml-1 l0"  color="primary" >
                        房源发布
                    </v-btn>
                    
                    <v-btn @click='detail2(item)' v-if='zt==1' class="ml-1 l0"  color="primary" >
                        详情
                    </v-btn>
                    <v-btn @click="fbbiangeng(item)" v-if='zt==1'    class="ml-1 l0"  color="primary" >
                        房源发布变更
                    </v-btn>
                    <v-btn @click="fbshenqing(item)"  v-if='zt==1'  class="ml-1 l0"  color="primary" >
                        解除房源发布及委托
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
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务创建时间" v-model="item.cjsj2" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="成交价格" v-model="item.cjjg" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="当前步骤" v-model="item.hdmc" disabled></bit-input>
						</v-col>
                      
                    </v-row>
                </v-card-text>
                <v-card-actions class="d-flex justify-space-around">
                    <v-btn @click='detail(item)' v-if='zt==0'   color="primary" >委托详情</v-btn>
                    <v-btn @click="fbshenqing(item)"  v-if='zt==0' :disabled="item.hdmc=='申请'"   color="primary" >房源发布</v-btn>
                    
                    <v-btn @click='detail2(item)' v-if='zt==1'   color="primary" >详情</v-btn>
                    <v-btn @click="fbbiangeng(item)" v-if='zt==1&&ywxh!=80044'      color="primary" >房源发布变更</v-btn>
                    <v-btn @click="zhuxiao(item)"  v-if='zt==1&&ywxh!=80130'  color="primary" >房源发布解除</v-btn>
                    
				</v-card-actions>
            </v-card>
        </div>
        <!-- //底部切换栏 -->
	    <v-bottom-navigation v-if='ywxh!=80044&&ywxh!=80130&&ywxh!=80033'  v-model="zt" @change="searchDataFn()" fixed color="blue lighten-1">
            <v-btn>
                <span>进行中</span>
                <v-icon>mdi-clipboard-arrow-right</v-icon>
            </v-btn>
            <v-btn>
                <span>已完成</span>
                <v-icon>mdi-clipboard-check</v-icon>
            </v-btn>
		</v-bottom-navigation>
	  

       
        <div class='button-area'>
            <v-btn   @click='zjfb'   class="ml-1 l0"  color="primary" >
                房源发布新建
            </v-btn>
        </div>
	</div>
</template>

<script>
import { peopleInfo,addzjr } from './commonFn.js';
	export default {
        name:'list_clf_zjfb',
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
            headerswq:[
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '成交价格', align: 'center', value: 'cjjg' },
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
            lsShow:false,
            showLIstMore:false,
            query:'',
            ywxh:0,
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
            if(this.ywxh==80042||this.ywxh==80110||this.ywxh==80033){
                this.zt=1
            }
            
		    this.searchDataFn()
		},
        async mounted(){
           
            this.$refs.resultRef.style.height = `calc(100% - ${120}px)`
            this.$refs.scroll.style.height = `calc(100% - ${120}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		
		methods: {
            zjfb(){

            },
            //搜索点击方法
            searchClickFn(){
                this.$loading.show()
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQWeituoList',{... this.pageInfo,query:this.query,non:'true'}).then(res=>{
                        this.listData = res.rows
                        if(res.rows.length<20){
                            this.showLIstMore = true
                        }
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQFyfbList',{... this.pageInfo,query:this.query}).then(res=>{
                        this.listData = res.rows
                        if(res.rows.length<20){
                            this.showLIstMore = true
                        }
                    })
                }
            },
            searchDataFn(){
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
                this.$loading.show()
                this.showLIstMore = false
                this.listData = []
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
                    if(this.zt==0){
                        url='/bms/search/pageQueryCQWeituoList'
                    }else if(this.zt==1){
                        url='/bms/search/pageQueryCQFyfbList'
                    }
					this.$http.post(url,{...this.pageInfo,non:'true'}).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.rows.length<20){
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
                if(this.zt==0){
                    this.$http.post('/bms/search/pageQueryCQWeituoList',{... this.pageInfo,non:'true'}).then(res=>{
                        this.listData = res.rows
                        if(res.rows.length<20){
                            this.showLIstMore = true
                        }
                    })
                }else if(this.zt==1){
                    this.$http.post('/bms/search/pageQueryCQFyfbList',{... this.pageInfo}).then(res=>{
                        this.listData = res.rows
                        if(res.rows.length<20){
                            this.showLIstMore = true
                        }
                    })
                }
			},
            async fbshenqing(item){
                //判断房源委托是否注销
                let sfzx = await this.$http.get('/validate/validate/business/caceled?ywbh='+item.ywbh)
                if(sfzx&&!sfzx.isPass){
                    this.$message.error(`${sfzx.mesg}`)
                    return false
                }
                //判断同一个人是否发起过多个房源发布业务
                let string = `ywbh=${item.ywbh}&name=${this.grInfo.grqch}&idCard=${this.grInfo.zjhm}&dwlb=${this.grInfo.dwinfo.dwlb}`
                let sfcffb = await this.$http.get('/validate/validate/repeat/publish?'+string)
                if(sfcffb&&!sfcffb.isPass){
                    this.$message.error(`存在已经发起的房源发布业务:${sfcffb.mesg}`)
                    return false
                }

				this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
                let weituoyc = await this.$http.get(`/v2/business/get/pre/store?ywbh=${item.ywbh}&sm=房源委托`)
                 //添加校验 同单位下只能发起一笔业务
                let delegation = {djdydm:weituo.jd_f.zhlist[0].hlist[0].hdjdydm, dwqch:this.grInfo.dwinfo.dwqch,type:'发布'}
                let ywjy = await this.$http.post('/validate/validate/delegation/publish',delegation)
                if(ywjy&&!ywjy.isPass){
                    this.$message.error(`${ywjy.mesg}`)
                    return false
                }
                let jiaoyan = [{bdcqzh:weituo.jd_ql.syq[0].djywzmzshm,bdcdyh:weituo.jd_f.zhlist[0].hlist[0].hdjdydm,fbm:''}]
                 //先判断是否有房源发布业务
                let fwxx = await this.$http.post(`/validate/validate/publish/is/only`,jiaoyan)
                if(!fwxx.isPass){
                    this.$loading.hide()
                    this.$message.error(`存在在办或办结的房源发布业务:${fwxx.mesg}`)
                    return false
                }
				let data = {hd:{}}
                if(weituo.hd.agentInfo){
                    data.hd.agentInfo = weituo.hd.agentInfo
                }
                if(weituo.hd.fzjgqxdm){
                    data.hd.fzjgqxdm = weituo.hd.fzjgqxdm
                }
				data.ywxh = '80033';
                data.hd.ywxlxh =  '80032';
				data.ssywbh = item.ywbh
				data.jd_gr  =  weituo.jd_gr.filter(item=>{return item.qllb=='所有权'})
                data.jd_f  =  weituo.jd_f
                data.jd_ql  =  weituo.jd_ql
				data.zjjg   =    weituo.zjjg
				data.zjr = weituo.zjr
                data.zjr = data.zjr.filter(item=>{return item.grlb!='代理人'})
                await addzjr(data,this.grInfo)
				this.$loading.show()
				this.$api.saveData(data).then(async res=>{
					//房源发布的梯户比例 上次交易 
					let hunacundata = this.huancun(weituoyc)
					hunacundata.forEach(data=>{data.ywbh = res})
					this.$loading.show()
					await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
					this.$loading.show()
					this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
				})
            },
              //缓存数据保存
			huancun(item){
				let ywdy = ''
                let ywcf = ''
                item.forEach(item=>{
                    if(item.name=='wt_ywcf'){
                        ywcf = item.data
                    }
                    if(item.name=='wt_ywdy'){
                        ywdy = item.data
                    }
                })
				let key = ['fb_scjy','fb_thbi','fb_cqnx','fb_xqmc','fb_ywdy','fb_ywcf','fb_fwjzzt']
				let huancunArr = []
				key.forEach(key=>{
					let obj = {
						ywbh:'',
						type:'房源发布',
						name:key,
						data:'',
						id:'',
						sm:"房源发布",
					}
                    if(key=='fb_ywdy'){
                        obj.data = ywdy
                    }
                    if(key=='fb_ywcf'){
                        obj.data = ywcf
                    }
                    if(key=='fb_fwjzzt'){
                        obj.sm = "房屋居住状态"
                    }
					huancunArr.push(obj)
				})
				return huancunArr
			},
			async zhuxiao(item){
                this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
                //需要由同一个人或者单位管理员来发起
                if(this.isChongQing&&!peopleInfo(weituo,this.grInfo)&&this.grInfo.dwinfo.dwlb!='有房家庭'){
                    this.$message.error('需要由发布业务经纪人来发起，或该单位的管理员发起!')
                    this.$loading.hide()
                    return false
                }
				let data = {}
				data.hd = {}
                if(weituo.hd.agentInfo){
                    data.hd.agentInfo = weituo.hd.agentInfo
                }
                if(weituo.hd.fzjgqxdm){
                    data.hd.fzjgqxdm = weituo.hd.fzjgqxdm
                }
				data.ywxh = '80044';
                data.hd.ywxlxh =  '80043';
              
				data.ssywbh = item.ywbh
				data.jd_gr  =  weituo.jd_gr
                data.jd_f  =  weituo.jd_f
                data.jd_ql  =  weituo.jd_ql
				data.zjjg   =    weituo.zjjg
				data.zjr = weituo.zjr
				this.$loading.show()
				this.$api.saveData(data).then(async res=>{
                    this.$loading.show()
                    if(this.grInfo.dwinfo.dwlb!='有房家庭'){
                        await this.$http.get(`v2/business/copy/ywbh?ywbh=${item.ywbh}&newYwbh=${res}`)
                        this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:'80044'}})
                    }else{
                        this.$api.submitData({ hdxh:'80044', ywbh: res, yijian: "同意" }).then(res=>{
                            this.$loading.hide();
                            this.$message.success("发布注销成功!");
                            this.$bit.router.replace("/index");
                        })
                    }
					
				})
              
            },
            async fbbiangeng(item){
                //判断房源委托是否注销
                let sfzx = await this.$http.get('/validate/validate/business/caceled?ywbh='+item.ywbh)
                if(sfzx&&!sfzx.isPass){
                    this.$message.error(`${sfzx.mesg}`)
                    return false
                }
                this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
                //需要由同一个人或者单位管理员来发起
                if(this.isChongQing&&!peopleInfo(weituo,this.grInfo)&&this.grInfo.dwinfo.dwlb!='有房家庭'){
                    this.$message.error('需要由发布业务经纪人来发起，或该单位的管理员发起!')
                    this.$loading.hide()
                    return false
                }
                let delegation = {ywbh:item.ywbh,djdydm:weituo.jd_f.zhlist[0].hlist[0].hdjdydm, dwqch:this.grInfo.dwinfo.dwqch,type:'发布变更'}
                //添加校验
                let ywjy = await this.$http.post('/validate/validate/delegation/publish',delegation)
                if(ywjy&&!ywjy.isPass){
                    this.$message.error(`${ywjy.mesg}`)
                    return false
                }
				let data = {}
				data.hd = {}
                if(weituo.hd.agentInfo){
                    data.hd.agentInfo = weituo.hd.agentInfo
                }
                if(weituo.hd.fzjgqxdm){
                    data.hd.fzjgqxdm = weituo.hd.fzjgqxdm
                }
                data.hd.ywxlxh =  '80120'
				data.ywxh = '80130'
				data.ssywbh = item.ywbh
				data.jd_gr  =  weituo.jd_gr
                data.jd_f  =  weituo.jd_f
                data.jd_ql  =  weituo.jd_ql
				data.zjjg   =    weituo.zjjg
				data.zjr = weituo.zjr
				this.$loading.show()
				this.$api.saveData(data).then(async res=>{
                    this.$http.get(`v2/business/copy/ywbh?ywbh=${item.ywbh}&newYwbh=${res}`)
                    await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:res,optType:'add',yjnr:2})
					this.$loading.show()
                     this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:80130}})
                    
				})  
            },
		    detail(item){
                this.$router.push({path:'fwwt_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
            },
            detail2(item){
                this.$router.push({path:'fwfb_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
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
