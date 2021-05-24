import Vue from 'vue';
let _this = null;
export default {
	//初始化
	init:function(_this_){
		_this = _this_;
		console.log(this)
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
				keywordArr:[{label:'全称',value:'grqch'},{label:'证件号码',value:'zjhm'},{label:'不动产单元号',value:'hdjdydm'}]
			},
			switchArea:{
				show:true
			},
			btnArea:{
				show:false,
				tip:'请仔细核对以上信息',
				btns:[
					{
						text:'申请',
						fn:()=>{
							console.log(this.resultRefH)
						}	
					}
				]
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
					{text: '权利人',align: 'center',value: 'grqch'},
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
		await _this.$api.getYwdy({ ywmcxh: _this.ywxh }).then(async res => {
				_this.ywdy = res;
				if (_this.ywdy.ywxl.length == 0) {
					_this.ywdy.ywxl.push(_this.ywdy.hddy);
				}
				await this.headersFn();
				await this.pageSetAreaShowFn();
				await this.getListDataFn();
				_this.isLoad = false;
				if (callback) {
					callback();
				}
			});
	},
	//获取列表数据
	getListDataFn:function(){
		_this.listData = [
			{
				grqch:'王小天',
				zl:'成都市新津区希望路66号',
				sfcf:'否',
				sfdy:'是',
				hdjdydm:'1254632545GB5478965412358745',
				ghyt:'住宅',
				bz:'贷款买房',
			},
			{
				grqch:'王小天1',
				zl:'成都市新津区希望路66号1',
				sfcf:'否',
				sfdy:'是',
				hdjdydm:'1254632545GB5478965412358741',
				ghyt:'住宅1',
				bz:'贷款买房1',
			}
		]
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