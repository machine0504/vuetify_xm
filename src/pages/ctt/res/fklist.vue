<template>
	<v-container fluid>
		<template>
			<div class="bit-title">
				<bit-title :title="resmc+'筛选'"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input v-if="res==='zh1'" label="小区/院号" v-model="xqyh" placeholder="请输入小区/院号" clearable></bit-input>
				<bit-input v-if="res==='dw'" label="单位名称" v-model="dwqch" placeholder="支持模糊查询" clearable></bit-input>
				<bit-select v-if="res==='dw'" :noDefault='true' label="单位类别" v-model="dwlb"  item-text="dickey" item-value="dickey"  :items="dwlbItem"></bit-select>
				<bit-input v-if="res==='gr' || res==='yhzc'" label="姓名" v-model="grqch" placeholder="支持模糊查询" clearable></bit-input>
				<bit-input v-if="res==='djq'" label="地籍区名称" v-model="djqmc" placeholder="请输入地籍区名称" clearable></bit-input>
				<bit-input v-if="res==='djzq'" label="地籍子区名称" v-model="djzqmc" placeholder="请输入地籍子区名称" clearable></bit-input>
				<bit-select v-if="res==='h'" label="幢坐落" v-model="zxh" :items="zxhItems" @change="zxhQuery()" item-text="zl" item-value="zxh"></bit-select>
				<bit-input v-if="res==='c1'" label="幢坐落" v-model="zl" placeholder="支持模糊查询" clearable></bit-input>
				<bit-input v-if="res==='jsxm'" label="项目名称" v-model="xmmc" placeholder="请输入项目名称" clearable></bit-input>
			</v-col>
			<v-col v-if="res==='zd'||res==='zh1'||res==='h'||res==='qzx'||res==='jsxm'" cols="12" class="py-2">
				<bit-input label="坐落" v-model="zl" placeholder="支持模糊查询" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn color="primary" @click="submit">
					查询
				</v-btn>
			</v-card-actions>
			<div class="bit-title">
				<bit-title :title="resmc+'列表'+'('+ziyuanItems.length+')'"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input v-if="res==='djq'" auto-grow label="地籍区名称" v-model="item.djqmc" disabled></bit-input>
								<bit-input v-if="res==='djzq' || res==='zd'" auto-grow label="地籍子区名称" v-model="item.djzqmc" disabled></bit-input>
								<bit-input v-if="res==='c1'" auto-grow label="自然起始层" v-model="item.zrqsc" disabled></bit-input>
								<bit-input v-if="res==='zh1'||res==='qzx'" auto-grow label="小区/院号" v-model="item.xqyh" disabled></bit-input>
								<bit-input v-if="res==='h'" label="户坐落" v-model="item.zl" auto-grow disabled></bit-input>
								<bit-input v-if="res==='gr' || res==='yhzc'" auto-grow label="姓名" v-model="item.grqch" disabled></bit-input>
								<bit-input v-if="res==='dw'" auto-grow label="单位全称" v-model="item.dwqch" disabled></bit-input>
								<bit-input v-if="res==='jsxm'" auto-grow label="项目编号" v-model="item.xmbh" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
							    <bit-input v-if="res==='djq'" auto-grow label="街道办/乡镇" v-model="item.jdb" disabled></bit-input>
								<bit-input v-if="res==='djzq'" auto-grow label="社区（街坊）/村组" v-model="item.sq" disabled></bit-input>
								<bit-input v-if="res==='zd'" auto-grow label="宗地面积" v-model="item.zdmj" suffix="㎡" disabled></bit-input>
								<bit-input v-if="res==='c1'" auto-grow label="自然终止层" v-model="item.zrzzc" disabled></bit-input>
								<bit-input v-if="res==='zh1'||res==='h'||res==='qzx'" auto-grow label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
								<bit-input v-if="res==='gr' || res==='yhzc'" auto-grow label="证件类别" v-model="item.zjlb" disabled></bit-input>
								<bit-input v-if="res==='dw'" auto-grow label="所属行业" v-model="item.sshy" disabled></bit-input>
								<bit-input v-if="res==='jsxm'" auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input v-if="res==='djq'" auto-grow label="地籍区面积" v-model="item.djqmj" suffix="㎡" disabled></bit-input>
								<bit-input v-if="res==='djzq'" auto-grow label="地籍子区面积" v-model="item.jfcmj" suffix="㎡" disabled></bit-input>
								<bit-input v-if="res==='zd'||res==='zh1'||res==='qzx'" auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
								<bit-input v-if="res==='c1'" auto-grow label="层建筑面积" v-model="item.cjzmj" suffix="㎡" disabled></bit-input>
								<bit-input v-if="res==='h'" auto-grow label="建筑面积" v-model="item.jzmj" suffix="㎡" disabled></bit-input>
								<bit-input v-if="res==='gr' || res==='yhzc'" auto-grow label="证件号码" v-model="item.zjhm" disabled></bit-input>
								<bit-input v-if="res==='dw'" auto-grow label="单位类别" v-model="item.dwlb" disabled></bit-input>
								<bit-input v-if="res==='jsxm'" auto-grow label="项目坐落" v-model="item.xmzl" disabled></bit-input>
							</v-col>
							<v-col v-if="res==='c1'" cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="幢坐落" v-model="item.zl" disabled></bit-input>
							</v-col>
						</v-row>
						<!-- 幢 -->
						<!-- <v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="建筑物状态" v-model="item.qxfmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="坐落" v-model="item.zl" disabled></bit-input>
							</v-col>
						</v-row> -->
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn color="primary" @click="zyDetail(item)">
							详情
						</v-btn>
						<v-btn v-if="res==='zh1'" color="primary" @click="lpb(item)">
							楼盘表
						</v-btn>
					</v-card-actions>
				</v-card>
				<v-card v-if="ziyuanItems.length == 0">
					<bit-empty :tip="$CT.LIST_SIZE_0_MSG_RES"></bit-empty>
				</v-card>
			</div>
		</template>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	import {
		zy_queryFkList,zy_querybycjrdwmc_all
	} from '@/apis/ctt-yw/zy.js'
	
	export default {
		data: () => ({
			// 筛选区域条件
			xmmc:null,
			djqmc:null,
			djzqmc:null,
			xqyh:null,
			dwqch:null,
			dwlb:null,
			grqch:null,
			zl:null,
			zxh:null,
			zxhold:null,
			ziyuanItems: [],
			zxhItems:[],
			zxhchange: false,
			res:'',
			resmc:'',
			ywdy:'',
			ywdymc:'',
			ywxh: null,
			dwlbItem:[],
			//由于目前是按照资源进行展示,所以此参数先预留着,以防后续要用业务展示,先暂时使用资源详细的页面
			endInfo:'yw/detail',
		}),
		created() {
			// res=djq&ywdy=xj&ywxh=6583
			this.$getTop()
			this.res = this.$route.query.res;
			this.ywdy = this.$route.query.ywdy;
			this.ywxh = this.$route.query.ywxh;
			console.log('打印首页至反馈列表的参数',this.$route.query)
			this.dwlbItem =  JSON.parse(localStorage.getItem('tempSelectList')).dwlx;
			this.setTitle();
            // this.grInfo=JSON.parse(this.$bit.storage.getItem('_userinfo'));
			
			if(this.res==='h'){
				// 初始化筛选区域的下拉框幢数据
				zy_querybycjrdwmc_all('zh1').then(res => {
					for (let i in res.rows){
						res.rows[i].zxh+=''
					}
					this.zxhItems = res.rows
					// this.ziyuanFresh()
				})
			}else{
				this.ziyuanFresh();
			}
		},
		computed: {},
		methods: {
			zxhQuery(){
				if(this.zxhold==this.zxh){
					
				}else{
					this.zxhold=this.zxh
					this.ziyuanFresh()
					this.zxhchange = true
				}
			},
			submit () {
				this.ziyuanFresh();
			},
			//AppBar
			setTitle(){
				if(this.res==='djq'){
					this.resmc='地籍区'
				}else if(this.res==='djzq'){
					this.resmc='地籍子区'
				}else if(this.res==='zd'){
					this.resmc='宗地'
				}else if(this.res==='zh1'){
					this.resmc='幢'
				}else if(this.res==='c1'){
					this.resmc='幢下层'
				}else if(this.res==='h'){
					this.resmc='幢下户'
				}else if(this.res==='dw'){
					this.resmc='单位'
				}else if(this.res==='gr'){
					this.resmc='个人'
				}else if(this.res==='qzx'){
					this.resmc='幢'
				}else if(this.res==='yhzc'){
					this.resmc='用户注册'
				}else if(this.res==='jsxm'){
					this.resmc='建设项目'
				}
				if(this.ywdy==='xj'){
					this.ywdymc='新建'
					// this.endInfo='detail'
				}else if(this.ywdy==='zx'){
					this.ywdymc='注销'
					// this.endInfo='detail'
				}else if(this.ywdy==='bg'){
					this.ywdymc='变更'
					// this.endInfo='change'
				}else if(this.ywdy==='cf'){
					this.ywdymc='拆分'
					// this.endInfo='split'
				}else if(this.ywdy==='hb'){
					this.ywdymc='合并'
					// this.endInfo='merge'
				}
				if(this.res==='qzx'){
					this.$setAppBar("期转现"+this.ywdymc+"反馈")
				} else {
					this.$setAppBar(this.resmc+this.ywdymc+"反馈")
				}
			},
			//可操作的资源列表
			ziyuanFresh() {
				let postData = {
					djqmc:this.djqmc,
					djzqmc:this.djzqmc,
					xqyh: this.xqyh,
					dwqch:this.dwqch,
					dwlb:this.dwlb,
					grqch:this.grqch,
					zxh: this.zxh,
					xmmc: this.xmmc
				}
				if(this.res==='jsxm'){
					postData.xmzl=this.zl
				}else{
					postData.zl=this.zl
				}
				
				if(this.res==='qzx'){
					postData.issfyx=1
				} else {
					if(this.ywdy==='zx'){
						postData.issfyx=0
					}else{
						postData.issfyx=1
					}
				}
				zy_queryFkList(this.res, this.ywxh, postData).then(resp => {
					this.ziyuanItems = resp.rows
				})
			},
			zyDetail(_item) {
				let pData = {type: 'zyfk',ywxh:this.ywxh}
				if(this.res==='djq'){
					pData.djqxh = _item.djqxh
				}else if(this.res==='djzq'){
					pData.djzqxh = _item.djzqxh
				}else if(this.res==='zd'){
					pData.zdxh = _item.zdxh
				}else if(this.res==='zh1'){
					pData.zxh = _item.zxh
				}else if(this.res==='c1'){
					pData.zrzh = _item.zrzh
				}else if(this.res==='h'){
					pData.hxh = _item.hxh
				}else if(this.res==='dw'){
					pData.dwxh = _item.dwxh
					pData.ywbh = _item.dh
				}else if(this.res==='gr'){
					pData.grxh = _item.grxh
				}else if(this.res==='qzx'){
					pData.zxh = _item.zxh
					pData.ywdy = this.ywdy
				}else if(this.res==='yhzc'){
					pData.grxh = _item.grxh
				}else if(this.res==='jsxm'){
					pData.xh = _item.xh
				}
				console.log('详细的参数','/ctt/res/'+this.res+'/'+this.endInfo)
				console.log(pData)
				if(this.res==='qzx'){
					this.$bit.router.push('/ctt/res/qzx/qzxDetail', pData, true)
				}else if(this.res==='dw'){
					this.$bit.router.push('/ctt/res/ndw/detail',pData,true)
				}else if(this.res==='yhzc'){
					this.$bit.router.push('/ctt/res/gr/'+this.endInfo,pData,true)
				}else{
					this.$bit.router.push('/ctt/res/'+this.res+'/'+this.endInfo, pData, true)
				}
			},
			lpb(_item){
				let pData = {item:_item}
				if(this.ywdy==='zx'){
					pData.ywxh = this.ywxh
				}
				this.$bit.router.push('/ctt/res/lpb/lpb', pData, true)
			},
		}
	}
</script>

<style>
</style>