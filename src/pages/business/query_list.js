import Vue from 'vue';
let _this = null;
export default {
	init:(_this_)=>{
		_this = _this_;
		console.log(_this,123)
	},
	pageSetInitFn:()=>{
		let scrollRefH = _this.$refs.scrollRef.offsetHeight,
				tipRefH = _this.$refs.tipRef.offsetHeight,
				searchRefH = _this.$refs.searchRef.offsetHeight,
				switchRefH = _this.$refs.switchRef.offsetHeight,
				btnRef = _this.$refs.btnRef.offsetHeight;
		_this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
		_this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH+tipRefH+searchRefH+switchRefH+btnRef}px)`;
		_this.resultRefH = _this.$refs.resultRef.offsetHeight;
		console.log(scrollRefH,tipRefH,searchRefH,switchRefH,btnRef,_this.$refs.resultRef.offsetHeight)
	}
}