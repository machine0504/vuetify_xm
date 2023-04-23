<template>
	<div ref='content' class='yewu-box'>
        <div class="search-area" ref="searchRef">
             <div class='search-div'  ref='search'>
                <div class="r">
                <bit-input class="search-input"  required v-model="searchData.grqch" auto-grow label="卖方姓名" placeholder="请输入全称"></bit-input>
				<bit-input class="search-input"  required v-model="searchData.zjhm" auto-grow label="卖方证件号码" placeholder="请输入身份证号码"></bit-input>
                <bit-input v-model='query'  class="search-input" placeholder="请输入业务编号/坐落/卖方姓名/买方姓名查询"  auto-grow  ></bit-input>
                    <v-btn @click="searchFn" class="mb-1 ml-2 mt-1" color="primary">
                        <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                        搜索
                    </v-btn>
                    <v-btn style='margin-left:5px'  color="primary" @click="searchFndata"><v-icon size="18">mdi-refresh</v-icon>
                        <span style="line-height: 20px;">刷新</span>
				    </v-btn>
                </div>    
            </div>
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
							<bit-input auto-grow label="委托开始时间" v-model="item.qlqsrq" disabled></bit-input>
						</v-col>
                         <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="委托结束时间" v-model="item.qljsrqshow" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="卖方姓名" v-model="item.grqch" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="卖方联系电话" v-model="item.lxdh" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="委托机构" v-model="item.wtjg" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="当前步骤" v-model="item.hdmc2" disabled></bit-input>
						</v-col>
                        <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="房源是否发布" v-model="item.fyfb2" disabled></bit-input>
						</v-col>
                    </v-row>
                </v-card-text>
                <v-card-actions :class="{'justify-space-around':isPC}" class="d-flex  huanhang">
                    <v-btn  @click='detail(item)'    style='margin-top:10px;margin-left:10px'  color="primary" >详情</v-btn>
                    <v-btn  @click="biangeng(item)" style='margin-top:10px'  :disabled="item.hdmc=='申请'"  color="primary" >房源委托变更</v-btn>
                    <v-btn  @click="zhuxiaoshenqing(item)"  style='margin-top:10px' :disabled="item.hdmc=='申请'" color="primary" >房源委托解除</v-btn>
                    <v-btn  @click="fabu(item)" :disabled="item.hdmc=='申请'||item.fyfb2=='是'" style='margin-top:10px'  color="primary" >房源发布</v-btn>
                    <v-btn  @click="applyjjht(item)" :disabled="item.hdmc=='申请'" style='margin-top:10px;'  color="primary" >经纪合同新建</v-btn>
                    
				</v-card-actions>
            </v-card>
        </div>
	    <div class='button-area'>
            <v-btn   @click='shenqingwt'   class="ml-1 l0"  color="primary" >
                房源委托新建
            </v-btn>
        </div>
	</div>
</template>

<script>
import { peopleInfo,addzjr } from './commonFn.js';
	export default {
        name:'list_clf_zjwt',
		components: {
		    
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			ywbh: "",
			zt: 0,
			listData: [],
            isPC :this.$bit.deviceType=='PC',
	       
			headers:[
                { text: '业务编号 ', align: 'center', value: 'ywbh' },
                { text: '业务创建时间', align: 'center', value: 'cjsj' },
                { text: '房屋坐落', align: 'center', value: 'zl' },
                { text: '成交价格', align: 'center', value: 'cjjg' },
                { text: '委托开始日期', align: 'center', value: 'qlqsrq' },
                { text: '委托结束日期', align: 'center', value: 'qljsrq' },
                { text: '卖方姓名', align: 'center', value: 'grqch' },
                { text: '卖方联系电话', align: 'center', value: 'lxdh' },
                { text: '委托机构', align: 'center', value: 'wtjg' },
                { text: '签署状态', align: 'center', value: 'hdmc' },
                { text: '房源是否发布', align: 'center', value: 'fyfb' },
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
            showstr:'',
            query:'',
            searchData:{},
            }
		},
		async created() {
            let reg = new RegExp('测试','g')
            let chengshi = this.versionType.replace(reg,'') 
            this.showstr = `${chengshi}市房屋买卖合同签订之日止`
		    this.searchFndata()
            
		},
        mounted(){
            let height = this.$refs.content.offsetHeight
            let searchheight = this.$refs.searchRef?this.$refs.searchRef.offsetHeight:0
            this.$refs.scroll.style.height = `${height - 60 - searchheight}px`
        },
		watch: {
			listData: function () {
			    this.listData.forEach(item=>{
                    if(item.qljsrq==''||item.qljsrq==null||item.qljsrq==undefined){
                        item.qljsrqshow = this.showstr
                    }else{
                        item.qljsrqshow = item.qljsrq
                    }
                    
                    if(item.cjsj){
                        let sj  = this.$bit.bitDateFormat(item.cjsj)
                        item.cjsj2 = (sj+'').substring(0,10)
                    }

                    if(item.fyfb&&item.fyfb==true){
                         item.fyfb2='是'
                    }else{
                         item.fyfb2='否'
                    }
                    if(item.ywqzzt){
                        if(item.ywqzzt.qszt!=null&&item.ywqzzt.qszt!=undefined&item.ywqzzt.qszt==false){
                            item.hdmc2 = '签署失败' 
                            return false
                        }
                        if(item.ywqzzt.JF&&item.ywqzzt.JF.qswc==1&&item.ywqzzt.YF&&item.ywqzzt.YF.qswc==1){
                            item.hdmc2 = '双方签署完成' 
                            return false
                        }
                        if(item.ywqzzt.JF&&item.ywqzzt.JF.qswc==1){
                            item.hdmc2 = '甲方签署完成，等待乙方签署'
                            return false
                        }
                        item.hdmc2 = '甲方签署(进行中)'
                    }else{
                        item.hdmc2 = '待签署'
                    }
                    
                    

                })
             
			}
		},
		methods: {
            searchFndata(){
                this.query = ''
                this.listData = []
                this.pageInfo = {
                    currPageNo : 1,
                    pageSize : 20,
                }
                this.searchData = {}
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
					this.$http.post('/bms/search/pageQueryCQWeituoList',{...this.pageInfo,...this.searchData}).then(res=>{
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
                this.$http.post('/bms/search/pageQueryCQWeituoList',{... this.pageInfo,query:this.query,...this.searchData}).then(res=>{
                    this.listData = res.rows
                    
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
			async zhuxiaoshenqing(item){
				this.$loading.show()
                let sfzx = await this.$http.get('/validate/validate/business/caceled?ywbh='+item.ywbh)
                if(sfzx&&!sfzx.isPass){
                    this.$message.error(`${sfzx.mesg}`)
                    return false
                }
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
                //需要由同一个人或者单位管理员来发起
                if(this.isChongQing&&!peopleInfo(weituo,this.grInfo)){
                    this.$message.error('需要由委托业务经纪人来发起，或该单位的管理员发起!')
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
				data.ywxh = '80048';
                if(weituo.hd.ywxlxh==80011){
                 //按时间
                 data.hd.ywxlxh = 801007
                }else if(weituo.hd.ywxlxh==80012){
                  data.hd.ywxlxh = 801010
                }

                if(weituo.hd.ywxlxh==80081){
                 //按时间
                 data.hd.ywxlxh = 801007
                }else if(weituo.hd.ywxlxh==80082){
                  data.hd.ywxlxh = 801010
                }
              
				data.ssywbh = item.ywbh
				data.jd_gr  =  weituo.jd_gr
                data.jd_f  =  weituo.jd_f
                data.jd_ql  =  weituo.jd_ql
				data.zjjg   =    weituo.zjjg
				data.zjr = weituo.zjr
				this.$loading.show()
				this.$api.saveData(data).then(async res=>{
					this.$loading.show()
                    if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                        await this.$api.submitData({ywbh: res,yijian: '同意',ywxh: '80048'})
                        this.$message.success('注销房源委托业务成功')
                    }else{
						this.$http.get(`v2/business/copy/ywbh?ywbh=${item.ywbh}&newYwbh=${res}`)
                        this.$router.push({path:'/fwwt_xq',query:{ywbh:res,ywxh:'80048'}})
                    }
					
				})
            },
            async biangeng(item){
                let sfzx = await this.$http.get('/validate/validate/business/caceled?ywbh='+item.ywbh)
                if(sfzx&&!sfzx.isPass){
                    this.$message.error(`${sfzx.mesg}`)
                    return false
                }
                this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
                //需要由同一个人或者单位管理员来发起
                if(this.isChongQing&&!peopleInfo(weituo,this.grInfo)){
                    this.$message.error('需要由委托业务经纪人来发起，或该单位的管理员发起!')
                    this.$loading.hide()
                    return false
                }
                //添加校验 同单位下只能发起一笔业务
                let delegation = {ywbh:item.ywbh,djdydm:weituo.jd_f.zhlist[0].hlist[0].hdjdydm, dwqch:this.grInfo.dwinfo.dwqch,type:'委托变更'}
                let ywjy = await this.$http.post('/validate/validate/delegation/publish',delegation)
                if(ywjy&&!ywjy.isPass){
                    this.$message.error(`${ywjy.mesg}`)
                    return false
                }
				let data = {}
				data.hd = {}
                //存储了代理人与被代理人的关系需要继承
                if(weituo.hd.agentInfo){
                    data.hd.agentInfo = weituo.hd.agentInfo
                }
                if(weituo.hd.fzjgqxdm){
                    data.hd.fzjgqxdm = weituo.hd.fzjgqxdm
                }
				data.ywxh = 80090;
                if(weituo.hd.ywxlxh==80011){
                 //按时间
                 data.hd.ywxlxh = 80081
                }else if(weituo.hd.ywxlxh==80012){
                  data.hd.ywxlxh = 80082
                }

                if(weituo.hd.ywxlxh==80081){
                 //按时间
                 data.hd.ywxlxh = 80081
                }else if(weituo.hd.ywxlxh==80082){
                  data.hd.ywxlxh = 80082
                }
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
                     this.$router.push({path:'/fwwt_xq',query:{ywbh:res,ywxh:'80090'}})
				})
            },
            async shenqingwt(){
                let data =  await this.$bit.modulesDataFn({})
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
                        zjrlb:'代理人',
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
                    
                    data.zjr.push(zjr)
                    data.ywxh = 80020
                    data.hd.ywxlxh = '80010'
                    let ywbh = await this.$http.post('/v2/business/getYwbh/direct',{ywxh:80020,ywxlxh:80010,optId:this.grInfo.grxh})
                    await this.$http.post('/v2/business/save/temp/data',{ywbh:ywbh,data:data})
                    this.$bit.router.push('/fywt_sq?ywbh',{ywbh:ywbh,ywxh:80020})
            },
		    detail(item){
                this.$router.push({path:'fwwt_xq',query:{ywbh:item.ywbh,ywxh:item.hddyxh}})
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
            async fabu(item){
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
                let weituoyc = await this.$http.get(`v2/business/get/pre/store?ywbh=${item.ywbh}&sm=房源委托`)
                 //先判断是否有房源发布业务
                let jiaoyan = [{bdcqzh:weituo.jd_ql.syq[0].djywzmzshm,bdcdyh:'',fbm:''}]
                let fwxx = await this.$http.post('/validate/validate/publish/is/only',jiaoyan)
                    if(!fwxx.isPass){
                    this.$loading.hide()
                    this.$message.error(`存在在办或办结的房源发布业务:${fwxx.mesg}`)
                    return false
                }
                //添加校验 同单位下只能发起一笔业务
                let delegation = {djdydm:weituo.jd_f.zhlist[0].hlist[0].hdjdydm, dwqch:this.grInfo.dwinfo.dwqch,type:'发布'}
                let ywjy = await this.$http.post('/validate/validate/delegation/publish',delegation)
                if(ywjy&&!ywjy.isPass){
                    this.$message.error(`${ywjy.mesg}`)
                    return false
                }
                
				let data = {hd:{}}
                if(weituo.hd.agentInfo){data.hd.agentInfo = weituo.hd.agentInfo}
                if(weituo.hd.fzjgqxdm){data.hd.fzjgqxdm = weituo.hd.fzjgqxdm}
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
					this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:80033}})
				})
            },
            async applyjjht(item){
                let ywbh =  await this.$http.post('/v2/business/getYwbh/direct',{ywxh:800190,ywxlxh:800180,optId:this.grInfo.grxh})
                this.$router.push({path:'/clf_jjht_apply',query:{zjhtywbh:ywbh,fywtywbh:item.ywbh}})
            }
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    height: 100%;
    width: 100%;
    overflow: hidden !important;
}
.table-div{
    width: 100%;
	overflow-y: scroll;
    padding-bottom:40px ;
    //height: calc(100% - 120px) !important;
    height :0px;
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
     box-shadow: 0 1px 10px 0px rgb(0 0 0 / 12%), 0 4px 5px 0 rgb(0 0 0 / 14%), 0 1px 10px 0 rgb(0 0 0 / 12%);
  
}
.button-area{
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 10px 0px rgb(0 0 0 / 12%), 0 4px 5px 0 rgb(0 0 0 / 14%), 0 1px 10px 0 rgb(0 0 0 / 12%);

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
@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    .r {
      width: 100%;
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
}
@media screen and (max-width: 959px) {
  .search-div {
    .r {
      text-align: right;
    }
  }
}
.huanhang{
    flex-wrap: wrap;
}
</style>
