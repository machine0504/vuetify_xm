import Vue from 'vue';
let _this = null;
export default {
	//初始化
	init:async function(_this_){
		_this = _this_;
		if(_this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
			_this.searchData.grqch = _this.grInfo.grqch;
			_this.searchData.zjhm = _this.grInfo.zjhm;
			_this.searchData.dqdwlb = _this.grInfo.dwinfo.dwlb;
		}else{
			_this.searchData.grqch = _this.grInfo.dwinfo.dwqch;
			_this.searchData.zjhm = _this.grInfo.dwinfo.zjhm;
			_this.searchData.dqdwlb = _this.grInfo.dwinfo.dwlb;
		}
		let size = Math.ceil(window.innerHeight / 50) + 2;
		console.log('pagesize', size);
		_this.tablePageData.pageSize = size > 5 ? size : 5;
		await this.headersFn();
		await this.pageSetAreaShowFn();
		await this.getListDataFn();
		let timer = setTimeout(()=>{
			clearTimeout(timer);
			this.pageSetAreaHeightFn();
		},0)
	},
	//页面区域显示设置
	pageSetAreaShowFn:function(){
		_this.pageSetData = {
			scrollArea:{
				show:false,
				text:''
			},
			tipArea:{
				show:false,
				text1:'',
				text2:'',
			},
			searchArea:{
				show:true,
				keywordArr:[{label:'',value:'keyword',placeholder:'请输入关键词搜索……'}]
			},
			switchArea:{
				show:false
			},
			btnArea:{
				show:false,
				tip:'',
				btns:[]
			}
		}
	},
	//页面区域高度设置
	pageSetAreaHeightFn:function(){
		let scrollRefH = _this.$refs.scrollRef?_this.$refs.scrollRef.offsetHeight:0,
				tipRefH = _this.$refs.tipRef?_this.$refs.tipRef.offsetHeight:0,
				searchRefH = _this.$refs.searchRef?_this.$refs.searchRef.offsetHeight:0,
				switchRefH = _this.$refs.switchRef?_this.$refs.switchRef.offsetHeight:0,
				btnRef = _this.$refs.btnRef?_this.$refs.btnRef.offsetHeight:0;
				
		_this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
		_this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH+tipRefH+searchRefH+switchRefH+btnRef}px)`;
		_this.resultRefH = _this.$refs.resultRef.offsetHeight;
		if(_this.$bit.deviceType==='PC'){
			try{
				_this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `calc(100% + 17px)`;
			}catch(e){}
		}else{
			try{
				_this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
			}catch(e){}
		}
	},
	//列表头部
	headersFn:function(){
		_this.headers = [
			{ text: '创建时间', align: 'center', value: 'cjsjstr' },
			{ text: '业务编号', align: 'center', value: 'ywbh' },
			{ text: '业务名称', align: 'center', value: 'sjywmc' },
			{ text: '坐落', align: 'center', value: 'zl' },
			{ text: '当前步骤', align: 'center', value: 'hdmc' },
			{ text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
		];
	},
	//获取列表数据
	getListDataFn:async function(){
		await _this.$loading.show()
		let esObj = {
			query: _this.searchData.keyword,
			currPageNo : _this.tablePageData.currPageNo,
			pageSize : _this.tablePageData.pageSize,
			..._this.$route.query,
			zt:_this.zt,
		}
		console.log(esObj)
		await _this.$http.post('/bms/search/pageSearch',esObj,{ bitload: false }).then(async res=>{
			if(_this.tablePageData.currPageNo==1){
				_this.tablePageData.currPageNo = 1;
				_this.listData = [];
				_this.listData = res.rows.filter(val=>{val.uuid = _this.$bit.uuid();val.isFQR = this.isFQRFn(val); return val});
			}else{
				_this.listData = [..._this.listData,...res.rows.filter(val=>{val.uuid = _this.$bit.uuid();val.isFQR = this.isFQRFn(val); return val})];
			}
			console.log(_this.listData)
			if(res.rows.length<1&&_this.tablePageData.currPageNo==1){
				Vue.prototype.$confirm('未查询到有办理过的业务',[{
					text:'知道了',
					onPress:()=>{
						Vue.prototype.$bit.router.push('/index')
					}
				}])
			}
			_this.isLoad = false;
			_this.listLoad = false;
			await _this.$loading.hide();
		})
	},
	//判断是否是发起人
	//20200928 发起人 可取消撤回 判断发起人 非限制权 已登修改人，限制权法院、住建/房管、资规
	isFQRFn(item){
		if(_this.versionType.indexOf('重庆')!=-1){
			return this.isFQRFn1(item);
		}else{
			return this.isFQRFn2(item);
		}
	},
	isFQRFn1(item) {
		let isFQR = false;
		let useruuid = item.xgr_useruuid;
		let qllb = item.hdczqllb;
		let dwlb = item.xgrdwjs;
		let dwqch = item.xgrdwqc;
		if (qllb != '限制权') {
			if((qllb == '抵押权'&&item.xgr&&item.sjywmc&&item.sjywmc.indexOf('注销')==-1)||(!useruuid)||(item.xgr&&item.sjywmc&&item.sjywmc.indexOf('测绘成果备案')!=-1)){
				if(item.xgr&&item.xgr.jd_xgr){
					dwlb = item.xgr.jd_xgr.dwlb;
					dwqch = item.xgr.jd_xgr.dwqch;
					useruuid = item.xgr.jd_xgr.useruuid;
				}else if(item.xgr&&item.xgr.yd_xgr){
					dwlb = item.xgr.yd_xgr.dwlb;
					dwqch = item.xgr.yd_xgr.dwqch;
					useruuid = item.xgr.yd_xgr.useruuid;
				}		
			}else{
				if(item.xgr&&item.xgr.yd_xgr){
					dwlb = item.xgr.yd_xgr.dwlb;
					dwqch = item.xgr.yd_xgr.dwqch;
					useruuid = item.xgr.yd_xgr.useruuid;
				}else if(item.xgr&&item.xgr.jd_xgr){
					dwlb = item.xgr.jd_xgr.dwlb;
					dwqch = item.xgr.jd_xgr.dwqch;
					useruuid = item.xgr.jd_xgr.useruuid;
				}
			}
			if (useruuid == _this.grInfo.useruuid && dwqch == _this.grInfo.dwinfo.dwqch) {
				isFQR = true;
			}
		} else {
			if (_this.grInfo.dwinfo && (_this.$bit.isStaffFn(item,item)=='是'||_this.grInfo.dwinfo.dwlb.indexOf('法院')!=-1|| _this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1|| _this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1)) {
				isFQR = true;
			}
		}
		return isFQR?'是':'否';
	},
	isFQRFn2(item) {
		let isFQR = false;
		let grqch = item.xgrqc;
		let zjhm = item.xgrzjhm;
		let qllb = item.hdczqllb;
		let dwlb = item.xgrdwjs;
		let dwqch = item.xgrdwqc;
		if (qllb != '限制权') {
			if((qllb == '抵押权'&&item.xgr&&item.sjywmc&&item.sjywmc.indexOf('注销')==-1)||(!grqch||!zjhm)||(item.xgr&&item.sjywmc&&item.sjywmc.indexOf('测绘成果备案')!=-1)){
				if(item.xgr&&item.xgr.jd_xgr){
					dwlb = item.xgr.jd_xgr.dwlb;
					dwqch = item.xgr.jd_xgr.dwqch;
					grqch = item.xgr.jd_xgr.grqch;
					zjhm = item.xgr.jd_xgr.zjhm;
				}else if(item.xgr&&item.xgr.yd_xgr){
					dwlb = item.xgr.yd_xgr.dwlb;
					dwqch = item.xgr.yd_xgr.dwqch;
					grqch = item.xgr.yd_xgr.grqch;
					zjhm = item.xgr.yd_xgr.zjhm;
				}		
			}else{
				if(item.xgr&&item.xgr.yd_xgr){
					dwlb = item.xgr.yd_xgr.dwlb;
					dwqch = item.xgr.yd_xgr.dwqch;
					grqch = item.xgr.yd_xgr.grqch;
					zjhm = item.xgr.yd_xgr.zjhm;
				}else if(item.xgr&&item.xgr.jd_xgr){
					dwlb = item.xgr.jd_xgr.dwlb;
					dwqch = item.xgr.jd_xgr.dwqch;
					grqch = item.xgr.jd_xgr.grqch;
					zjhm = item.xgr.jd_xgr.zjhm;
				}
			}
			if (grqch == _this.grInfo.grqch && zjhm == _this.grInfo.zjhm && dwlb == _this.grInfo.dwinfo.dwlb && dwqch == _this.grInfo.dwinfo.dwqch) {
				isFQR = true;
			}
		} else {
			if (_this.grInfo.dwinfo && (_this.$bit.isStaffFn(item,item)=='是'||_this.grInfo.dwinfo.dwlb.indexOf('法院')!=-1|| _this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1|| _this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1)) {
				isFQR = true;
			}
		}
		return isFQR?'是':'否';
	}
}