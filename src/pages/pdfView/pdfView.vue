<template>
  <div id="pdfView2" v-if="allurl">
    <v-btn v-if="isShowDloadBtn && isAppearWqht" @click="downloadPDf" class="btnDownload" :style="{'top':isComponent?'110px':'65px'}" color="#929191" fab x-small dark>
      <v-icon>mdi-arrow-down-thick</v-icon>
    </v-btn>
    <v-btn @click="()=>{$router.back()}" class="btnBack" :style="{'top':isComponent?'110px':'65px'}" color="#929191" fab x-small dark>
      <v-icon>mdi-arrow-left-thick</v-icon>
    </v-btn>
	<v-btn v-if="isTongling && allurl.indexOf('downloadjtfc')!=-1" @click="freshJtfcmx" class="freshJtfcmx" :style="{'top':isComponent?'110px':'65px'}" color="#929191" fab x-small dark>
	  <v-icon>mdi-cached</v-icon>
	</v-btn>
	<v-btn v-if="isTongling && isAppear" @click="freshFwqszmCx" class="freshJtfcmx" :style="{'top':isComponent?'110px':'65px'}" color="#929191" fab x-small dark>
	  <v-icon>mdi-cached</v-icon>
	</v-btn>
	<v-btn v-if="isBaoji && isAppear" @click="freshBqcqzs" class="freshBqcqzs" :style="{'top':isComponent?'110px':'68px'}" small >
	  获取最新证照
	</v-btn>
	<v-btn v-if="isBeiHai && isAppear" @click="preViewButton" class="freshBqcqzs" :style="{'top':isComponent?'110px':'68px'}" small >
	  投屏
	</v-btn>
	
    <div ref='pdfdiv' :id="`demo_${uuid}`"></div>

    <v-dialog
      v-model="dialog"
      max-width="290"
    >
      <v-card>
        <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
      
        <v-card-text>
          <!-- {{allurl}} -->
          <v-textarea
            solo
            name="input-7-4"
            label="Solo textarea"
            :value="allurl"
            id="form_tone"
          ></v-textarea>
		      <!-- <input style="display: none;" type="text" value="form_tone" id="form_tone"> -->
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn
            color="green darken-1"
            text
            @click="copy"
          >
            复制
          </v-btn>

          <v-btn
            color="green darken-1"
            text
            @click="dialog = false"
          >
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import Pdfh5 from 'pdfh5';
import axios from 'axios';
import { http_noLoadingAndErrorMsg } from '../../common/http';
export default {
	props:{
		isComponent:{
			type:Boolean,
			default:false
		},
		urlStr:{
			type:String,
			default:''
		},
		wd_mc:{
			type:String,
			default:''
		},
		ywbh:{
			type:String,
			default:''
		}
	},
  data() {
    return {
		uuid:this.$bit.uuid(),
		pdfh5: null,
		allurl:'',
		wjmc:null,
		pdf_ywbh:null,
		newUrl:null,
		dialog:false,
		isApFwqsFresh:false,
		isAppear:false,
		isAppearWqht:true,
		isShowDloadBtn:true,
		pdfDownUrl:'',
		isTongling: window.baseConfig.versionType.indexOf('铜陵') != -1,
		isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
		isBaoji: window.baseConfig.versionType.indexOf('宝鸡') != -1,
		isBeiHai: window.baseConfig.versionType.indexOf('北海') != -1,
		isRefresh: false,
		ht_ywbh:null,
    };
  },
  mounted() {
    this.inintPdf();
  },
  methods: {
		copy() {
			var copycode = document.getElementById("form_tone");
			// console.log(copycode.value);
			// copycode.value = this.allurl;//复制的内容
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
		},
	async freshJtfcmx() {
		/* let ywbh = this.urlStr.match(/ywbh=(\S*)&canedit/)[1];
		await this.$http.post('/v1/business/storeQklHtInfo',{ywbh:ywbh}).then(async res=>{
			if (res){
				alert('成功')
			}
		}) */
		if(this.isRefresh){
			this.$message.warning("正在查询，请稍后再试!");
		}else{
			await this.$confirm('是否确认要刷新家庭房产明细?', [
				  {
					text: '取消'
				  },
				  {
					text: '确认',
					onPress: async () => {
					 if(this.urlStr){
						let ywbh = this.urlStr.match(/ywbh=(\S*)&canedit/)[1];
						this.isRefresh = true;
						http_noLoadingAndErrorMsg.post("/export/exportJtfcmxfile", { ywbh: ywbh }).then(async res => {
							this.isRefresh = false;
							await this.$confirm('家庭房产明细刷新成功！', [{text: '知道了',onPress: async () => {
										this.inintPdf();
									}
								}
							]);
						});
					 }
					}
				  }
				])
		}
		
	},
	async freshFwqszmCx() {
		if(this.isRefresh){
			this.$message.warning("正在查询，请稍后再试!");
		}else{
			await this.$confirm('是否确认要刷新房屋权属证明?', [
				  {
					text: '取消'
				  },
				  {
					text: '确认',
					onPress: async () => {
					 if(this.pdf_ywbh){
						this.isRefresh = true;
						http_noLoadingAndErrorMsg.post("/export/xtjtfwxxQuerymxfile", { ywbh: this.pdf_ywbh }).then(async res => {
							this.isRefresh = false;
							await this.$confirm('房屋权属证明刷新成功！', [{text: '知道了',onPress: async () => {
										this.inintPdf();
									}
								}
							]);
						});
					 }
					}
				  }
				])
		}
		
	},
	//宝鸡环境输出页面刷新产权证书信息
	async freshBqcqzs() {
		if(this.isRefresh){
			this.$message.warning("正在刷新...，请稍后再试!");
		}else{
			await this.$confirm('是否需要刷新'+this.wjmc+'?', [
				  {
					text: '取消'
				  },
				  {
					text: '确认',
					onPress: async () => {
					 if(this.pdf_ywbh){
						this.$http.post("/export/updateBjbdcqz", { ywbh: this.pdf_ywbh }).then(async res => {
						  await this.$loading.hide();
						  this.isRefresh = false;
						  if(res.wjxh){
							   console.log("存在pdf文件序号");
							   let pdf_url='/file/downloadpdf?id='+res.wjxh
							   this.newUrl=decodeURIComponent(window.baseConfig.baseUrl + pdf_url)
							   this.inintPdf();
						  }
						  this.$message.success('刷新成功！');
						}).catch(async error => {
							this.$message.error('刷新失败！'+error);
						    await this.$loading.hide();
						});
					 }
					}
				  }
			])
		}
	},
	//预览按钮
	preViewButton(){
		//资规-住建局展示合同给用户 一体机、ipad
            if(this.$bit.deviceType == 'PC'&&(JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('资规')!=-1||JSON.parse(this.$bit.storage.getItem("_userinfo")).dqdwlb.indexOf('住建')!=-1)&&window.baseConfig.versionType.indexOf('济源')==-1){
                if(this.$root.$children[0].$refs.externalDevices){
					const tpurl = '/pdf-view?pdfUrl=' + encodeURIComponent(this.allurl)
                    let externalDevices = this.$root.$children[0].$refs.externalDevices;
                    let data={
                        url:tpurl,
                        uuid:this.$bit.uuid(),
                        name:'ht'
                    }
                    externalDevices.seeHtorSqb(data).then(res=>{
                        console.log(res)
                    })
                }
			}
	}, 
	//判断是否显示下载按钮（北海）
	isShowDownloadBtn(){
		console.log("传过来的业务编号入参",this.ht_ywbh);
		if(this.ht_ywbh){
			this.$http.post('/v1/business/judgeHtIsCancel', { ywbh: this.ht_ywbh }).then(async res => {
				if (res && res.htHasCancel && res.htHasCancel=="YES"){
					console.log("合同已注销,不显示下载按钮");
					if(this.isComponent){
						this.isAppearWqht = false;
						this.isShowDloadBtn = false;
					}else{
						if(this.wjmc=='买卖合同'){
							this.isAppearWqht = false;
							this.isShowDloadBtn = false;
						}
					}
				}
			})
		}
	},
	inintPdf(){
		let token =  window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : ''
		let config = {
			responseType: 'arraybuffer',
		}
		if(this.isChongQing || this.isTongling){
		    config.headers = {AITTUSERTOKEN:window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : ''}
		}
		if(this.isComponent){
		    this.allurl = window.baseConfig.baseUrl+this.urlStr
		    //this.allurl = `${this.allurl}&token=${token}` 
			this.ht_ywbh=this.ywbh;
			if((this.isChongQing || this.isTongling) && this.wd_mc && this.wd_mc=='买卖合同'){
				config.headers = {AITTUSERTOKEN:window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '',pass:"1"}
			} else if(this.isBeiHai && this.allurl && this.allurl.indexOf('id=52125')!=-1){
				this.isAppear = true
			}
			console.log("传过来的业务编号isComponent",this.ywbh);
			console.log('合同预览',this.allurl)
			//盐城加密处理
			if(window.baseConfig.versionType.indexOf('盐城') != -1){
				let urlObj = this.$bit.transformUrlToObj(this.allurl);
				let paramsObj = {...urlObj};
				let requestUrl=this.allurl.split( '?' )[ 0 ];
				let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
				if(urlParamsStr.indexOf('?')!=-1){
					requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
					axios.get(requestUrl, config).then(res => {
							console.log(res.data)
							this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
							data: res.data
						});
					});
				}
			}else{
				axios.get(this.allurl, config).then(res => {
						console.log(res.data)
						this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
						data: res.data
					});
				});
			}
		}else if(this.$route.query.pdfUrl){
			console.log(this.$route.query.pdfUrl)
			console.log('文件名称',this.$route.query.wjmc)
			this.allurl = decodeURIComponent(this.$route.query.pdfUrl);
			if(this.$route.query.ywbh && this.$route.query.wjmc){
				this.ht_ywbh=this.$route.query.ywbh;
				console.log("传过来的业务编号--进度",this.$route.query.ywbh);
				this.wjmc = this.$route.query.wjmc;
				this.pdf_ywbh = this.$route.query.ywbh;
				this.isApFwqsFresh = this.$route.query.isApFresh;
				if(this.isBaoji && (this.wjmc=='抵押证明'  || this.wjmc == '产权证')){
					this.isAppear = true
				}else if(this.isTongling && this.wjmc=='房屋权属查询证明' && this.isApFwqsFresh){
					this.isAppear = true
				}else if(this.isChongQing && this.wjmc=='买卖合同'){
					config.headers = {AITTUSERTOKEN:window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : '',pass:"1"}
				}
			}
			if(this.newUrl){
				console.log('新的返回的文件路径：',this.newUrl);
				this.allurl = this.newUrl;
			}
			//this.allurl = `${this.allurl}&token=${token}` 
			console.log(this.allurl)
			console.log('合同预览123',this.allurl)
			this.pdfDownUrl = decodeURIComponent(this.$route.query.downloadurl);
			//盐城加密处理
			if(window.baseConfig.versionType.indexOf('盐城') != -1){
				let urlObj = this.$bit.transformUrlToObj(this.allurl);
				let paramsObj = {...urlObj};
				let requestUrl=this.allurl.split( '?' )[ 0 ];
				let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
				if(urlParamsStr.indexOf('?')!=-1){
					requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
					axios.get(requestUrl, config).then(res => {
						this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
						data: res.data,
						//cMapUrl:'font_family'
					});
						console.log(this.pdfh5)
					});
				}
			}else{
				axios.get(this.allurl, config).then(res => {
					this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
					data: res.data,
					//cMapUrl:'font_family'
				});
					console.log(this.pdfh5)
				});
			}
		}else{
			this.$message.error('paf路径不存在。015HZJ');
			let timer = setTimeout(()=>{
		    clearTimeout(timer);
				this.$bit.router.back();
			},1500)
		}
		if(this.isBeiHai){
			console.log("判断是否显示下载按钮");
			this.isShowDownloadBtn();
		}
	},
    downloadPDf() {//下载文件
        // setTimeout(()=>{
        //     alert("111");
        //     window.location.href = this.allurl;
        // },0);
        
        // window.location.href = this.allurl;


        function checkMobile() {
            var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
                    "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
                    "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
                    "Opera Mini", "Opera Mobi",
                    "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
                    "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
                    "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
            var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
            var user_agent = navigator.userAgent.toString();
            for (let i = 0; i < pda_user_agent_list.length; i++) {
                if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
                    return true;
                }
            }
            var appName = navigator.appName.toString();
            for (let i = 0; i < pda_app_name_list.length; i++) {
                if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
                    return true;
                }
            }
            return false;
        }
        if (checkMobile()) {
			//盐城加密处理
			if(window.baseConfig.versionType.indexOf('盐城') != -1){
				let urlObj = this.$bit.transformUrlToObj(this.allurl);
				let paramsObj = {...urlObj};
				let requestUrl=this.allurl.split( '?' )[ 0 ];
				let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
				if(urlParamsStr.indexOf('?')!=-1){
					requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
					this.allurl=requestUrl
				}
			}
            //移动端------
            let u = navigator.userAgent;
            let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
            let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
            if(isAndroid){
                //这个是安卓操作系统
              if(window.baseConfig.versionType == '连云港'){//连云港市 我的连云港
                window.bitPlugins.openInBrowseLyg(this.allurl).then(res3=>{//打开外部浏览器
                })
              }else if(this.isChongQing && (this.wjmc=='买卖合同' || this.wd_mc=='买卖合同' || this.wjmc=='交易服务协议')){
				 /* let Androidurl = `${this.allurl}&wdlb=MMWJ`;
				 console.log('重庆环境文件输出地址Android',Androidurl);
				 window.location.href = Androidurl; */
				 this.allurl = `${this.allurl}&wdlb=MMWJ`;
				 console.log('重庆环境文件输出地址IOS',this.allurl);
				 this.dialog = true;//使用复制链接的方法 
			  }else{
                 window.location.href = this.allurl;
              }
            }
            if(isIOS){
              //这个是ios操作系统
			  if(this.isChongQing && (this.wjmc=='买卖合同' || this.wd_mc=='买卖合同' || this.wjmc=='交易服务协议')){
				  this.allurl = `${this.allurl}&wdlb=MMWJ`;
				  console.log('重庆环境文件输出地址IOS',this.allurl);
				  this.dialog = true;//使用复制链接的方法 
			  }else{
				  this.dialog = true;//使用复制链接的方法 
			  }
            }
        }else {
			//盐城加密处理
			if(window.baseConfig.versionType.indexOf('盐城') != -1){
				let urlObj = this.$bit.transformUrlToObj(this.allurl);
				let paramsObj = {...urlObj};
				let requestUrl=this.allurl.split( '?' )[ 0 ];
				let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
				if(urlParamsStr.indexOf('?')!=-1){
					requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
					// axios.get(requestUrl, config).then(res => {
					// 		console.log(res.data)
					// 		this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
					// 		data: res.data
					// 	});
					// });
					this.allurl=requestUrl
					let pdfViewer = document.querySelector('.pdfViewer')
					//pc端------------
					if(pdfViewer.scrollHeight>100){
					if(this.isChongQing){
						axios.get(this.allurl, {
						responseType: 'arraybuffer',
						headers : {AITTUSERTOKEN:window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : ''}
						}).then(res=>{
							this.$loading.hide()
							let blob = new Blob([res.data],{type: 'application/pdf;charset=UTF-8'})
							let fileNamet ='文件下载预览.pdf'
							var link = document.createElement('a');
							link.href = window.URL.createObjectURL(blob);
							link.download = fileNamet;
							link.click();               
							window.URL.revokeObjectURL(link.href) //释放内存
						})
					}else{
						window.open(this.allurl);
					}
						
					}else{
						window.open(this.allurl);
					}
				}
			}else{
				let pdfViewer = document.querySelector('.pdfViewer')
				//pc端------------
				if(pdfViewer.scrollHeight>100){
				if(this.isChongQing){
					axios.get(this.allurl, {
					responseType: 'arraybuffer',
					headers : {AITTUSERTOKEN:window.localStorage.getItem('isToken') ? window.localStorage.getItem('isToken') : ''}
					}).then(res=>{
						this.$loading.hide()
						let blob = new Blob([res.data],{type: 'application/pdf;charset=UTF-8'})
						let fileNamet ='文件下载预览.pdf'
						var link = document.createElement('a');
						link.href = window.URL.createObjectURL(blob);
						link.download = fileNamet;
						link.click();               
						window.URL.revokeObjectURL(link.href) //释放内存
					})
				}else{
					window.open(this.allurl);
				}
					
				}else{
					window.open(this.allurl);
				}
			}          
            // fetch(this.allurl ,{
            //   credentials: 'include',
            // }).then(res => res.blob().then(blob => {
            //   const a = document.createElement('a');
            //   const url = window.URL.createObjectURL(blob);
            //   let fname = 'download.pdf';
            //   a.href = url;
            //   a.download = url;
            //   a.setAttribute('download', fname);
            //   a.click();
            //   window.URL.revokeObjectURL(url);
            // }))
            
        }
    }
  }
};
</script>

<style lang="scss" scoped>
@import './pdfh5.css';
#pdfView2 {
  width: 100%;
  height: 100%;
  overflow: auto;
}
.btnDownload{
  position: fixed;
  top: 65px;
  right: 15px;
  z-index: 10;
  // color: #929191;
}
.btnBack{
  position: fixed;
  top: 65px;
  right: 50px;
  z-index: 10;
}
.freshJtfcmx{
  position: fixed;
  top: 65px;
  right: 90px;
  z-index: 10;
  font-weight:bold;
  //color: #229211;
}
.freshBqcqzs{
  position: fixed;
  top: 69px;
  right: 90px;
  z-index: 10;
  font-family: PingFangSC;
  color:white;
  background-color: green !important;
}
.pdfjs .viewerContainer{
	height: auto !important;
	overflow: visible;
}
</style>
