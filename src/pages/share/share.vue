<template>
	<v-container class="pa-5 pa-md-6 pa-lg-10" style="display: flex;justify-content: center;align-items: center;" v-if="!isLoad">
		<v-card max-width="450" elevation="12" style="position: relative;width: 100%;">
			<div  v-if="versionType.indexOf('重庆')!=-1" @click="backDetail" class='close-box'>
				<img class='delete-img' src='../../assets/delete.png'  />
			</div>
			<v-row class="ma-0 px-5" justify="center" style="padding-top:20px;flex-direction: column;align-items:center">
				<template v-if="shareConfig">
					<div class="t" v-if="shareConfig.config1">
						<div class="l">
							<span>{{ shareConfig.config1 }}</span>
						</div>
						<div class="r">
							<span>{{ shareConfig.config2 }}</span>
						</div>
					</div>
					<div class="t" v-if="shareConfig.config11">
						<div class="l">
							<span>{{ shareConfig.config11 }}</span>
						</div>
						<div class="r">
							<span>{{ shareConfig.config22 }}</span>
						</div>
					</div>
					<div class="b" style="text-align: center;" v-if="shareConfig.config4">{{shareConfig.config4}}</div>
					<div class="b" v-if="shareConfig.config3"><bit-tip redBold :tip="shareConfig.config3" center></bit-tip></div>
					<div class="b" style="text-align: center;" v-if="tlShareTitle&&versionType.indexOf('铜陵')!=-1">{{tlShareTitle}}</div>
				</template>
			</v-row>
			<v-row class="ma-0" justify="center">
				<v-img class="white--text align-end" :src="shareUrl" max-width="300" max-height="300" :class="uuid"></v-img>
			</v-row>
			<v-row class="ma-0" justify="center">
				<v-card-actions>
					<v-btn v-if="deviceType=='Mobile'&&versionType.indexOf('邢台')==-1&&!wx_hj" color="indigo" class="ma-2 white--text" outlined @click="shareFn">
						<v-icon right dark>mdi-share-variant</v-icon>
						分享给微信好友
					</v-btn>
					<v-btn v-if="deviceType=='Mobile'&&versionType.indexOf('邢台')!=-1||wx_hj" color="indigo" class="ma-2 white--text" outlined @click="downloadFn">
						<v-icon right dark>mdi-cloud-download</v-icon>
						保存至本地相册
					</v-btn>
					<!-- 强哥测试使用 判断条件:PC-测试环境 -->
					<button v-if="deviceType=='PC'" :class="uuid+'.jpg'" @click="downloadImg" style="background-color: #ccc;padding: 8px;border-radius: 8px;color: #fff;">下载二维码</button>
				</v-card-actions>
			</v-row>
			<!-- <v-row class="ma-0" justify="center">
				<v-card-actions><bit-tip tip="温馨提示:请保存此二维码图片,以便后续使用" center></bit-tip></v-card-actions>
			</v-row> -->
			<v-row v-if="versionType.indexOf('重庆')!=-1" class="ma-0" justify="center">
				<v-card-actions><bit-tip tip="渝快办:进入愉悦生活专区,“住”购房服务板块,点击“更多”,二手房交易,点击扫一扫" center></bit-tip></v-card-actions>
			</v-row>
			<div class="mt-2" style="display: flex;justify-content:center;align-items: center; width: 100%;margin-bottom:10px;">
				<v-btn v-if="versionType.indexOf('重庆')!=-1&&shareConfig&&shareConfig.buttonControl&&shareConfig.buttonControl!='房源委托申请'" style="margin-right:5px" class="px-3" large dark color="#1976d2" @click="backDetail">返回详情</v-btn>
				<v-btn v-if="versionType.indexOf('重庆')<0&&shareConfig&&shareConfig.buttonControl&&!shareConfig.buttonControl" class="px-3" large dark color="#FF9652" @click="returnIndex">返回首页</v-btn>
				<v-btn v-if="versionType.indexOf('重庆')!=-1&&shareConfig&&shareConfig.buttonControl&&shareConfig.buttonControl!='房源委托'" class="px-3" large dark color="#1976d2" @click="returnIndex">返回首页</v-btn>
				<v-btn v-if="shareConfig&&shareConfig.buttonControl&&shareConfig.buttonControl=='房源委托'" class="px-3" large dark color="#1976d2" @click="buttonControlClick">返回列表</v-btn>
			</div>
		</v-card>
	</v-container>
</template>
<script>
/*eslint-disable*/
import axios from 'axios';
export default {
	data() {
		return {
			deviceType:'',
			isLoad: true,
			shareConfig: null,
			shareContent: '',
			shareUrl: '',
			versionType:window.baseConfig.versionType,
			wx_hj:false,//小程序环境
			see:null,
			uuid:'',
			tlShareTitle:'',
			modulesData:{},
			confirmData:{}
		};
	},

	
	async created() {
		this.uuid=this.$bit.uuid()
		if(window.__wxjs_environment == 'miniprogram'){
			this.wx_hj=true
		}
		this.deviceType = this.$bit.deviceType;

		window.scrollTo(0, 50);
		if (this.$route.query.share) {
			this.shareContent = decodeURIComponent(this.$route.query.share);
			this.getCodeUrlFn();
		}
		if (this.$route.query.shareType) {
			this.shareConfig = JSON.parse(this.$bit.session.getItem(this.$route.query.shareType));
		}
		if(this.versionType.indexOf('铜陵')!=-1){
			if(this.shareConfig.config22){
				await this.$api.getRightHolderConfirmData({ ywbh: `${this.shareConfig.config22}` }).then(async res => {
					await this.$http.get( `/v2/business/queryDetailData?ywbh=${this.shareConfig.config22}`).then(async res1 => {
						await this.$http.get(`/ywdy/getYwdy?ywmcxh=${res1.ywxh}`).then(async res2=>{
							this.modulesData = await this.$bit.modulesDataFn(res1);
							this.confirmData = await this.$bit.confirmDataFn(res, this.modulesData, res2.hddy);
							if(this.confirmData.isFQR=='是'&&this.confirmData.ydQlrLen>1&&this.confirmData.yd_brsfty == '同意'){
								this.tlShareTitle='温馨提示:共有人扫码同意后,请关闭该二维码，然后再分享新的二维码给买方确认合同!'
							}
						})
					})
				})
			}
		}
		try{
			if(this.versionType.indexOf('重庆')>=0){
                this.newsse()
			}
		}catch(e){
			console.log(e)
		}
		
	},
	async beforeRouteLeave(to, from, next) {
		try{
			if(this.see){
				this.see.close()
				let type = this.configsse()
				let urltext = window.baseConfig.baseUrl
				let urlsend = urltext.split('/ii-ui')[0] + '/message-push/message/sse/message/dispatcher/close'
				axios.post(urlsend,
					{type:type,ywbh:this.shareConfig.config22},
					{headers: {  'AITTUSERTOKEN':  window.localStorage.getItem('isToken') ?  window.localStorage.getItem('isToken') : ''}}
				) 
			}
		}catch(e){
			
		}
		
		if (this.$route.query.shareType) {
			await this.$bit.session.removeItem(this.$route.query.shareType);
		}
		next();
	},
	methods: {
		downloadImg(){
			// let link=document.createElement('a')
			// link.href=this.shareUrl
			// link.download='image.jpg'
			// document.body.appendChild(link)
			// link.click()
			// document.body.removeChild(link)
			const canvas=document.createElement('canvas')
			const ctx = canvas.getContext('2d')
			const img = new Image()
			const that=this
			img.crossOrigin = 'Anonymous'
			img.onload = function() {
				canvas.width = this.width
				canvas.height = this.height
				ctx.drawImage(this, 0, 0)
				const dataURL = canvas.toDataURL('image/jpeg')
				const a = document.createElement('a')
				a.href = dataURL
				a.download = `${that.uuid}.jpg`
				// that.uuid=that.$bit.uuid()
				a.click()
			}
			img.src = this.shareUrl
		},
		buttonControlClick(){
			if(this.shareConfig.buttonControl=='房源委托'){
				this.$router.replace('/list_clf_zjwt')
			}else if(this.shareConfig.buttonControl=='房源发布'){
				this.$router.replace('/list_clf_zjfb?ywxh=80033')
			}
		},
		backDetail(){
			if(this. shareConfig.config2=='房源委托申请'){
                this.$router.replace(`/fwwt_xq?ywbh=${this.shareConfig.config22}&ywxh=${80020}`)
			}else{
                this.$router.back()
			}
			
		},
		newsse(){
			let that = this
			let urltext = window.baseConfig.baseUrl
			let type = this.configsse()
			let url  = ''
			if(this.versionType.indexOf('测试')){
                url = urltext.split('/ii-ui')[0] + `/message-push/message/sse/connect/${type}/${this.shareConfig.config22}`
			}else{
                url = urltext.split('/ii-ui')[0] + `/message-push/message/sse/connect/${type}/${this.shareConfig.config22}`
			}
			this.sse = new EventSource(url)
			this.sse.onopen = function (event) { // 与服务器连接成功回调
			    console.log(event)
			}
			this.sse.onerror = function (error) { // 监听错误
			    console.log(error)
			}
			this.sse.onmessage  = function (e) { // 监听消息
			    console.log(e)
			    if(e.data=='fywtsubmit'){
					that.$confirm('房源委托已办理成功,是否继续办理买卖业务!', [
						{text: '取消',onPress: async () => {
									that.$bit.router.replace('/index');
								}
						},
						{text: '确定',onPress: async () => {
								
								}
						}
						]);
					}
				if(e.data=='fywtno'){
					that.$router.push({path:'/fwwt_xq',query:{ywbh:that.shareConfig.config22,ywxh:80020}})
				}
			}
		},
		configsse(){
			if(this.shareConfig.config2){
				return 'fywt'
			}
		},
		returnIndex(){//返回首页
			this.$router.replace('/index');
		},
		returnFn(){
			this.$router.back();
		},
		//获取code图片
		async getCodeUrlFn() {
			await this.$loading.show();
			//承载页
			let sharePageURL = window.baseConfig.versionUrl.replace('/apk/version.json', '/html/index.html');
			let codeContent = encodeURIComponent(`${sharePageURL}?scheme_param=${encodeURIComponent(this.shareContent)}`);
			//字符串
			let codeUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent(this.shareContent)}`;
			if(window.baseConfig.versionType.indexOf('铜陵')!=-1){
				this.shareUrl = codeUrl;
			}else{
				this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${codeContent}`;
			}
			console.log('shareUrl1',this.shareUrl)
			this.isLoad = false;
			await this.$loading.hide();
		},
		shareFn() {	
			console.log('shareUrl2',this.shareUrl)
			window.bitPlugins.bitShare({ imageUrl: this.shareUrl });
		},
		//邢台app保存图片至本地相册
		downloadFn(){
			if(window.__wxjs_environment == 'miniprogram'){
				// let img = new Image()
                // img.src = this.shareUrl //这里是图片的src
                // img.crossOrigin = 'anonymous' //The opeartaion is insecure , 其他跨域问题自行代理解决.
				// img.onload = ()=> {
                //     let canvas = document.createElement('canvas')
                //     canvas.width = img.width
                //     canvas.height = img.height
                //     let ctx = canvas.getContext('2d')
                //     ctx.drawImage(img, 0, 0)
                //     let imgBase64Data = canvas.toDataURL('image/jpeg', 1) //这里就拿到了base64
				// 	console.log('miniprogram',imgBase64Data)
                //     this.$wx.miniProgram.postMessage({
                //         data: {
                //             imgData: imgBase64Data // 刚才拿到的base64 数据
                //         }
                //     })
                //     this.$wx.miniProgram.switchTab({
                //         url: '/pages/index/index'
                //     }) //注意这里.
                // }
				window.bitPlugins.bitShare({ imageUrl: this.shareUrl });
			}else{
				var img=this.shareUrl
				var image=new Image()
				image.crossOrigin = '';//允许跨域
				image.src=img
				image.onload=()=>{
					var base64 = this.getBase64Image(image);
					window.bitPlugins.getPhoto(base64).then(res=>{
						this.$message.success(res)
					});
				}
			}
		},
		//在线地址图片转base64
		getBase64Image(img) {
			var canvas = document.createElement("canvas");
			canvas.width = img.width;
			canvas.height = img.height;
			var ctx = canvas.getContext("2d");
			ctx.drawImage(img, 0, 0, img.width, img.height);
			var dataURL = canvas.toDataURL("image/png");
			return dataURL;
		}
	}
};
</script>
<style lang="scss" scoped>
.t {
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	line-height: 22px;
	.l {
		white-space: nowrap;
		letter-spacing: 2px;
	}
	.r {
		word-break: break-all;
		margin-bottom: 8px;
		letter-spacing: 0.5px;
	}
}
.close-box{
	width: 40px;
	height: 60px;
	position: absolute;
	top:0px;
	right: 0px;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	justify-content: center;
	img{
		 width: 30px;
        height: 30px;
	}
}
</style>
