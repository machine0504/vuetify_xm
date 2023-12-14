<template>
  <div class="bit-page-container">
    <!-- 内容区域 -->
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 搜索区域 -->
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r">
            <bit-input class="search-input bit-search-input" v-model="searchData.paycode" auto-grow placeholder="请输入非税缴款码">
              <template v-slot:bitappend>
                <template>
                  <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                    <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                    搜索
                  </v-btn>
                </template>
              </template>
            </bit-input>
          </div>
        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
				<bit-title title="查询结果" tip="(点击图标查看PDF)" v-if="zjlbData.length>0"></bit-title>
				<div class="result-div" v-if="zjlbData.length>0">	
					<template v-for="(r,i) in zjlbData">
						<div class="result-img-div" :key="'r_'+i" @click="goPDFFn(r)">
							<img src="../../assets/Pdf.png"/>
						</div>
					</template>
				</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'query_nontax',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: {  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
			pageSetData:{
				searchArea:{
					show:true,
					keywordArr:[{label:'',value:'payCode',placeholder:'请输入非税缴款码'}]
				},
			},
      searchData: {
				paycode:''
			},
			ywbh:'',
      zjlbData: [],
    };
  },
  created() { },
  async mounted() {
  },
  methods: {
    //搜索
    async searchFn() {
     await document.activeElement.blur();
     if (this.searchData.paycode==''||this.searchData.paycode===null||this.searchData.paycode===void 0) {
       this.$message.warning(`请输入非税缴款码!`);
       return false;
     }
     await this.$loading.show();
		 this.zjlbData = [];
		 let lsArr = [];
     await this.$api.getAdi('yth-get-ywbh-jkm',{PAYCODE:this.searchData.paycode}).then(async re=>{
     	this.ywbh = re.ywbh;
     	if(this.ywbh){
     		await this.$http.post('/v1/business/queryPdfForWorkflow',{ ywbh: `${this.ywbh}` }).then(async res=>{
     			//处理数据
					if(res&&res.length>0){
						res.forEach(val1=>{
							if(val1&&val1.wj.length>0){
								val1.wj.forEach(val=>{
									if(val.mc==='登记费票'){
										lsArr.push(val);
									}
								})
							}
						})
					}
					if(lsArr.length>0){
						this.zjlbData = lsArr;
						console.log(this.zjlbData)
						return false;
					}
					await this.$loading.hide();
     			await this.$confirm('未查询到相关数据!',[{text:'知道了'}])
     		})
     	}else{
     		await this.$loading.hide();
     		await this.$confirm('未查询到相关数据!',[{text:'知道了'}])
     	}	
     })	
		},
		//查看PDF
		goPDFFn(item){
			this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + item.lj) });
		}
  }
};
</script>

<style lang="scss" scoped>
.result-area{
	margin-top: 20px;
}
.result-div{
	margin-top:20px;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-wrap: wrap;
	.result-img-div{
		display: flex;
		justify-content: flex-start;
		align-items: center;
		width: 150px;
		height:150px;
		margin:10px;
		img{
			width: 150px;
			height:150px;
			cursor: pointer;
		}
	}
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
			.search-btn{
				position: fixed;
				top: 68px;
				right: 0% !important;
				margin-right: calc(10% + 44px);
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
