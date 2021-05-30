import Vue from 'vue';
let _this = null;
export default {
	//初始化
	init:function(_this_){
		_this = _this_;
		if(_this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
			_this.searchData.grqch = _this.grInfo.grqch;
			_this.searchData.zjhm = _this.grInfo.zjhm;
			_this.searchData.dqdwlb = _this.grInfo.dwinfo.dwlb;
		}else if(_this.$bit.isStaffFn()==='是'){
			_this.searchData.grqch = '';
			_this.searchData.zjhm = '';
			_this.searchData.dqdwlb = _this.grInfo.dwinfo.dwlb;
		}else{
			_this.searchData.grqch = _this.grInfo.dwinfo.dwqch;
			_this.searchData.zjhm = _this.grInfo.dwinfo.zjhm;
			_this.searchData.dqdwlb = _this.grInfo.dwinfo.dwlb;
		}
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
				show:false,
				keywordArr:[{label:'全称',value:'grqch'},{label:'证件号码',value:'zjhm'}]
			},
			switchArea:{
				show:false
			},
			btnArea:{
				show:false,
				tip:'请仔细核对以上信息',
				btns:[
					{
						text:'申请',
						fn:()=>{
							console.log(_this.listSelectArr)
						}	
					}
				]
			}
		}
		if(_this.$bit.isStaffFn()==='是'){
			_this.pageSetData.searchArea.show = true;
		}
		if(_this.versionType.indexOf('盐城')!=-1){
			if((_this.ywdy.hddy.hdczqllb==='所有权'&&_this.ywdy.hddy.hdbgdnr.indexOf('转移')!=-1)&&(_this.ywdy.hddy.llywmc.indexOf('现房')!=-1||_this.ywdy.hddy.llywmc.indexOf('存量房')!=-1)){
				_this.pageSetData.switchArea.show = true;
			}
		}
	},
	//页面区域高度设置
	pageSetAreaHeightFn:function(){
		let scrollRefH = _this.$refs.scrollRef.offsetHeight,
				tipRefH = _this.$refs.tipRef.offsetHeight,
				searchRefH = _this.$refs.searchRef.offsetHeight,
				switchRefH = _this.$refs.switchRef.offsetHeight,
				btnRef = _this.$refs.btnRef.offsetHeight;
		_this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
		_this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH+tipRefH+searchRefH+switchRefH+btnRef}px)`;
		_this.resultRefH = _this.$refs.resultRef.offsetHeight;
		console.log(scrollRefH,tipRefH,searchRefH,switchRefH,btnRef,_this.$refs.resultRef.offsetHeight)
	},
	//列表头部
	headersFn:function(){
		if(_this.ywdy){
			if(_this.ywdy.hddy.sjywmc.indexOf('存量房')!=-1||_this.ywdy.hddy.sjywmc.indexOf('现房')!=-1){
				_this.headers = [
					{text: ' 权利人 ',align: 'center',value: 'grqch'},
					{text: '坐落',align: 'center',value: 'zl'},
					{text: '是否已查封',align: 'center',value: 'sfcf'},
					{text: '是否已抵押',align: 'center',value: 'sfdy'},
					{text: '是否已落宗',align: 'center',value: 'hdjdydm'},
					{text: '规划用途',align: 'center',value: 'ghyt'},
					{text: '备注',align: 'center',value: 'bz'}
				];
				if(_this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') == -1){
					_this.headers.push({text: '操作',align: 'center nowrap',value: 'btns'});
				}else{
					_this.headers.push({text: '是否抵押',align: 'center',value: 'sfcjdyyw'},{text: '操作',align: 'center nowrap',value: 'btns'});
				}
			}else if(_this.ywdy.hddy.sjywmc.indexOf('期房')!=-1){
				_this.headers = [
					{text: '小区/院号',align: 'center',value: 'xqyh'},
					{text: '坐落',align: 'center',value: 'zl'},
					{text: '操作',align: 'center nowrap',value: 'btns'}
				];
			}
		}
	},
	//获取业务定义
	getYwdyFn:async function (callback){
		_this.listLoad = true;
		_this.isLoad = true;
		await _this.$loading.show();
		await _this.$api.getYwdy({ ywmcxh: _this.ywxh }).then(async res => {
				_this.ywdy = res;
				if (_this.ywdy.ywxl.length == 0) {
					_this.ywdy.ywxl.push(_this.ywdy.hddy);
				}
				await this.headersFn();
				await this.pageSetAreaShowFn();
				if(_this.$bit.isStaffFn()==='是'){
					_this.listLoad = false;
					_this.isLoad = false;
					await _this.$loading.hide();
				}else{
					await this.getListDataFn();
				}	
				let timer = setTimeout(()=>{
					clearTimeout(timer);
					this.pageSetAreaHeightFn();
				},0)
				if (callback) {
					callback();
				}
			});
	},
	//获取列表数据
	getListDataFn:async function(){
		let url;
		let postData = {..._this.searchData, ywxh: _this.ywxh, ..._this.tablePageData,...{dqdwlb:_this.grInfo.dqdwlb,llywmc:_this.ywdy.hddy.llywmc}}
		if(_this.ywdy.hddy.llywmc.indexOf('存量房') != -1){
			postData.houseType = '存量房';
			url = '/v2/business/bdc/house/list';
		}else if(_this.ywdy.hddy.llywmc.indexOf('现房') != -1){
			url = '/spxf/business/house/list';
		}else if(_this.ywdy.hddy.llywmc.indexOf('期房') != -1){
			url = '/businesslpb/getLpbZh1';
		}
		
		//获取数据
		await _this.$http.post(url,postData,{ bitload: false }).then(async res=>{
			_this.listData = res.filter(val=>{val.uuid = _this.$bit.uuid(); return val;});
			_this.listLoad = false;
			_this.isLoad = false;
			await _this.$loading.hide();
		})
	},
	//存量房获取数据
	getClfDataFn:function(){
		
	},
	//期房获取数据
	getQfDataFn:function(){
		
	},
	//现房获取数据
	getXfDataFn:function(){
		
	},
	cs:function(){
		console.log(2,_this.searchData)
	}
}