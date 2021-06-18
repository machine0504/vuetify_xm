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
		//await this.getListDataFn();
		_this.listData = [];
		_this.listLoad = false;
		_this.isLoad = false;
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
			}catch(e){
				//TODO handle the exception
			}
		}else{
			try{
				_this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
			}catch(e){
				//TODO handle the exception
			}
		}
	},
	//列表头部
	headersFn:function(){
		_this.headers = [
			{ text: '创建时间', align: 'center', value: 'cjsj' },
			{ text: '业务编号', align: 'center', value: 'ywbh' },
			{ text: '业务名称', align: 'center', value: 'sjywmc' },
			{ text: '宗地坐落', align: 'center', value: 'zdzl' },
			{ text: '当前步骤', align: 'center', value: 'hdmc' },
			{ text: '操作', align: 'center nowrap', value: 'btns' }
		];
	},
	//获取列表数据
	getListDataFn:async function(){
		let esObj = {
			query: _this.searchData.keyword,
			currPageNo : _this.tablePageData.currPageNo,
			pageSize : _this.tablePageData.pageSize
		}
		console.log(esObj)
		await _this.$http.post('/bms/search/pageSearch',esObj).then(async res=>{
			if(_this.tablePageData.currPageNo==1){
				_this.listData = res.rows;
			}else{
				_this.listData = [..._this.listData,...res.rows];
			}
			console.log(_this.listData)
			_this.isLoad = false;
			_this.listLoad = false;
		})
	}
	// getListDataFn:async function(){
	// 	let getData = {
	// 		rows: _this.tablePageData.pageSize,
	// 		page: _this.tablePageData.currPageNo,
	// 		type: _this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1 ? '' : 'company',
	// 		query: {..._this.searchData}
	// 	}
	// 	await _this.$api.getHandleBussDataList(getData).then(async res=>{
	// 		_this.listData = res.rows;
	// 		_this.listLoad = false;
	// 		_this.isLoad = false;
	// 	})
	// }
}