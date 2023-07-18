
<template>
	<div class="bit-page-container">
		<div v-if='isChongQing' class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
					          <bit-input v-model='query'  class="search-input"  label="请输入关键字"  auto-grow  ></bit-input>
                               <v-btn @click='searchFn' class="mb-1 ml-2 mt-1" color="primary">
                                <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                                搜索
                            </v-btn>
					</div>
					
				</div>
			</div>
		<!-- 内容区域 -->
		<div class="content-area pt-1 px-4 pb-3" ref="contentRef">
			<!-- 结果区域 -->
			<div class="result-area" ref="resultRef">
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
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				<template v-slot:item.cqrxm="{ item }">
				    <span>{{item.jd_qlr?item.jd_qlr.toString():''}}</span>
				</template>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<span style="width: 0 !important;"></span>
					<v-btn v-if='isChongQing||isXingTai'    class="ml-1 l0" color="error" @click="deleteyw(item)">
					退回
					<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
					<v-btn v-if='isChongQing||isTongLing||isXingTai'    class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="qianzi(item)">
					签章
					<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" v-else color="primary" @click="detail(item)">
						详情
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				
					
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
		</div>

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
	</div>
</template>

<script>
import { updateContractContentTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
	name: 'qzgl',
	data() {
		return {
			updateContractContentTb,
			resultRefH:0,
			listLoad:false,
			headers:[
                { text: '单位全称', align: 'center', value: 'dwqch' },
                { text: '登记单元代码', align: 'center', value: 'djdydm' },
                { text: '业务编号', align: 'center', value: 'ywbh' },
				{ text: '业务类别', align: 'center', value: 'sjywmc' },
				
                { text: '坐落', align: 'center', value: 'zl' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			listData:[],
			isChongQing: window.baseConfig.versionType.indexOf('重庆')!=-1,
			isTongLing: window.baseConfig.versionType.indexOf('铜陵')!=-1,
			isXingTai: window.baseConfig.versionType.indexOf('邢台')!=-1,
		    grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

            allurl:'',
			QianZiLianJie:'',
			showQianzhang:true,
			dialog_xiazai:false,
			query:'',
			
		};
	},
	created() {
		this.headerFn()
		this.init()
		//updateContractContent(this.ywbh);
    },
	methods: {
		init(){
			let url = ''
			if(this.isChongQing){
				url ='/bms/search/pageQueryDddzqzYw'
			}else{
				url = '/jgdzqz/hqddqzywlb'
			}
			this.$http.post(url,{queryMap:{}}).then(res=>{
				if(this.isChongQing){
					this.listData=res.rows
					this.listData.forEach(item=>{
						if(item.hdjdydm){
							item.hdjdydm2 = item.hdjdydm.substring(0,19)
						}
					})
				}else{
					this.listData=res
				}
				
			})
		},
		searchFn(){
			this.$http.post('/bms/search/pageQueryDddzqzYw',{queryMap:{query:this.query}}).then(res=>{
				if(this.isChongQing){
					this.listData=res.rows
					this.listData.forEach(item=>{
						if(item.hdjdydm){
							item.hdjdydm2 = item.hdjdydm.substring(0,19)
						}
					})
				}
				
			})
		},
        //详情
        detail(item){
            this.$router.push(`/detail_qf_qz?ywbh=${item.ywbh}&ywxh=${item.ywmcxh}`)
        },
		//上拉加载
		pullLoadingFn(){
            console.log(1)
		},
		async isfinsh(callback,ywbh){
            
		},
		//删除所有的签名签章业务
		deleteyw(item){
			this.$confirm(`业务编号:${item.ywbh},退回后需要重新开始签名签章，请谨慎操作，确认退回吗？?`, [
				{ text: '暂不退回' },
				{
				text: '确认退回',
				onPress: async () => {
					this.$loading.show();
					this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:item.ywbh}).then(res=>{
						this.$loading.hide();
						this.$message.success('退回成功')
						this.init()
					})
				}
				}
			]);
			
		},
		//开始发起签章任务
		async qianzi(item){
			this.$loading.show();
			if(item.sjywmc.indexOf('房源委托')>=0){
				let qzzt = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:item.ywbh})
				if(qzzt.status!=2){
					this.$message.error('请先等待卖方签字!')
					return false
				}
			}
			/* if(window.baseConfig.versionType.indexOf('邢台')!=-1 && item.llywmc.indexOf("期房转移") != -1 && item.llywmc.indexOf("新建") != -1){
				await updateContractContentTb(item.ywbh);
			} */
            setTimeout(this.qianzhang(item),5000);
		},
		
        async qianzhang(item){
			let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:item.ywbh})
			//获取电子签章状态
			this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:item.ywbh}).then(async qianzhang=>{
				if(qianzhang.isExist&&qianzhangdata.type=='fail'){
					//如果签章状态是完成，就调取签章文件下载接口，签章文件电子调取企业key接口
					if(qianzhang.signData.isFinish){
						await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:item.ywbh},{bitload:false})
						await this.$http.post('/jgdzqz/update/data',{ywbh:item.ywbh})
					}
				
				}
				let Sealkey = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:item.ywbh})
				if(Sealkey.status=='2'){
					this.$message.success('该业务已经签章完毕') 
					return false
				}
				let SignTask = await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:item.ywbh})
				this.$http.post('/adiAllPost/dsj-dzyq-ckqyKey',{ywbh:item.ywbh,tyshxydm:this.grInfo.dwinfo.zjhm}).then(async qiyekey=>{
					if(qiyekey.isExist=='true'){
						if(qiyekey.sealKey.sfbz=='是'){
						   this.$message.success('该业务已经签章完毕')
						}else{
							//获取签章任务的地址
							this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:item.ywbh,signusertype:2,zjhmList:this.grInfo.zjhm}).then(async people=>{
								await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:item.ywbh,flowId:people.flowId})
								let isshow = false
								let grqch = ''
								people.signUrlData.forEach(item=>{
									if(item.userNumber == this.grInfo.zjhm){
										isshow =true
										this.allurl = item.signUrl
									}else{
										grqch = item.userName
									}
								})
								if(isshow){
									//铜陵展示签字链接
									if(this.isTongLing){
									this.dialog_xiazai = true
									}else{
										this.routerPush(item)
									}
									
								}else{
									this.sl(item,grqch)
								}
							})
						}
					}else{
						if(SignTask.isExist){
							this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:item.ywbh,signusertype:2,zjhmList:this.grInfo.zjhm}).then(async people=>{
								await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:item.ywbh,flowId:people.flowId})
								let isshow = false
								let grqch = ''
								people.signUrlData.forEach(item=>{
									if(item.userNumber == this.grInfo.zjhm){
										isshow =true
										this.allurl = item.signUrl
									}else{
										grqch = item.userName
									}
								})
								if(isshow){
									if(this.isTongLing){
										
									this.dialog_xiazai = true
									}else{
										this.routerPush(item)
									}
								}else{
									console.log(grqch)
									this.sl(item,grqch)
							
								}
							})
						}else{
							await this.$http.post('/jgdzqz/tlbcdzqzQyKey',{ywbh:item.ywbh,tyshxydm:this.grInfo.dwinfo.zjhm,certinfo:this.grInfo.zjhm})
							this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:item.ywbh,signusertype:2,zjhmList:this.grInfo.zjhm}).then(async people=>{
								await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:item.ywbh,flowId:people.flowId})
								let isshow = false
								let grqch = ''
								people.signUrlData.forEach(item=>{
									if(item.userNumber == this.grInfo.zjhm){
										isshow =true
										this.allurl = item.signUrl
									}else{
										grqch = item.userName
									}
								})
								if(isshow){
									if(this.isTongLing){
										this.dialog_xiazai = true
									
									}else{
										this.routerPush(item)
									}
								}else{
									this.sl(item,grqch)
								}
							})
						}
					}
				})
					
			})
		},
		copy() {
			var copycode = document.getElementById("form_tone");
			copycode.select(); // 选择对象
			document.execCommand("Copy"); // 执行浏览器复制命令
			this.$message.success("链接复制成功!");
		},
		routerPush(item){
			if(item.sjywmc.indexOf('房源委托')>=0){
                this.$router.push(`/qianziiframe?yjnr=房源委托&ywbh=${item.ywbh}&ywxh=${item.ywmcxh}&signusertype=2`)
			}else{
               this.$router.push(`/qianziiframe?ywbh=${item.ywbh}&ywxh=${item.ywmcxh}&signusertype=2`)
			}
		},

		headerFn(){
			if(this.isChongQing){
				//2023年7月14日 修改为jd_qlr
                this.headers = [
					{ text: '单位全称', align: 'center', value: 'cjrdwmc' },
					{ text: '登记单元代码', align: 'center', value: 'hdjdydm2' },
					{ text: '业务编号', align: 'center', value: 'ywbh' },
					{ text: '业务类别', align: 'center', value: 'sjywmc' },
					{ text: '坐落', align: 'center', value: 'zl' },
					{ text: '产权人姓名', align: 'center', value: 'jd_qlr' },
					{ text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
				]
				if(this.grInfo.dwinfo.dwlb=='开发企业'){
                    this.headers = this.headers.filter(item=>{
						return item.text!='产权人姓名'
					})
				}
			}else{
				this.headers = [
					{ text: '单位全称', align: 'center', value: 'dwqch' },
					{ text: '登记单元代码', align: 'center', value: 'djdydm' },
					{ text: '业务编号', align: 'center', value: 'ywbh' },
					{ text: '业务类别', align: 'center', value: 'sjywmc' },
					{ text: '坐落', align: 'center', value: 'zl' },
					{ text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
				]
			}
			
		},

		sl(obj,grqch){
			if(this.isChongQing){
				let c = obj 
				this.$confirm(`该业务已被其他签章管理员受理,您要重新受理吗？`, [
					{ text: '取消' },
					{
					text: '重新受理',
					onPress: async () => {
						this.$loading.show();
						this.$http.post('/jgdzqz/deleteFlowId',{ywbh:c.ywbh}).then(res=>{
							this.$loading.hide();
							this.qianzi(c)
						})
					}
					}
				]);
			}else{
                this.$message.error(`该业务已被${grqch}受理`)
			    return false
			}
			
			
		},
	}
};
</script>

<style lang="scss" scoped>
 .qianzilianjie{
	 display: flex;
	 align-items: center;
	 justify-content: center;
	
 }
 @media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		margin-top: 6px;
		.r {
			width: 80%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		margin-top: 6px;
		.r {
			text-align: right;
		}
	}
}
</style>


