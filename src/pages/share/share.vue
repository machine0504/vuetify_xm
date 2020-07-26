<template>
	<v-container class="pa-5 pa-md-6 pa-lg-10" style="display: flex;justify-content: center;align-items: center;" v-if="!isLoad">
		<v-card max-width="450" elevation="12" style="position: relative;width: 100%;">
			<v-row class="ma-0 px-5" justify="center" style="padding-top:20px">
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
					<div class="b" v-if="shareConfig.config3"><bit-tip :tip="shareConfig.config3" center></bit-tip></div>
				</template>
			</v-row>
			<v-row class="ma-0" justify="center"><v-img class="white--text align-end" :src="codeUrl" max-width="300" max-height="300"></v-img></v-row>
			<v-row class="ma-0" justify="center">
				<v-card-actions>
					<v-btn v-if="deviceType=='Mobile'" color="indigo" class="ma-2 white--text" outlined @click="shareFn">
						<v-icon right dark>mdi-share-variant</v-icon>
						分享给微信好友
					</v-btn>
					<!-- <v-btn color="primary" class="ma-2 white--text" outlined @click="getCodeUrlFn">
           <v-icon right dark>mdi-refresh</v-icon>刷新
         </v-btn> -->
				</v-card-actions>
			</v-row>
			<!-- <v-row class="ma-0" justify="center">
				<v-card-actions><bit-tip tip="温馨提示:请保存此二维码图片,以便后续使用" center></bit-tip></v-card-actions>
			</v-row> -->
		</v-card>
	</v-container>
</template>
<script>
import baseconf from '@/common/baseurl.js';
/*eslint-disable*/
export default {
	data() {
		return {
			deviceType:'',
			isLoad: true,
			shareConfig: null,
			shareContent: '',
			codeUrl: ''
		};
	},
	async created() {
		console.log(baseconf)
		this.deviceType = baseconf.baseconf.deviceType;
		window.scrollTo(0, 50);
		if (this.$route.query.share) {
			this.shareContent = decodeURIComponent(this.$route.query.share);
			this.getCodeUrlFn();
		}
		if (this.$route.query.shareType) {
			this.shareConfig = JSON.parse(this.$bit.session.getItem(this.$route.query.shareType));
		}
	},
	async beforeRouteLeave(to, from, next) {
		if (this.$route.query.shareType) {
			await this.$bit.session.removeItem(this.$route.query.shareType);
		}
		next();
	},
	methods: {
		//获取code图片
		async getCodeUrlFn() {
			await this.$loading.show();
			let formdata = new FormData();
			formdata.append('content', this.shareContent);
			formdata.append('ywbh', this.$route.query.ywbh ? this.$route.query.ywbh : '');
			formdata.append('type', 'base64');
			let timer = setTimeout(async () => {
				clearTimeout(timer);
				await this.$api.qRCode(formdata).then(async res => {
					this.codeUrl = 'data:image/jpeg;base64,' + res;
					this.isLoad = false;
					await this.$loading.hide();
				});
			}, 300);
		},
		shareFn() {	
			if(baseconf.baseconf.client=='tls'){
				//皖事通分享
				let shareUrl = baseconf.baseUrl + `/common/QRCode?content=${encodeURIComponent(this.shareContent)}`;
				this.$bit.plugins.bitShare({ imageUrl: shareUrl });
			}else{
				//承载页
				let sharePageURL = baseconf.versionUrl.replace('/apk/version.json', '/html/index.html');
				let codeContent = encodeURIComponent(`${sharePageURL}?scheme_param=${encodeURIComponent(this.shareContent)}`);
				let shareUrl = baseconf.baseUrl + `/common/QRCode?content=${codeContent}`;
				console.log(shareUrl);
				this.$bit.plugins.bitShare({ imageUrl: shareUrl });
			}	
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
		letter-spacing: 5px;
	}
	.r {
		word-break: break-all;
		margin-bottom: 8px;
		letter-spacing: 0.5px;
	}
}
</style>
