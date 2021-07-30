<template>
	<div class="fixed-top" ref="shareCode">
		<v-container class="pa-5 pa-md-6 pa-lg-10" style="display: flex;justify-content: center;align-items: center;" v-if="!isLoad">
			<v-card max-width="450" elevation="12" style="position: relative;width: 100%;">
				<v-row class="ma-0 px-5" style="padding-top:20px;flex-direction: column;align-items:center;justify-content: center;">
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
						<div class="b" v-if="shareConfig.config3"><bit-tip :tip="shareConfig.config3" center></bit-tip></div>
					</template>
				</v-row>
				<v-row class="ma-0" style="justify-content: center;"><v-img class="white--text align-end" :src="shareUrl" max-width="300" max-height="300"></v-img></v-row>
				<v-row class="ma-0" style="justify-content: center;">
					<v-card-actions>
						<v-btn v-if="deviceType=='Mobile'" color="#3f51b5" class="ma-2 white--text" outlined @click="shareFn">
							<v-icon right dark>mdi-share-variant</v-icon>
							分享给微信好友
						</v-btn>
					</v-card-actions>
				</v-row>
				<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;margin-bottom:10px;">
					<v-btn class="px-3" large dark color="#FF9652" @click="closeFn">关闭</v-btn>
				</div>
			</v-card>
		</v-container>
	</div>
</template>

<script>
export default {
	name: 'ShareCode',
	data() {
		return {
			deviceType:'',
			isLoad: true,
			shareConfig: null,
			shareContent: '',
			shareUrl: ''
		};
	},
	async created() {
		this.deviceType = this.$bit.deviceType;
		await this.getCodeUrlFn();
	},
	methods: {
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
				console.log(this.shareUrl)
			}
			let timer = setTimeout(async ()=>{
				clearTimeout(timer);
				this.isLoad = false;
				await this.$loading.hide();
			},100)
		},
		shareFn() {	
			window.bitPlugins.bitShare({ imageUrl: this.shareUrl });
		},
		closeFn(){
			this.$refs.shareCode.remove();
		}
	}
};
</script>

<style scoped>
	.fixed-top{
		position: fixed;
		top: 60px;
		left: 0;
		right: 0;
		bottom: 0;
		width: 100%;
		height: calc(100% - 60px);
		box-sizing: border-box;
		background: #fff;
		z-index: 55;
		display: flex;
		justify-content: center;
		align-items: flex-start;
	}
	.t {
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		line-height: 22px;
		.l {
			white-space: nowrap;
			letter-spacing: 5px;
		}
		.r {
			word-break: break-all;
			margin-bottom: 8px;
			letter-spacing: 0.5px;
		}
	}
</style>
