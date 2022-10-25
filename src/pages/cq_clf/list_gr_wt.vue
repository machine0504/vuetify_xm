<template>
    <div style='height:100%;width:100%'>
	<div class='yewu-box' v-show='showSearch==1'>
		<div v-if="versionType.indexOf('重庆')>=0" class="search-div" ref="searchDiv" >
			<div class="r" v-if="zt==0">
				<bit-input class="search-input"  required v-model="searchData.grqch" auto-grow label="产权人姓名" placeholder="请输入全称"></bit-input>
				<bit-input class="search-input"  required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
				<!-- <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input> -->
				<bit-input class="search-input" required v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="所有权证号"></bit-input>
				<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFnClick">
					<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
					搜索
				</v-btn>
			</div>
			<qzhSearch v-if="zt==1" @qzhSearchClicj='searchClick'></qzhSearch>
		</div>
		<div v-else class="search-div" ref="searchDiv" >
			<div class="r">
				<bit-input class="search-input" v-if="zt==0"  required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入产权人姓名"></bit-input>
				<bit-input class="search-input" v-if="zt==0" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入产权人身份证号码"></bit-input>
				<!-- <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input> -->
				<bit-input class="search-input"   required v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="所有权证号"></bit-input>
				<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFnClick">
					<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
					搜索
				</v-btn>
			</div>
		</div>
		<div class="result-area" ref="resultRef">
			<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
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
                <template v-slot:item.btns="{ item}">
					<span style="width: 0 !important;"></span>
					<v-btn v-if="ywxh==17869||ywxh==15991" @click="maimai(item)"    class="ml-1 l0"  color="primary" >
					    下一步
					</v-btn>
                    <v-btn v-else @click="apply(item)"    class="ml-1 l0"  color="primary" >
					    下一步
					</v-btn>
				</template>
				 <template v-slot:item.sfdy="{ }">
					<span style="width: 0 !important;">/</span>
				</template>
				 <template v-slot:item.sfcf="{}">
					<span style="width: 0 !important;">/</span>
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
		<div class='bottom-button' v-if='showSearch==1'>
			<v-btn @click='showSearch=0' class="mb-1 ml-2 mt-1" color="primary">
				返回模式选择
			</v-btn>
        </div>
	</div>
	<div v-show='showSearch==0' class='tabBox'>
        <div @click='showSearch=1,zt=1' class='cqr box-size'>
			<div class='first-title'>我是产权人</div>
			<div class='secnod-title'>您只需录入产权证号，线上完成{{text}}</div>
			<div style="background:#017DFA" class='button-content'>下一步</div>
		</div>
		
		<div  @click='showSearch=1,zt=0' class='dlr box-size'>
			<div class='first-title'>我是代理人</div>
			<div class='secnod-title'>您需录入产权人姓名、身份证号、产权证号，线下完成{{text}}</div>
			<div class='button-content'>下一步</div>
		</div>
	</div>
	</div >
</template>

<script>
    import qzhSearch from '@/components/qzhSearch/qzhSearch'
	import {http_no_response} from '@/common/http'
	export default {
		
        name:'list_fyxx',
		components: {
		    qzhSearch
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            searchData:{},
            pageData:{
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
            listData:[],
            headers:[],
		    resultRefH:0,
			listLoad:false,
			
			zt:1,
            showSearch:0,
			ywxh:'',
			ywdy:{},
			text:'房源委托'
            }
		},
	
        async mounted(){
			this.ywxh = this.$route.query.ywxh
		    this.ywdy = await this.$api.getYwdy({ ywmcxh: this.ywxh })
			this.text = '房源委托'
			if(this.ywdy.ywdy.sjywmc.indexOf('存量房转移（买卖）')>=0){
				this.text = '全款买卖'
			}
			if(this.ywdy.ywdy.sjywmc.indexOf('存量房买卖抵(买卖)')>=0){
				this.text = '贷款买卖'
			}
            this.headerFn()
            this.$refs.resultRef.style.height = `calc(100% - ${180}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
			if(this.versionType.indexOf('重庆')<0){
                this.searchFn()
			}
        },
		computed: {

		},
		methods: {
            headerFn(){
                    this.headers = [
                        { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
                        { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
                        { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
                        { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
                        { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
                        { text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
                        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
                    ]
            },
			searchClick(string){
				this.searchData.djywzmzshm = string
				this.searchFnClick()
			},
			searchFnClick(){
				if(this.versionType.indexOf('重庆')!=-1){
					if(this.searchData.djywzmzshm==''||this.searchData.djywzmzshm==undefined||this.searchData.djywzmzshm==null){ 
						this.$message.warning('请输入不动产所有权证号');
						return false;
					}
				}
				if(this.zt==0){
					if(this.searchData.zjhm ==''||this.searchData.zjhm ==undefined||this.searchData.zjhm ==null){ 
						this.$message.warning('请先输入产权人证件号码');
						return false;
					}
					if(this.searchData.grqch ==''||this.searchData.grqch ==undefined||this.searchData.grqch ==null){ 
						this.$message.warning('请先输入产权人姓名');
						return false;
					}
					// if(this.analyzeIDCard(this.searchData.zjhm)){
					// 	this.$message.warning('被代理人年龄不符合');
					// 	return false;
					// }
				}
				this.$loading.show()
				this.pageData.currPageNo = 1;
				this.searchFn()
			},
			searchFn(){
				let searchData = {}
				if(this.zt==1){
					searchData = {
						grqch : this.grInfo.grqch,
						zjhm : this.grInfo.zjhm,
						djywzmzshm:this.searchData.djywzmzshm
					}
				}else{
                    searchData = {
						grqch : this.searchData.grqch,
						zjhm :  this.searchData.zjhm,
						djywzmzshm:this.searchData.djywzmzshm
					}
				}
                let url = '/v2/business/bdc/house/list';
                this.$http.post(url, { ...searchData,ywxh: 15991,houseType:'存量房',llywmc:'存量房转移：网签资管备案|收款|登记新建',...this.pageData}).then(res=>{
                    this.listData = res
                })
            },
			//上拉加载
			async pullLoadingFn(){
					if(this.listLoad==false){
					let searchData = {}
					if(this.zt==1){
						searchData = {
							grqch : this.grInfo.grqch,
							zjhm : this.grInfo.zjhm,
							djywzmzshm:this.searchData.djywzmzshm
						}
					}else{
						searchData = {
							grqch : this.searchData.grqch,
							zjhm :  this.searchData.zjhm,
							djywzmzshm:this.searchData.djywzmzshm
						}
					}
					await this.$loading.show();
					this.pageData.currPageNo++;
					this.listLoad = true;
					await this.$http.post('/myhouse/business/house/list', { searchData, ...this.pageData}).then(async res=>{
						this.listData = [...this.listData,...res];
						await this.$loading.hide();
						this.listLoad = false;
					})
				}
			},
           	//申请业务
			async apply(item){
				this.huancun(item)
				//申请之前先校验是否 有存量房买卖业务
				let fwmm = await this.$http.post('/validate/validate/is/only',  {ywxh:'15991',fwxx:[{...item}]})
			     if(!fwmm.isPass){
                    this.$loading.hide()
                    this.$message.error(`存在在办或办结的全款买卖或贷款买卖业务:${fwmm.mesg}`)
                    return false
                }
				//校验房屋是否有查封抵押 或者不在申请人名下
				let validate = {}
				if(this.zt==0){
                    validate = await this.$bit.cqvalidateHouse(1,item.bdcqzh,'',this.searchData.grqch,this.searchData.zjhm)
				}else{
                    validate = await this.$bit.cqvalidateHouse(1,item.bdcqzh)
				}
				if(!validate.isPass){
					this.$loading.hide()
					this.$message.error(validate.mesg)
					return false
				}
				
				this.$loading.show()
				//调用张凯的接口    但是不支持房源发布业务
				let data = {ywxh: 15991,houseArr: [item],...item,...{dqdwlb:this.grInfo.dqdwlb,llywmc:'存量房转移：网签资管备案|收款|登记新建'}}
				//这里是调取老接口获取数据 拼装
				let houseInfoObj =  await http_no_response.post('/businesslpb/getHouseDetail',data,{bitload:false})
				let houseInfo  = {}
				if(houseInfoObj.data&&houseInfoObj.data.data){
					houseInfo = houseInfoObj.data.data
				}else{
					this.$confirm(houseInfo.msg, [{text: '查询失败请核对信息后重试'}]);
					this.$loading.hide()
					return false
				}
				if(houseInfo.type=='error'){
					if(houseInfo.msg.indexOf('找不到节点')>=0){
                        this.$confirm(houseInfo.msg, [{text: '查询失败请核对信息后重试'}]);
					}else{
						this.$confirm(houseInfo.msg, [{text: '知道了'}]);
					}
					this.$loading.hide()
					return false
				}

				
				let oldData = await this.$http.get('/v2/business/get/temp/data?ywbh='+ this.$route.query.ywbh)
                if(oldData==''||oldData==null||oldData==undefined||JSON.stringify(oldData)=='{}'){
					this.$loading.hide()
					this.$message.error('分享的二维码信息已失效!')
					return false
				}
				let savedata =  JSON.parse(oldData).data

				//添加一个新的校验
				 let delegation = {ywbh:'',djdydm:houseInfo.yd_f.zhlist[0].hlist[0].hdjdydm, dwqch:savedata.jd_gr[0].dwqch.dwqch,type:'委托'}
                //添加校验
                let ywjy = await this.$http.post('/validate/validate/delegation/publish',delegation)
                if(ywjy&&!ywjy.isPass){
                    this.$message.error(`${ywjy.mesg}`)
					this.$loading.hide()
                    return false
                }
				savedata.ywbh = this.$route.query.ywbh
				savedata.hd.agentInfo = {}
				savedata.jd_f =houseInfo.yd_f

				let idarr = [item.zjhm]
				let nameArr = [item.grqch]
				let syqobj = JSON.parse(JSON.stringify(savedata.jd_ql.syq[0]))
				if(item.zjhm.indexOf('/')!=-1){
					idarr = item.zjhm.split('/')
					nameArr = item.grqch.split('/')
				}
				nameArr.forEach((e,index)=>{
					let geren  = {
						grqch: nameArr[index],
						zjlb: '居民身份证',
						zjhm: idarr[index],
						grlb:'受让方',
						js:'受让方',
						dwlb:'有房家庭',
						qllb:'所有权'
					}
					if(geren.zjhm==this.grInfo.zjhm){
						geren.lxdh = this.grInfo.lxdh
					}
					savedata.jd_gr.push(geren)
					let qlobj = {
						cjjg:syqobj.cjjg,
						grqch: nameArr[index],
						qljsrq: syqobj.qljsrq,
						qlqsrq:syqobj.qlqsrq,
						zjhm:idarr[index],
						sm:syqobj.sm,
						djywzmzshm:houseInfo.yd_ql.syq[0].djywzmzshm
					}
					
					savedata.jd_ql.syq.push(qlobj)
					//这里将法定代理人添加为已登代理人
					if(this.zt==0){
						savedata.zjr.push(
							{
								grlb:'法定代理人',
								grqch: this.grInfo.grqch,
								zjlb:  this.grInfo.zjlb,
								zjhm: this.grInfo.zjhm,
								dwxh:this.grInfo.dwinfo.dwxh,
								js:'法定代理人',
								zjrlb:'将登代理人'
							}
						)
						
						//被代理人与代理人的关系对应在预存数据表 
						savedata.hd.agentInfo[idarr[index]] = this.grInfo.zjhm
					}
				})

				//默认改变业务系类
				await this.$http.get(`/v2/business/change/ywbh/item?ywbh='${this.$route.query.ywbh}&item=${savedata.hd.ywxlxh}`)
				this.$loading.show()
				this.$api.saveData(savedata).then(async res=>{
					this.$http.get('/v2/business/delete/temp/data?ywbh='+this.$route.query.ywbh)
					this.$loading.show()
					//保存缓存数据
					let hunacundata = this.huancun(item)
					hunacundata.forEach(data=>{
						data.ywbh = res
						data.sm = '房源委托'
					})
					await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
					this.$loading.hide()
					this.$router.push({path:'/fwwt_xq',query:{ywbh:this.$route.query.ywbh,ywxh:80020}})
				})
			},
			//缓存数据保存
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
						data.data = item.sfdy? item.sfdy:''
					}
					if(data.name=='wt_ywcf'){
						data.data = item.sfcf? item.sfcf:''
					}
					if(data.name=='wt_ywzl'){
						data.data = item.sfzl ? item.sfzl:''
					}
					if(data.name=='wt_ywyg'||data.name=='wt_ywwq'){
						data.data = '无'
					}
				})
				console.log(huancunArr)
				return huancunArr
				
				
			},
		
			analyzeIDCard(IDCard){
				//获取用户身份证号码
				var userCard = IDCard;
				//如果身份证号码为undefind则返回空
				if(!userCard){
					return false;
				}
				//获取出生年月日
				var yearBirth = userCard.substring(6,10);
				var monthBirth = userCard.substring(10,12);
				var dayBirth = userCard.substring(12,14);
				//获取当前年月日并计算年龄
				var myDate = new Date();
				var monthNow = myDate.getMonth() + 1;
				var dayNow = myDate.getDate();
				var age = myDate.getFullYear() - yearBirth;
				if(monthNow < monthBirth || (monthNow == monthBirth && dayNow < dayBirth)){
					age--;
				}
				if (age >= 18) { return true; }
				return false;
			},
			//买卖业务申请 或者买卖抵业务申请
			async maimai(item){
				//申请之前先校验是否 有存量房买卖业务
				let fwmm = await this.$http.post('/validate/validate/is/only',  {ywxh:'15991',fwxx:[{...item}]})
			    if(!fwmm.isPass){
                    this.$loading.hide()
                    this.$message.error(`存在在办或办结的全款买卖或贷款买卖业务:${fwmm.mesg}`)
                    return false
                }
				//重庆添加额外校验
				let validate = await this.$bit.cqvalidateHouse(1,item.bdcqzh,'')
				if(!validate.isPass){
					this.$loading.hide()
					this.$message.error(validate.mesg)
					return false
				}

				this.$loading.show()
				let val = item
				//查询房屋数据前组装数据
				let data = { ywxh: this.ywxh, houseArr: [item], ...val, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }
				http_no_response.post('/businesslpb/getHouseDetail', data, { bitload: false }).then(async datat => {
					let res  = {}
					if(datat.data&&datat.data.data){
						res = datat.data.data
					}else{
						this.$confirm('查询失败请核对信息后重试', [{text: '知道了'}]);
						this.$loading.hide()
						return false
					}
					if(res.type=='error'){
						if(res.msg.indexOf('找不到节点')>=0){
							this.$confirm('查询失败请核对信息后重试', [{text: '知道了'}]);
						}else{
							this.$confirm(res.msg, [{text: '知道了'}]);
						}
						this.$loading.hide()
						return false
					}
					let indexModulesData = await this.$bit.modulesDataFn(res)
					indexModulesData.ywxh = this.ywxh;
					if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
					    indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
					}
					if (this.sjly) {
					    indexModulesData.hd.sjly = this.sjly;
					}
					indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
					indexModulesData.sfcjdyyw = item.sfcjdyyw;
					this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
						indexModulesData = resModulesData;
						indexModulesData = this.$bit.initKDXXFn(indexModulesData);
						if(this.zt==0){
							indexModulesData.zjr = []
							indexModulesData.hd.agentInfo = {}
							indexModulesData.zjr.push(
								{
									grlb:'法定代理人',
									grqch: this.grInfo.grqch,
									zjlb:  this.grInfo.zjlb,
									zjhm: this.grInfo.zjhm,
									js:'法定代理人',
									dwxh:this.grInfo.dwinfo.dwxh,
									zjrlb:'已登代理人'
								}
							)
							//被代理人与代理人的关系对应在预存数据表 
							indexModulesData.yd_gr.forEach(yd=>{
								if(yd.qllb=='所有权'){
									indexModulesData.hd.agentInfo[yd.zjhm] = this.grInfo.zjhm
								}
							})
							
						}
						console.log(indexModulesData)
						let ywbh = await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '')
						this.$router.replace(`fwmm_xq?ywbh=${ywbh}&ywxh=${this.ywxh}`)
					})
				})
			},
        }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    padding: 10px 10px;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.info-box{
	overflow: hidden;
	overflow-y: scroll;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
}
.table-div::-webkit-scrollbar {
  display: none;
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
.tabBox{
	height: 100%;
	width: 100%;
	display: flex;
	
	justify-content:  space-evenly;
	flex-wrap:wrap;
	
}
.cqr{
	background: url('../../assets/cq/list/wtcnr.png');	
	background-size:100% 100%;
}
.dlr{
	background: url('../../assets/cq/list/wt_wcn.png');	
	background-size:100% 100%;
}

.box-size{
    cursor: pointer;
}
@media screen and (max-width: 819px) {
	.box-size{
	    width: 330px;
	    height: 120px;	
		margin: auto;
		position: relative;
		
    }
	.tabBox{
		height: 100%;
		width: 100%;
		display: inline-block;
		margin: auto;
	    
	}
	.first-title{
		position: absolute;
		top:12px;
		left: 22px;
		font-size: 20px;
		font-weight: bold;
		letter-spacing:1px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:42px;
		left: 22px;
		font-size: 12px;
		width: 144px;
		height: 26px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 400;
		color: #999999;
		line-height: 14px;
	}
	.button-content{
		width: 54px;
		height: 22px;
		background: #FF5C5C;
		border-radius: 20px;
		opacity: 1;
		position: absolute;
		top:80px;
		left: 22px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 12px;
	}
}
@media screen and (min-width: 820px) {
	.box-size{
	    width: 358px;
	    height: 131px;
		position: relative;
    }
	.first-title{
		position: absolute;
		top:25px;
		left: 27px;
		font-size: 14px;
		font-weight:600;
		letter-spacing:1px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:55px;
		left: 27px;
		font-size: 6px;
		width: 170px;
		height: 20px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 200;
		color: #999999;
		line-height: 12px;
	}
	.button-content{
		width: 46px;
		height: 16px;
		background: #FF5C5C;
		border-radius: 8.5px 8.5px 8.5px 8.5px;
		opacity: 1;
		position: absolute;
		top:96px;
		left: 27px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 6px;
	}
}
@media screen and (min-width: 1200px) {
	.box-size{
	    width: 525px;
	    height: 192px;	
    }
	.first-title{
		position: absolute;
		top:36px;
		left: 40px;
		font-size: 22px;
		font-weight:600;
		letter-spacing:1.5px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:80px;
		left: 40px;
		font-size: 10px;
		width: 250px;
		height: 30px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 250;
		color: #999999;
		line-height: 17.5px;
	}
	.button-content{
		width: 50px;
		height: 20px;
		background: #FF5C5C;
		border-radius: 12.5px 12.5px 12.5px 12.5px;
		opacity: 1;
		position: absolute;
		top:131px;
		left: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 10px;
	}
}

@media screen and (min-width: 1440px) {
	.box-size{
	    width: 630px;
	    height: 231px;	
    }
	.first-title{
		position: absolute;
		top:44px;
		left: 47px;
		font-size: 26px;
		font-weight:600;
		letter-spacing:2px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:96px;
		left: 47px;
		font-size: 14px;
		width: 300px;
		height: 48px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 400;
		color: #999999;
		line-height: 21px;
	}
	.button-content{
		width: 60px;
		height: 24px;
		background: #FF5C5C;
		border-radius: 15px 15px 15px 15px;
		opacity: 1;
		position: absolute;
		top:157px;
		left: 47px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
		font-size: 12px;
	}
}
@media screen and (min-width: 1700px) {
	.box-size{
	    width: 840px;
	    height: 308px;	
		position: relative;
    }
	.first-title{
		position: absolute;
		top:59px;
		left: 64px;
		font-size: 36px;
		font-weight:600;
		letter-spacing:2px;
		font-family: Source Han Sans CN-Bold, Source Han Sans CN;
	}
	.secnod-title{
		position: absolute;
		top:129px;
		left: 64px;
		font-size: 16px;
		width: 400px;
		height: 48px;
		font-family: Source Han Sans CN-Regular, Source Han Sans CN;
		font-weight: 400;
		color: #999999;
		line-height: 28px;
	}
	.button-content{
		width: 80px;
		height: 32px;
		background: #FF5C5C;
		border-radius: 20px 20px 20px 20px;
		opacity: 1;
		position: absolute;
		top:210px;
		left: 64px;
		display: flex;
		align-items: center;
		justify-content: center;
		color:#FFFFFF;
	}
}
.bottom-button{
    height: 60px;
    width: 100%;
    display: flex;
    position: fixed;
    bottom: 0px;
    left: 0px;
    justify-content: center;
    align-items: center;
    background: #fff;
}
::v-deep .v-data-table{
	padding-bottom: 80px;
}
</style>
