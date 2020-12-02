<template>
  <div class="div-capture-device-tl">
		<template v-if="gpyShow">
			<div class="div-gaopaiyi">
				<div class="div-gaopaiyi-title">
					<div style="line-height: 30px;"><span>当前附件名称: </span><span style="color: red;font-weight: 700;">{{indexData.wjmc}}</span></div>
					<div style="width: 490px;height: 365px;">
						<object id="CmCaptureOcx" type="application/xhanhan-activex" clsid="{3CA842C5-9B56-4329-A7CA-35CA77C7128D}" height="365px" width="490px"></object>
					</div>
					<div>
						<span style="display: flex;justify-content: space-between;align-items: center;margin: 5px;">
							<v-btn large color="primary" @click="StartVideo">启动</v-btn>
							<v-btn large color="primary" @click="changeDeviceFn">切换</v-btn>
							<v-btn large color="primary" @click="quitFn">退出</v-btn>
						</span>
						<span style="display: flex;justify-content: space-around;align-items: center;margin:30px 5px 5px;">
							<v-btn :disabled="+index==0" x-large color="primary" @click="preFn">上一项</v-btn>
							<v-btn x-large color="primary" @click="CaptureFn">拍照</v-btn>
							<v-btn :disabled="+index==data.length-1" x-large color="primary" @click="nextFn">下一项</v-btn>
						</span>
					</div>
				</div>
			</div>
			</template>
			<template v-if="sxtShow">
				<div class="div-gaopaiyi">
					<div class="div-gaopaiyi-title">
						<div style="line-height: 30px;"><span>当前附件名称: </span><span style="color: red;font-weight: 700;">{{indexData.wjmc}}</span></div>
						<div style="width: 490px;height: 365px;" id="my_camera">
							<video id="thisVideo" style="width: 490px; height: 365px; outline: 1px solid red;" autoplay="autoplay"></video>
						</div>
						<div>
							<span style="display: flex;justify-content: space-between;align-items: center;margin: 5px;">
								<v-btn disabled large color="primary">启动</v-btn>
								<v-btn large color="primary" @click="changeDeviceFn">切换</v-btn>
								<v-btn large color="primary" @click="quitFn">退出</v-btn>
							</span>
							<span style="display: flex;justify-content: space-around;align-items: center;margin:30px 5px 5px;">
								<v-btn :disabled="+index==0" x-large color="primary" @click="preFn">上一项</v-btn>
								<v-btn x-large color="primary" @click="CaptureFn1">拍照</v-btn>
								<v-btn :disabled="+index==data.length-1" x-large color="primary" @click="nextFn">下一项</v-btn>
							</span>
						</div>
					</div>
				</div>
			</template>
	</div>
</template>
<script>
export default {
	name:'captureDeviceTl',
  data() {
    return {
		mediaDevices:null,
		thisVideo:null,
		index:0,
		indexData:{
			wjmc:'',
			wjxh:''
		},
		gpyShow:true,
		sxtShow:false,
		opentIndex:null
    };
  },
  props: {
		data:{
			type: Array,
			default: ()=>{
				return []
			}
		},
		ywxh:{
			type:String,
			default:''
		},
		ywxlxh:{
			type:String,
			default:''
		},
		ywbh:{
			type:String,
			default:''
		},
		zjhm:{
			type:String,
			default:''
		},
		grqch:{
			type:String,
			default:''
		},
  },
	created() {
        // this.$http.get(`/file/getUploadListByYwxh?ywxh=15991`).then(res => {
		// 	console.log("getUploadListByYwxh");
        //   	console.log(res);
		// 	this.data = res;
		// 	if(this.data.length>0){
		// 		this.indexData.wjmc = this.data[this.index].wjmc;
		// 		this.indexData.wjxh = this.data[this.index].wjxh;
		// 	}
		// });
		if(this.data.length>0){
			this.indexData.wjmc = this.data[this.index].wjmc;
			this.indexData.wjxh = this.data[this.index].wjxh;
		}
	},
	mounted() {
		if(this.gpyShow){
			window.CmCaptureOcx.Initial();
		}
		if(this.sxtShow){
			this.StartVideo1();
		}
	},
  methods: {
		//启动
		StartVideo(){
			let res1 = window.CmCaptureOcx.Initial();
			console.log('初始化1:',res1)
			
			this.opentIndex = null;
			let total = window.CmCaptureOcx.GetDevCount();
			for( let i = 0 ; i < total ; i++ ){
			    var DevEle = window.CmCaptureOcx.GetDevFriendName(i);
			    if(DevEle=="Document Camera"){
			        this.opentIndex=i;
			    }
			}
			if(this.opentIndex == null){
				alert('未检测到高拍仪设备,请确认设备连接正常!');
				return false;
			}
			
			let res2 = window.CmCaptureOcx.StartRun(this.opentIndex);
			console.log('初始化2:',res2)
			
			let res3 = window.CmCaptureOcx.SetResolution(5);
			console.log('初始化3:',res3)
			
			let res4 = window.CmCaptureOcx.SetFileType(1);
			console.log('初始化4:',res4)
			
			let res5 = window.CmCaptureOcx.SetImageColorMode(0);
			console.log('初始化5:',res5)
		},
		StartVideo1(){
			window.Webcam.set({
				width: 490,
				height: 365,
				dest_width: 490,
				dest_height: 365,
				image_format: 'jpeg',
				jpeg_quality: 90
			});
			window.Webcam.attach('#my_camera');
		},

		//拍照
		CaptureFn(){
			let base64 = window.CmCaptureOcx.CaptureToBase64();
			if(base64){
				this.$http.post("/file/upload", {
					ywxh: this.ywxh,
					ywxlxh: this.ywxlxh,
					zjxh: this.indexData.wjxh,
					ywbh: this.ywbh,
					zjmc: this.indexData.wjmc,
					suffix:"jpg",
					czzt: this.grqch,
					czztdm: this.zjhm,
					sm:"预收材料",
					imgdata: base64
				}).then(res => {
					this.$emit('upload',{wjxh:this.indexData.wjxh,res:res})
				});
			}
		},
		CaptureFn1(){
			let _this = this;
			window.Webcam.snap(function(data_uri) {
				if(data_uri){
					_this.$http.post("/file/upload", {
						zjxh: _this.indexData.wjxh,
						ywbh: _this.ywbh,
						zjmc: _this.indexData.wjmc,
						imgdata: data_uri.split(',')[1]
					}).then(res => {
						_this.$emit('upload',{wjxh:_this.indexData.wjxh,res:res})
					});
				}
			});
		},
		//上一项
		preFn(){
			if(+this.index>0){
				+this.index--;
				this.indexData.wjmc = this.data[this.index].wjmc;
				this.indexData.wjxh = this.data[this.index].wjxh;
				console.log('当前附件:',JSON.stringify(this.indexData))
			}
		},
		//下一项
		nextFn(){
			if(+this.index<this.data.length-1){
				+this.index++;
				this.indexData.wjmc = this.data[this.index].wjmc;
				this.indexData.wjxh = this.data[this.index].wjxh;
				console.log('当前附件:',JSON.stringify(this.indexData))
			}
		},
		//退出
		quitFn(){
			if(window.CmCaptureOcx&&window.CmCaptureOcx.EndVideo){
				window.CmCaptureOcx.EndVideo();
			}
			if(window.CmCaptureOcx&&window.CmCaptureOcx.Destory){
				window.CmCaptureOcx.Destory();
			}
			 window.Webcam.reset()
			 this.$emit('hide')
		},
		//切换
		changeDeviceFn(){
			if(this.gpyShow){
				if(window.CmCaptureOcx&&window.CmCaptureOcx.EndVideo){
					window.CmCaptureOcx.EndVideo();
				}
				if(window.CmCaptureOcx&&window.CmCaptureOcx.Destory){
					window.CmCaptureOcx.Destory();
				}
				this.gpyShow = false;
				this.sxtShow = true;
				setTimeout(()=>{
					this.StartVideo1();
				},0)
				
			}else{
				this.gpyShow = true;
				this.sxtShow = false;
				window.Webcam.reset()
				setTimeout(()=>{
					window.CmCaptureOcx.Initial();
					this.StartVideo();
				},0)
			}
		}
  }
};
</script>
<style lang="scss" scoped>
	.div-capture-device-tl{
		position: fixed;
		top: 60px;
		right: 16px;
		width: 490px;
		height: 560px;
		z-index: 90;
		background-color: #dbdbdb;
		border-radius: 2px;
	}
</style>