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
		//列表条数
		let size = Math.ceil(window.innerHeight/50)+2;
		console.log('pagesize',size)
		_this.tablePageData.pageSize = 5;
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
							this.applyFn(_this.listSelectArr);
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
		if(_this.middlemanData.isMiddleman===true){
			_this.pageSetData.tipArea.text1 = `${_this.middlemanData.userinfo.grqch}(${_this.middlemanData.dwinfo.dwqch})邀请您,授权:`;
			_this.pageSetData.tipArea.text2 = `${_this.nameExit(_this.ywdy.hddy.sjywmc)}`;
			_this.pageSetData.tipArea.show = true;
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
					{text: '小区/院号',align: 'center',value: 'xq'},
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
				await this.getMiddlemanDataFn(async ()=>{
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
				})	
			});
	},
	//获取中介信息
	getMiddlemanDataFn:async function(callback){
		if(_this.middlemanData.isMiddleman===true){
			await _this.$http.post('/v2/business/getInfoByToken', { tokenInfo:_this.middlemanData.tokenInfo},{bitload:false}).then(async res=>{
				_this.middlemanData.dwinfo = res.dwinfo;
				_this.middlemanData.userinfo = res.userinfo;
				if (callback) {
					callback();
				}
			})
		}else{
			if (callback) {
				callback();
			}
		}	
	},
	//获取列表数据
	getListDataFn:async function(connect){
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
			if(connect==true){
				if(_this.ywdy.hddy.llywmc.indexOf('期房') != -1){
					_this.listData = [..._this.listData,...res.zh1.filter(val=>{val.uuid = _this.$bit.uuid(); return val;})];
				}else{
					_this.listData = [..._this.listData,...res.filter(val=>{val.uuid = _this.$bit.uuid(); return val;})];
				}
			}else{
				if(_this.ywdy.hddy.llywmc.indexOf('期房') != -1){
					_this.listData = res.zh1.filter(val=>{val.uuid = _this.$bit.uuid(); return val;});
				}else{
					_this.listData = res.filter(val=>{val.uuid = _this.$bit.uuid(); return val;});
				}
				
			}
			_this.listLoad = false;
			_this.isLoad = false;
			console.log(_this.listData)
			await _this.$loading.hide();
		})
	},
	//申请
	applyFn:async function(selectArr){
		//判断：（选择长度大于1时）
		//1. 有且只有一个是住宅 其他的为车库或则车位
		//2.排序，将住宅放在第一个 以确保申请时，生成的业务编号第一个是住宅的，后续车库/车位的关联业务编号是住宅的，
		//即车库挂在住宅上
		await _this.$loading.show();
		if(selectArr.length>1){
			let iszz = false;//是否是住宅
			let zzNo = 0;//住宅套数
			let hasQT = false;//是否有其他
			selectArr.forEach(val => {
				if (val.ghyt && val.ghyt.indexOf('住宅') != -1) {
					iszz = true;
					zzNo++;
				} else if ((val.ghyt && val.ghyt.indexOf('车库') == -1 && val.ghyt.indexOf('车位') == -1) || !val.ghyt) {
					hasQT = true;
				}
			});
			if (!iszz) {
				await _this.$loading.hide();
				await _this.$confirm(`请选择一套住宅!`, [{ text: '知道了' }]);
				return false;
			}
			if (zzNo != 1) {
				await _this.$loading.hide();
				await _this.$confirm(`只能有一套住宅!`, [{ text: '知道了' }]);
				return false;
			}
			if (hasQT) {
				await _this.$loading.hide();
				await _this.$confirm(`只能选择住宅和车库(或车位)!`, [{ text: '知道了' }]);
				return false;
			}
			//排序
			selectArr.sort(a => {
				if (a.ghyt.indexOf('住宅') != -1) {
					return -1;
				} else {
					return 1;
				}
			});	
		}
		//判断能否出售
		if(selectArr.length>0){
			let canNext = true;
			let tipTxt = '';
			selectArr.forEach((val, index) => {
				if (!val.infoComplete || val.infoComplete != true) {
					canNext = false;
					tipTxt = val.infoCompleteTips;
				}
				//买卖抵时
				if (_this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
					if (!val.sfcjdyyw || (val.sfcjdyyw != '是' && val.sfcjdyyw != '否')) {
						canNext = false;
						tipTxt = '请勾选车位是否抵押!';
					}
				}
				//多套时,权利人必须一致
				if (index > 0) {
					if(_this.$bit.isGRFn(val)){
						if(!(_this.$bit.isAequalB(val.grqch, selectArr[0].grqch)&&_this.$bit.isAequalB(val.zjlb, selectArr[0].zjlb)&&_this.$bit.isAequalB(val.zjhm, selectArr[0].zjhm))){
							canNext = false;
							tipTxt = '多套不动产的权利人应一致!';
						}
					}else{
						if(!_this.$bit.isAequalB(val.grqch, selectArr[0].grqch)){
							canNext = false;
							tipTxt = '多套不动产的权利人应一致!';
						}
					}
				}
			});
			console.log(canNext,tipTxt)
			if(canNext){
				selectArr.forEach(async (val,index)=>{
					let yzData = {};
					yzData.ywxh = _this.ywxh;
					yzData.fwxx = [..._this.selected];
					await _this.$http.post('/v2/business/validateCanDone', yzData).then(async response=>{
						//可以生成业务
						let data = {ywxh: _this.ywxh,...val,...{dqdwlb:_this.grInfo.dqdwlb,llywmc:_this.ywdy.hddy.llywmc}};
						await _this.$http.post('/businesslpb/getHouseDetail',data,{bitload:false}).then(async res=>{
							let indexModulesData = await _this.$bit.modulesDataFn(res);
							indexModulesData.ywxh = _this.ywxh;
							if(_this.$route.query.ywxlxh){
								indexModulesData.hd.ywxlxh = _this.$route.query.ywxlxh;
								indexModulesData.hd.ywxlxhAbled = false;
							}else{
								indexModulesData.hd.ywxlxh = _this.ywdy.ywxl[0].ywdyxh;					
							}			
							indexModulesData.sfcjdyyw = val.sfcjdyyw;
						})
					})
				})
			}else{
				await _this.$loading.hide();
				await _this.$confirm(`${tipTxt}`, [{ text: '知道了' }]);
				return false;
			}
		}else{
			await _this.$loading.hide();
			await _this.$confirm(`请选择不动产!`, [{ text: '知道了' }]);
			return false;
		}	
	},
	cs:function(){
		console.log(2,_this.searchData)
	}
}