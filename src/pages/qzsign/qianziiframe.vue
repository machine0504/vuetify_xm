<template>
    <div class='iframe' v-if='!isLoad'>
		<div class="silde-tools" >
			<!-- <span class="tool" title="回到顶部" >
				<v-icon>mdi-arrow-left</v-icon>
			</span> -->
			<v-btn @click='huitui'  color="primary" style="margin: 0 1px;">
			   返回
			</v-btn>
		</div>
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

	
    </div>
</template>

<script>
import {http_no_response} from '@/common/http'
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
			ywData:{},
			versionType: window.baseConfig.versionType,

			ywdy:{},
			
        }
    },
	beforeDestroy(){
		   let that = this
           window.removeEventListener('message',that.submitFn,false)
},
    async mounted(){
		this.ywbh = this.$route.query.ywbh
		if(this.isChongQing){
			let that = this
			window.addEventListener('message',that.submitFn,false)
		}
        
        this.$loading.show()
        if(this.$route.query.signusertype){
            this.signusertype = this.$route.query.signusertype
        }
		this.init()
    },
    methods:{
		huitui(){
			this.$confirm('确认回到首页?',[
				{
					text:'取消',
					onPress:async ()=>{
						
					}
				},
				{
					text:'确定',
					onPress:async ()=>{
						this.$router.replace('/index')
					}
				}
			])
			
		},
		async init(){
			
			let isshow = false
			this.ywData =  await this.$api.queryDetailData({ywbh:this.$route.query.ywbh})
			let pdqz =await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.$route.query.ywbh})
			if(!pdqz.isExist){
				this.$confirm('该业务已签署完成或未发起签署任务',[
					{
						text:'知道了',
						onPress:async ()=>{
							this.$router.push('/index')
						}
					}
				])
				return false
			}
			this.ywdy = await this.$api.getYwdy({ ywmcxh: this.ywData.ywxh })
            let res = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:this.signusertype})
			this.$loading.show()
			await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:res.flowId})

			this.listData = res.signUrlData
			res.signUrlData.forEach(item=>{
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
					this.$loading.hide()
					this.$confirm('您没有相关业务信息,该业务的参与人为:'+ this.canyuren+',业务编号为：'+this.$route.query.ywbh,[
							{
								text:'知道了',
								onPress:async ()=>{
									this.$router.push('/index')
								}
							}
						])
						return false
				}
                //邢台需要添加买受人弹窗
				this.showIdeaInfo()
				//重庆添加人脸识别
				if(this.isChongQing){
                    this.faceFn()
				}else{
                    this.isLoad = false
				}
				this.$loading.hide()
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
				if(this.ywData.hd.sjywmc=='房源委托'){
					await this.infoSubmit()
					if(this.$route.query.yjnr==''||this.$route.query.yjnr==null||this.$route.query.yjnr==undefined){
						this.$loading.show()
						await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh})
						await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
						this.$loading.hide()
					}
				}
				if(this.$route.query.yjnr!=''&&this.$route.query.yjnr!=null&&this.$route.query.yjnr!=undefined){
                    this.$loading.show()
					let yjnr = this.$route.query.yjnr
					if(this.$route.query.yjnr.indexOf('房源委托')>=0){
                        yjnr = '同意'
					}
                  
					let xzxx = await http_no_response.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh})
					let mesinfo = xzxx.data 
					if (mesinfo.type != 'success'){
						this.$loading.hide()
						if(mesinfo['msg']){
							if(mesinfo['msg']&&mesinfo['msg'].indexOf('请等待其他参与人员签字')>=0){
								this.$confirm('您已签署成功！', [{
									text: '知道了',
									onPress: async () => {
										this.$bit.router.replace('/index');
									}
								}]);
							}else{
								this.$confirm(mesinfo.msg, [{
									text: '知道了'
								}]);
							}
						}
						return false
					}		
					await this.$http.post('/jgdzqz/update/updateAllStatus',{ywbh:this.$route.query.ywbh})


					//添加一下最新的接口
					// this.$http.post('/adiAllPost/dsj-dzyq-qsSubmit',{ywbh:this.ywbh,hdxh:this.ywData.ywxh}).then(async res=>{
					// 	//修改人脸识别状态为通过
					// 	this.$loading.show()
					// 	this.ywData.hd.faceStatus = {} 
					//     this.$api.saveData(this.ywData)
					// 	//资金监管自动盖章
					// 	this.$loading.show()
					// 	if(this.ywData.hd.sjywmc.indexOf('存量房资金监管')>=0){
					// 		await this.qianzhang(this.$route.query.ywbh)
					// 	}
					// 	if(this.ywData.hd.sjywmc.indexOf('存量房转移（买卖）')>=0||this.ywData.hd.sjywmc.indexOf('存量房买卖抵(买卖)')>=0){
					// 		if(this.ywData.zjjg&&this.ywData.zjjg.zjjgywbh){
					// 			await this.qianzhang(this.ywData.zjjg.zjjgywbh)
					// 		}
					// 	}
					// 	if(this.ywData.hd.sjywmc.indexOf('注销')>=0){
					// 		if(this.ywData.zjjg&&this.ywData.zjjg.zjjgZxYwbh){
					// 			await this.qianzhang(this.ywData.zjjg.zjjgZxYwbh)
					// 		}
					// 	}
					// 	//房源委托自动再提交一步
					// 	if(this.$route.query.yjnr =='房源委托'||this.$route.query.yjnr =='房源委托注销'){
					// 		this.$loading.show()
					// 		let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh})
                    //         this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh:yw.ywxh}).then(async res=>{
					// 			this.$message.success(`${this.$route.query.yjnr}办理完毕`)
					// 			this.$loading.show()
					// 			this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
								
					// 		})
					// 		return false
					// 	} else{
					// 		this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
					// 	}
					// })
					//新接口调用完毕
					
					this.$loading.show()
					if(this.ywData.hd.sjywmc.indexOf('存量房资金监管')>=0){
						await this.qianzhang(this.$route.query.ywbh)
					}
					if(this.ywData.hd.sjywmc.indexOf('存量房转移（买卖）')>=0||this.ywData.hd.sjywmc.indexOf('存量房买卖抵(买卖)')>=0){
						if(this.ywData.zjjg&&this.ywData.zjjg.zjjgywbh){
							await this.qianzhang(this.ywData.zjjg.zjjgywbh)
						}
					}
					if(this.ywData.hd.sjywmc.indexOf('注销')>=0){
						if(this.ywData.zjjg&&this.ywData.zjjg.zjjgZxYwbh){
							await this.qianzhang(this.ywData.zjjg.zjjgZxYwbh)
						}
					}
				    if(this.ywData.hd.sjywmc.indexOf('存量房')>=0||this.ywData.hd.sjywmc.indexOf('发布')>=0||this.ywData.hd.sjywmc.indexOf('委托')>=0){
                        this.$loading.show()
						this.ywData.hd.faceStatus = {} 
						this.$api.saveData(this.ywData)
					}
					this.$api.submitData({ hdxh:this.ywData.ywxh, ywbh: this.ywbh, yijian:yjnr }).then(async res=>{
						this.$loading.hide();
						if(this.$route.query.yjnr =='房源委托'||this.$route.query.yjnr =='房源委托注销'){
							this.$loading.show()
							let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh})
                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh:yw.ywxh}).then(async res=>{
								this.$message.success(`${this.$route.query.yjnr}办理完毕`)
								this.$loading.show()
								this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
								
							})
							return false
						} 
						if(this.ywData.hd.sjywmc.indexOf('存量房')>=0||this.ywData.hd.sjywmc.indexOf('房源发布')>=0){
							this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
							return false
						}
						 this.$confirm('该业务流程已提交成功', [{ text: '知道了' ,onPress:()=>{
							this.$router.replace('/yewuliucheng?ywxh='+this.ywData.ywxh)
						}},]);
					}).catch(e=>{
						this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
						if(this.ywData.hd.sjywmc.indexOf('存量房买卖抵(买卖)')>=0||this.ywData.hd.sjywmc.indexOf('存量房转移（买卖）')>=0){
							if(this.ywData.zjjg&&this.ywData.zjjg.zjjgywbh){
								this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywData.zjjg.zjjgywbh})
							}
						}
						this.$confirm(`业务数据存在异常,签字数据已被删除,请联系技术人员进行处理!`,[
							{text:'确定',onPress: async () =>{
								this.$router.replace(`/index`)
							}}
						])
					})
				}
			}
			
		},
		infoSubmit(){
			return new Promise(reslove=>{
				let info = {}
				if(this.grInfo.dwinfo.dwlb=='有房家庭'){
					info = {
						ywbh:this.ywbh,
						zjhm:this.grInfo.dwinfo.zjhm,
						zjlx:this.grInfo.dwinfo.zjlb,
						mc:this.grInfo.grqch,
						role:'甲方'
					}
				}else{
					info = {
						ywbh:this.ywbh,
						zjhm:this.grInfo.dwinfo.zjhm,
						zjlx:this.grInfo.dwinfo.zjlb,
						mc:this.grInfo.dwinfo.dwqch,
						role:'乙方'
					}
				}
				this.$http.post('/jgdzqz/saveYwcInfo',{...info}).then(res=>{
					reslove()
				})
				
			})
		},
		showIdeaInfo(){
			if(this.isXingTai){
					let show = false
					this.ywData.jd_gr.forEach(item=>{
						if(item.zjhm==this.grInfo.dwinfo.zjhm){
                            show = true
						}
					})
					if(show){
                        this.$argument()
					}
				}
		},
		faceFn(){
			if(this.ywdy&&this.ywdy.hddy.sfsmrz==1&&this.signusertype!=2&&(this.ywData.hd.sjywmc.indexOf('存量房')>=0||
				this.ywData.hd.sjywmc.indexOf('房源发布')>=0||
				this.ywData.hd.sjywmc.indexOf('房源委托')>=0)){
					window.bitPlugins.bitKyc({grqch: this.grInfo.grqch,zjhm:this.grInfo.zjhm,options:{sycj:'mdm'}}).then(res=>{
						this.isLoad = false
						if(this.ywData.hd.faceStatus){
							this.ywData.hd.faceStatus[this.grInfo.zjhm] = true
							this.$api.saveData(this.ywData)
						}else{
							this.ywData.hd.faceStatus = {}
							this.ywData.hd.faceStatus[this.grInfo.zjhm] = true
							this.$api.saveData(this.ywData)
						}
						//this.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {ywbh: this.ywbh,grqch: this.grInfo.grqch,zjhm: this.grInfo.zjhm,rzbd: 1,cwyy: ''})
					}).catch(async e=>{
						//this.$http.post('/electronicPhotoLib/dzzzsl/saveRzbd', {ywbh: this.ywbh,grqch: this.grInfo.grqch,zjhm: this.grInfo.zjhm,rzbd: 0,cwyy: ''})
						//重庆暂时不启用线下签署模式
						if(!this.ywData.hd.faceStatus){
							this.ywData.hd.faceStatus = {}
							this.ywData.hd.faceStatus[this.grInfo.zjhm] = false
						}else{
							this.ywData.hd.faceStatus[this.grInfo.zjhm] = false
						}
						
						if(this.ywData.hd.sjywmc.indexOf('存量房转移（买卖）')>=0||this.ywData.hd.sjywmc.indexOf('存量房买卖抵(买卖)')>=0){
							if(this.ywData.zjjg&&this.ywData.zjjg.zjjgywbh){
								await this.qianzhang(this.ywData.zjjg.zjjgywbh)
							}
						}
						if(this.ywData.hd.sjywmc.indexOf('注销')>=0){
							if(this.ywData.zjjg&&this.ywData.zjjg.zjjgZxYwbh){
								await this.qianzhang(this.ywData.zjjg.zjjgZxYwbh)
							}
						}
						this.$loading.show()
						await this.$api.saveData(this.ywData)
						this.$loading.hide()
						this.$confirm(`人脸识别失败,是否需要再次人脸识别认证`,[
							{text: '取消',onPress: async () =>{
								if(this.ywData.hd.sjywmc.indexOf('存量房买卖合同注销')>=0||this.ywData.hd.sjywmc.indexOf('存量房买卖更内容')>=0||this.ywData.hd.sjywmc.indexOf('存量房转移（买卖）')>=0||this.ywData.hd.sjywmc.indexOf('存量房买卖抵(买卖)')>=0){
									this.$confirm(`请联系中介或卖方,进行线下签署`,[
										{text:'确定',onPress: async () =>{
											this.$router.replace(`/index`)
										}}
									])
								}else if(this.ywData.hd.sjywmc.indexOf('资金监管')>=0){
									this.$confirm(`请前往住建投窗口进行线下办理!`,[
										{text:'确定',onPress: async () =>{
											this.$router.replace(`/detail_clf_zijin?ywbh=${this.ywData.ywbh}&ywxh=${this.ywData.ywxh}`)
										}}
									])
								}else if(this.ywData.hd.sjywmc.indexOf('房源委托')>=0){
									this.$router.replace(`/fwwt_xq?ywbh=${this.ywData.ywbh}&ywxh=${this.ywData.ywxh}`)
								}else if(this.ywData.hd.sjywmc.indexOf('房源发布')>=0){
									this.$router.replace(`/fwfb_xq?ywbh=${this.ywData.ywbh}&ywxh=${this.ywData.ywxh}`)
								}else{
									this.$router.replace('/index')
								}
							}},
							{text:'确定',onPress: async () =>{this.init()}}
						])
					})
			}else{
				this.isLoad = false
			}
		},
		//自动盖章方法
		qianzhang(ywbh){
			return new Promise(reslove=>{
				this.$http.post('/jgdzqz/sealBindSign',{ywbh:ywbh}).then(r=>{
					reslove()
				})
			})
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
.silde-tools {
  position: fixed;
  right: 0;
  bottom: 140px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.silde-tools .tool {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #4c9ed9;
  color: #fff;
  width: 35px;
  height: 40px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 0.5;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
}
.silde-tools .tool:hover {
  background-color: #1976d2;
}
.silde-tools .tool > i {
  color: #fff;
  font-size: 22px;
}
</style>