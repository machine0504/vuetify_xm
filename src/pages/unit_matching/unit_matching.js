import Vue from 'vue';
let _this = null;
export default {
	//初始化
	init: async function (_this_, header) {
		_this = _this_;
		let size = Math.ceil(window.innerHeight / 50) + 2;
		console.log('pagesize', size);
		_this.tablePageData.pageSize = size > 5 ? size : 5;
		await this.headersFn(header);
		await this.getListDataFn();
		let timer = setTimeout(() => {
			clearTimeout(timer);
			this.pageSetAreaHeightFn();
		}, 0)
	},
	//页面区域高度设置
	pageSetAreaHeightFn: function () {
		let scrollRefH = _this.$refs.scrollRef ? _this.$refs.scrollRef.offsetHeight : 0,
			tipRefH = _this.$refs.tipRef ? _this.$refs.tipRef.offsetHeight : 0,
			searchRefH = _this.$refs.searchRef ? _this.$refs.searchRef.offsetHeight : 0,
			switchRefH = _this.$refs.switchRef ? _this.$refs.switchRef.offsetHeight : 0,
			btnRef = _this.$refs.btnRef ? _this.$refs.btnRef.offsetHeight : 0;
		_this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
		_this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH + tipRefH + searchRefH + switchRefH + btnRef}px)`;
		_this.resultRefH = _this.$refs.resultRef.offsetHeight;
		if (_this.$bit.deviceType === 'PC') {
			try {
				_this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `calc(100% + 17px)`;
			} catch (e) {
				//TODO handle the exception
			}
		} else {
			try {
				_this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
			} catch (e) {
				//TODO handle the exception
			}
		}
	},
	//列表头部
	headersFn: function (header) {
		_this.headers = header
	},
	//获取列表数据
	getListDataFn: async function () {
		let esObj = {
			startDate: _this.startTime,
			endDate: _this.endTime,
			zl: _this.zl,
			currPageNo: _this.tablePageData.currPageNo,
			pagesize: _this.tablePageData.pageSize,
		}
		await _this.$http.post(`/adiAllPost/bit-bdcdyh-relation`, {
			CURRPAGENO: esObj.currPageNo,
			PAGESIZE: esObj.pagesize,
			ZL: esObj.zl,
			STARTDATE: esObj.startDate,
			ENDDATE: esObj.endDate
		}).then(async res => {
			res.FWXX.forEach(item => {
				if (item.BDCDYDM) {
					item.disabled = true
				}
			})
			if (_this.tablePageData.currPageNo == 1) {
				_this.listData = [];
				_this.listData = res.FWXX
			} else {
				_this.listData = [..._this.listData, ...res.FWXX];
			}
			console.log(_this.listData)
			let header = []
			header.push(
				{ text: '不动产单元号', align: 'center nowrap', value: 'input' },
				{ text: '房屋id', align: 'center nowrap', value: 'FWBM', width: '100px' },
				{ text: '房屋坐落', align: 'center nowrap', value: 'FWZL', width: '120px' },
				{ text: '楼层', align: 'center nowrap', value: 'ZCS', width: '100px' },
				{ text: '建筑面积', align: 'center nowrap', value: 'JZMJ', width: '100px' },
				{ text: '规划用途', align: 'center nowrap', value: 'FWYT', width: '100px' },
				{ text: '开发商名称', align: 'center nowrap', value: 'JYZQC', width: '120px' }
			)
			this.headersFn(header)
			_this.isLoad = false;
			_this.listLoad = false;
		})
	}
}