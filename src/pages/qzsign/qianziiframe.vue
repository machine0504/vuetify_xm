<template>
    <div class='iframe' v-if='!isLoad'>
		<!-- //重庆和邢台只有一个文件的时候可以直接开始签字 -->
        <iframe width="100%" :src='this.href' height="100%" v-if='(isChongQing||isXingTai)&&!showTab'>
        </iframe>

        <div  v-if='!isChongQing&&!isXingTai&&!showTab' class="result-area" ref="resultRef">
				<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				:height="resultRefH-1"
				:mobile-breakpoint="959"
				hide-default-footer
				fixed-header
				disable-pagination
				disable-filtering
				disable-sort
				>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
                    <v-btn  @click='qianzi(item.signUrl)'>签字/签章</v-btn>
				</template>
				<!-- 未获取到或匹配到数据 -->
				<template v-slot:no-data>
					<bit-empty tip=""></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip=""></bit-empty>
				</template>
				</v-data-table>
        </div>
        
		<!-- //邢台多文件时采用tab标签页开始签字 -->
		<v-tabs
			v-model="tab"
			class="bit-tabs"
			v-if='showTab'
			:class="{ vertical: $bit.deviceType == 'PC' }"
			dark
			center-active
			:centered="false"
			:vertical="$bit.deviceType == 'PC' ? true : false"
			:grow="$bit.deviceType == 'PC' ? false : true"
			:prev-icon="undefined"
			:next-icon="undefined"
		>
		<template v-for='(src,index) in xingtaiqianzi'>
			<v-tab :href="'#tab_yewu'+index"  :key="'tab_yewu'+index" title="业务">
				<span>签字文件{{index+1}}</span>
			</v-tab>
			<v-tab-item  :value="'tab_yewu'+index" :key="'tab_yewu'+index">
				<iframe width="100%" :src='src' height="100%" >
        		</iframe>
			</v-tab-item>
		</template>
		</v-tabs>
        <v-dialog  v-model="dialog_xiazai" max-width="290">
			<v-card>
				<v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开签章</v-card-title>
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
					@click="dialog_xiazai = false"
				>
					取消
				</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>

        <!-- 直接提交流程 -->
		<v-dialog class='city-box-form' persistent v-model="submitbox" width="280" >
            <div>
                <v-card light class="mx-auto pa-4 py-2" width="280">
                    <div class='city-search-box'>
				        <input v-model="yjnr" placeholder='请输入业务流程意见内容' class='city-search' type="text" />
                    </div>
                    <div class='button-box-two'>
                        <button @click="submitbox=false;yjnr=''" style='margin-right:5px;background:#f54743'>
							取消
						</button>
                        <button  @click='submitFn'>
							提交
						</button>
                    </div>
                </v-card>
            </div>
        </v-dialog>

		<!-- 添加上传现场照方法 -->
		<v-dialog class='city-box-form' persistent v-model="fileBox"  max-width="90%" >
            <v-card>
            <v-card-text style='padding-top:20px'>
				<div class='info-file'>
					<div class='img-show' v-for="(item,index) in imgSrcArr" :key="'img'+index">
						<img class='delete-img' src='../../assets/delete.png' @click='deleteImg($event,item)' />
						<img class='show-img-item' v-lazy="compressImg(item, 0)" :large="item.zjlj" :preview="item.fjwjxh" :preview-text="item.wjmc" :src='item.zjlj' />
					</div>
					<div class='input' >
						<label for='jindu'></label>
						<input  @change="uploadFile1($event)" type="file" id="jindu"
							accept="image/*" 
							/>
					</div>
				</div>
				<div class='loudong-title'>人脸识别失败,请上传现场照片</div>
			</v-card-text>
			<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn style='margin-left:30px'       class='tijiaoanniu' rounded @click="huitui">
						退出签字
					</v-btn>
					<v-btn style='margin-left:30px'      class='tijiaoanniu' rounded @click="queding">
						确定
					</v-btn>
					
			</v-card-actions>
			</v-card>
        </v-dialog>
    </div>
</template>

<script>
import preview from "@/components/preview/vue-photo-preview.js";
import Vue from "vue";
import "@/components/preview/skin.css";
var options = {
  fullscreenEl: false, //关闭全屏按钮
};
Vue.use(preview, options);
import axios from 'axios';
export default {
    name:'qianziiframe',
    data(){
        return {
            resultRefH:0,
            ywbh:'',
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            isChongQing: window.baseConfig.versionType.indexOf('重庆')!=-1,
            href:'',
            listData:[],
            headers:[
                { text: '姓名', align: 'center', value: 'userName' },
                { text: '电话号码', align: 'center', value: 'userPhone' },
                { text: '签字链接', align: 'center', value: 'btns' },
            ],
            signusertype:'',
            dialog_xiazai:false,
            allurl:'',
			canyuren:'',

            submitbox:false,
			yjnr:"",

			isXingTai: window.baseConfig.versionType.indexOf('邢台')!=-1,
			tab:null,
			xingtaiqianzi:[],
			
			showTab:false,
			fileBox:false,
			imgSrcArr:[],
			wjxh:'',
			ywData:{},
			
        }
    },
	beforeDestroy(){
		   let that = this
           window.removeEventListener('message',that.submitFn,false)
},
    mounted(){
		let that = this
		if(this.isChongQing){
			window.addEventListener('message',that.submitFn,false)
		}
        this.ywbh = this.$route.query.ywbh
        this.$loading.show()
        if(this.$route.query.signusertype){
            this.signusertype = this.$route.query.signusertype
        }
		this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
			this.$loading.hide()
			res.total.forEach(item=>{
				if(item.wjmc=='现场照'){
				    this.imgSrcArr = item.uploadList
					this.wjxh = item.wjxh
				}
			})
			this.$forceUpdate();
		});
		this.init()

        
    },
    methods:{
		//预览上传的照片
		compressImg(item, id) {
            if (item.zjlj && id == 0) {
                let a = item.zjlj;
                a = a.split(".jpg")[0];
                return a + "_slt.jpg";
            } else {
                return item.zjlj;
            }
        },
		//删除上传的照片
        deleteImg(e,item){
            e.stopPropagation();
            this.$http.get(`/file/delete?id=${item.wjxh}`).then((res) => {
                 this.refresh()
            });
        },
		//上传现场照片
        uploadFile1(e){
            let file = e.target.files;
            file.forEach(file=>{
                let reader = new FileReader();
                reader.readAsDataURL(file);
                const that = this;
                reader.onload =  function (){
                    let valueUrl = this.result;
                    that.$http
                    .post("/file/upload", {
                    imgdata:valueUrl.split('base64,')[1],
                    sjly: "现场拍摄",
                    ywbh: that.ywbh,
                    zjmc: "现场照",
                    zjxh: that.wjxh
                    }).then(res=>{
                        that.$loading.show()
                        that.$api.getZjList({ ywbh: that.ywbh }).then((res) => {
                            that.$loading.hide()
                            res.total.forEach(item=>{
                                if(item.wjmc=='现场照'){
                                    that.imgSrcArr = []
                                    that.imgSrcArr = item.uploadList
                                }
                            })
                            that.$previewRefresh();
                            that.$forceUpdate();
                        });
                    })
                }
            })
        },
		queding(){
			if(this.imgSrcArr.length>0){
				this.fileBox = false
			}else{
				this.$message.error('请先上传现场照片')
			}
		},
		huitui(){
			this.$router.replace('/index')
		},
		init(){
			let isshow = false
            this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:this.signusertype}).then(async res=>{
				this.$loading.show()
				await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:res.flowId})
				this.ywData =  await this.$api.queryDetailData({ywbh:this.$route.query.ywbh})
				this.$loading.hide()
				let qianziArr = res.signUrlData
				this.listData = res.signUrlData
				qianziArr.forEach(item=>{
					this.canyuren = this.canyuren + ' ' + item.userName
					if(item.userNumber == this.grInfo.zjhm){
						isshow =true
						if(item.signUrl instanceof Array){
							if(item.signUrl.length==1){
                                this.href  = item.signUrl[0]
							}else{
								this.showTab = true
                                this.xingtaiqianzi = item.signUrl
							}
						}else{
                            this.href  =  item.signUrl
						}
						
					}
				})
                
				if(!isshow){
					this.$confirm('您没有相关业务信息,该业务的参与人为:'+ this.canyuren,[
							{
								text:'知道了',
								onPress:async ()=>{
									this.$router.push('/index')
								}
							}
						])
						return false
				}
				if(this.isChongQing){
					// if(this.ywData.hd.sjywmc.indexOf('存量房')>=0||this.ywData.hd.sjywmc.indexOf('房源发布')>=0||this.ywData.hd.sjywmc.indexOf('房源委托')>=0 ){
					// 	window.bitPlugins.bitKyc({
					// 		grqch: this.grInfo.grqch, //姓名
					// 		zjhm:  this.grInfo.zjhm, //身份证号
					// 		options:{sycj:'mdm'}
						
					// 	}).then(res=>{
					// 		if (res.msg == "活体核验成功") {
					// 			this.$message.success("人脸识别成功");
					// 			this.isLoad = false
					// 		} 
					// 	}).catch(async (e)=>{
					// 		this.isLoad = false
					// 		this.fileBox = true
					// 	})
					// }else{
                    //     this.isLoad = false
					// }
					this.isLoad = false
				}else{
                    this.isLoad = false
				}
				this.$loading.hide()
        	})
		},
        qianzi(src){
            this.dialog_xiazai = true
            this.allurl = src
        },
        copy() {
			var copycode = document.getElementById("form_tone");
			copycode.select(); // 选择对象
			document.execCommand("Copy"); // 执行浏览器复制命令
			this.$message.success("链接复制成功!");
		},
		async submitFn(e){
			if(e.data&&e.data.name=="onSubmitSuccess"){
				if(this.$route.query.yjnr!=''&&this.$route.query.yjnr!=null&&this.$route.query.yjnr!=undefined){
                    this.$loading.show()
					let yjnr = ''
					if(this.$route.query.yjnr.indexOf('房源委托')>=0){
                        yjnr = '同意'
					}else{
                        yjnr = this.$route.query.yjnr
					}
					await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
					await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
					//await this.$http.post('/jgdzqz/update/updateAllStatus',{ywbh:this.$route.query.ywbh})
					
					if(this.ywData.hd.hdmc=='申请'){
						await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
					}
					this.$loading.show()
					this.$api.submitData({ hdxh:this.ywData.ywxh, ywbh: this.ywbh, yijian:yjnr }).then(res=>{
						this.$loading.hide();
						if(this.$route.query.yjnr =='房源委托'){
							this.$loading.show()
                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh:'80030'}).then(async res=>{
								this.$message.success('房源委托办理完毕')
								this.$loading.show()
								// let urltext = window.baseConfig.baseUrl
                                // let urlsend = urltext.split('/ii-ui')[0] + '/message-push/message/sse/message/dispatcher/send'
                                // axios.post(urlsend,
								// 	{type:'fywt',ywbh:this.ywbh,message:'fywtsubmit'},
								// 	{headers: {  'AITTUSERTOKEN':  window.localStorage.getItem('isToken') ?  window.localStorage.getItem('isToken') : ''}}
								// ) 
								this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
								
							})
						}else if(this.ywData.hd.sjywmc.indexOf('存量房'>=0)){
							this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
						}
						else{
                            this.$confirm('该业务流程已提交成功', [{ text: '知道了' ,onPress:()=>{
								this.$router.replace('/yewuliucheng?ywxh='+this.ywData.ywxh)
							}},]);
						}
					})
				}
			}
			
		},
		
    }
}
</script>

<style scoped  lang="scss">
 .iframe{
     height:100%;
 }
 .city-search-box{
	height: 32px;
	width: 100%;
	position: relative;
	display: flex;
	align-items: center;
	i{
        z-index:1;
		color: #000;
		font-size: 14px;
	}
}

.city-search{
	outline: none;
	border:1px solid #f0f0f0;
	width: 100%;
	background: #ebedf0;
	height: 32px;
	padding-left: 5px;
	box-sizing: border-box;
	font-size: 14px;
	position: absolute;
	left:0px;
	top:0px;
    border: 1px solid ;
    border-color: rgba(122, 106, 14, 0.479);;
    border-radius: 4px;
}
.button-box-two{
    width: 100%;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 10px;
    button{
		padding: 0 10px;
		height: 30px;
		line-height: 30px;
		text-align: center;
		background: #1d87d1;
		border-radius: 2px;
		color: #fff;
		font-size: 14px;
		position: relative;
		cursor: pointer;
		border-radius: 5px;
	}
}
.loudong-title{
    margin-left: 10px;
    font-size: 18px;
}
::v-deep .v-window-item{
	height: 100% !important;
}
::v-deep .v-window__container{
	overflow-y:hidden !important;
}
 .info-file{
                padding: 12px;
                min-height: 126px;
                box-sizing: border-box;
                position: relative;
                display: flex;
                flex-wrap: wrap;
                .img-show{
                    width: 102px;
                    height: 102px;
                    margin-right: 10px;
                    margin-top: 10px;
                    position: relative;
                    .show-img-item{
                        width: 100%;
                        height: 100%;
                    }
                  
                }
                .input{
            
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    background: url('../../assets/add.png');
                    background-size:100% 100% ;
                    border: 1px dashed #8a8a8a;
                    box-sizing: border-box;
                    border-radius: 10px;
                     margin-top: 10px;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                        cursor: pointer;
                    }
                }
              
            }
.delete-img{
    position: absolute;
    top:0px;
    right: 0px;
    width: 30px;
    height: 30px;
    cursor: pointer;
}

</style>