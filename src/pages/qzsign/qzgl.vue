
<template>
	<div class="bit-page-container">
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
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<span style="width: 0 !important;"></span>
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" v-if='false' color="primary" @click="detail(item)">
						详情
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
					<v-btn    class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="qianzi(item)">
						签章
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

	
	</div>
</template>

<script>
export default {
	name: 'qzgl',
	data() {
		return {
			resultRefH:0,
			listLoad:false,
			headers:[
                { text: '单位全称', align: 'center', value: 'dwqch' },
                { text: '登记单元代码', align: 'center', value: 'djdydm' },
                { text: '业务编号', align: 'center', value: 'ywbh' },
                { text: '坐落', align: 'center', value: 'zl' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			listData:[],
			isChongQing: window.baseConfig.versionType.indexOf('重庆')!=-1,
			isTongLing: window.baseConfig.versionType.indexOf('铜陵')!=-1,
		    grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),


			QianZiLianJie:'',
			showQianzhang:true,
		};
	},
	created() {
        this.$http.post('/jgdzqz/hqddqzywlb',{}).then(res=>{
            console.log(res)
            this.listData=res
        })
    },
	methods: {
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
		async qianzi(item){
			
			
			//获取电子签章状态
			await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:item.ywbh}).then(async qianzhang=>{
                if(qianzhang.isExist){
					//如果签章状态是完成，就调取签章文件下载接口，签章文件电子调取企业key接口
                    if(qianzhang.signData.isFinish){
						await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:item.ywbh},{bitload:false})
                        await this.$http.post('/jgdzqz/update/data',{ywbh:item.ywbh})
						
					}
				
				}
				this.$http.post('adiAllPost/dsj-dzyq-ckqyKey',{ywbh:item.ywbh,tyshxydm:this.grInfo.dwinfo.zjhm}).then(qiyekey=>{
					if(qiyekey.isExist=='true'){
                        if(qiyekey.sealKey.sfbz=='是'){
                           this.$message.success('该业务已经签章完毕')
						}else{
							//获取签章任务的地址
							this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:item.ywbh,signusertype:2,zjhmList:this.grInfo.zjhm}).then(async people=>{
                                await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:item.ywbh,flowId:people.flowId})
								let isshow = false
								people.signUrlData.forEach(item=>{
									if(item.userNumber == this.grInfo.zjhm){
										isshow =true
										this.QianZiLianJie = item.signUrl
									}
								})
								if(isshow){
									//铜陵展示签字链接
									if(this.isTongLing){
										window.open(this.QianZiLianJie)
									}else{
                                        this.$router.push(`/qianziiframe?ywbh=${item.ywbh}&ywxh=${item.ywmcxh}`)
									}
									
								}else{
									this.$message.success('该业务已被其他签章管理员受理')
								}
							})
						}
					}else{
						if(qianzhang.isExist){
							this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:item.ywbh,signusertype:2,zjhmList:this.grInfo.zjhm}).then(async people=>{
                                await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:item.ywbh,flowId:people.flowId})
								let isshow = false
								people.signUrlData.forEach(item=>{
									if(item.userNumber == this.grInfo.zjhm){
										isshow =true
										this.QianZiLianJie = item.signUrl
									}
								})
								if(isshow){
									if(this.isTongLing){
										
										window.open(this.QianZiLianJie)
									}else{
                                        this.$router.push(`/qianziiframe?ywbh=${item.ywbh}&ywxh=${item.ywmcxh}`)
									}
								}else{
									this.$message.success('该业务已被其他签章管理员受理')
								}
							})
						}else{
							this.$http.post('/jgdzqz/tlbcdzqzQyKey',{ywbh:item.ywbh,tyshxydm:this.grInfo.dwinfo.zjhm,certinfo:this.grInfo.zjhm}).then(baocunkey=>{
								this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:item.ywbh,signusertype:2,zjhmList:this.grInfo.zjhm}).then(async people=>{
									await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:item.ywbh,flowId:people.flowId})
									let isshow = false
									people.signUrlData.forEach(item=>{
										if(item.userNumber == this.grInfo.zjhm){
											isshow =true
											this.QianZiLianJie = item.signUrl
										}
									})
									if(isshow){
										if(this.isTongLing){
											window.open(this.QianZiLianJie)
										}else{
											this.$router.push(`/qianziiframe?ywbh=${item.ywbh}&ywxh=${item.ywmcxh}`)
										}
									}else{
										this.$message.success('该业务已被其他签章管理员受理')
									}
							    })
							})
						}
					}
				})
					
			})
		   
		},
		changeLianjie(){
			var obj = document.getElementById("lianjie");
			obj.select();
			document.execCommand("Copy","false",null)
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
</style>


