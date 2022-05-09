<template>
	<div class='yewu-box'>
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
					          <bit-input   class="search-input"  label="请输入关键字"  auto-grow  ></bit-input>
                               <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
                                <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                                搜索
                            </v-btn>
					</div>
				</div>
			</div>
		    <div class="result-area" ref="resultRef">
			<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				hide-default-footer
				fixed-header
				disable-pagination
                :height="resultRefH-1"
                v-tablePullLoading:[listLoad]="pullLoadingFn"
				disable-filtering
				disable-sort
				>
                <template v-slot:item.btns="{  item}">
					<span style="width: 0 !important;"></span>
					<v-btn @click="clfmmShenQing(item)" v-if="ywdy.hddy.sjywmc.indexOf('买卖')>=0"   class="ml-1 l0"  color="primary" >
					    全款买卖
					</v-btn>
					<v-btn @click="clfmmdyShenQing(item)"  v-if="ywdy.hddy.sjywmc.indexOf('买卖')>=0"   class="ml-1 l0"  color="primary" >
					    按揭买卖
					</v-btn>
					<v-btn @click="shenqing(item)"  v-if="ywdy.hddy.sjywmc.indexOf('买卖')<0"   class="ml-1 l0"  color="primary" >
					    房源发布
					</v-btn>
					<v-btn @click='shenqingfh(item)'   class="ml-1 l0"  color="warning" >
					    房源复核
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
</template>

<script>
	
	

    
	export default {
        name:'list_clf_fangyuan',
		components: {
		
		},
		data(){
            return {
			versionType:window.baseConfig.versionType,
		
			ywbh: "",
			zt: 0,
			
			listData: [],
			searchData:"",
	        resultRefH:0,
			headers:[
                { text: '房源委托业务编号 ', align: 'center', value: 'ywbh' },
                { text: '房屋坐落', align: 'center', value: 'location' },
                { text: '委托人', align: 'center', value: 'name' },
                { text: '操作', align: 'center nowrap', value: 'btns',width:'255px' }
            ],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            pageInfo:{
                currPageNo : 1,
				pageSize : 20,
            },

           
            listLoad:false,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			getywdy:{},

			showbtn:false,
            }
		},
		async created() {
			this.ywdy = await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh })
			if(this.$route.query.showbtn){
                this.showbtn =  this.$route.query.showbtn
			}
			
		    this.searchFn()
		},
        async mounted(){
		    
            this.$refs.resultRef.style.height = `calc(100% - ${110}px)`
            this.resultRefH = this.$refs.resultRef.offsetHeight
        },
		computed: {

		},
		methods: {
		
            //搜索时点击的方法
            searchDataFn(){
                this.$loading.show()
			    this.pageInfo={
                    currPageNo : 1,
				    pageSize : 20,
                }
            },
            //滚动时列表查询
            pullLoadingFn(){
				if(this.showLIstMore){
                    this.$message.error('已无更多数据')
					return false
				}
               
                this.$loading.show()
                if(!this.listLoad){
                    this.listLoad= true
                    this.pageInfo.currPageNo =  this.pageInfo.currPageNo + 1
					let url = ''
					if(
						this.ywdy.hddy.sjywmc.indexOf('存量房转移')>=0|| this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵(买卖)')>=0
					){
						url = '/query/list/do/merchandise'
					}else{
						url = '/query/house/entrust'
					}
					this.$http.get(`${url}?entrustUserName=${this.grInfo.grqch}&unitName=${this.grInfo.dwinfo.dwqch}&size=20&currentPage=${this.pageInfo.currPageNo}`).then(res=>{
						this.$loading.hide()
						this.listLoad= false
						if(res.rows.length<20){
							this.$message.error('已无更多数据')
							this.listData = [...this.listData,...res.rows]
							this.showLIstMore = true
						}
						if(this.pageInfo.currPageNo==1){
							this.listData = res.rows
						}else{
							this.listData = [...this.listData,...res.rows]
						}
					})
                }
            },
			
            //初始化
			async searchFn(){
               let url = ''
				if(
					this.ywdy.hddy.sjywmc.indexOf('存量房转移')>=0|| this.ywdy.hddy.sjywmc.indexOf('存量房买卖抵(买卖)')>=0
				){
					url = '/query/list/do/merchandise'
				}else{
					url = '/query/house/entrust'
				}
				this.$http.get(`${url}?entrustUserName=${this.grInfo.grqch}&unitName=${this.grInfo.dwinfo.dwqch}&size=20&currentPage=${this.pageInfo.currPageNo}`).then(res=>{
					this.listData = res
                })
			},
             //缓存数据保存
			huancun(){
				let key = ['fb_scjy','fb_thbi','fb_cqnx']
				let huancunArr = []
				key.forEach(key=>{
					let obj = {
						ywbh:'',
						type:'房源发布',
						name:key,
						data:'',
						id:'',
						sm:"房源发布",
					}
					huancunArr.push(obj)
				})
				return huancunArr
			},
            async shenqing(item){
				this.$loading.show()
                let weituo =  await this.$api.queryDetailData({ywbh:item.ywbh})
				let data = {}
				data.hd = {}
				data.ywxh = this.$route.query.ywxh;
                data.hd.ywxlxh =  '80032';
              
				data.ssywbh = item.ywbh
				data.jd_gr  =  weituo.jd_gr.filter(item=>{
					return item.qllb=='所有权'
				})
                data.jd_f  =  weituo.jd_f
                data.jd_ql  =  weituo.jd_ql
				data.zjjg   =    weituo.zjjg
				data.zjr = weituo.zjr
				this.$loading.show()
				this.$api.saveData(data).then(async res=>{
					//房源发布的梯户比例 上次交易 
					let hunacundata = this.huancun()
					hunacundata.forEach(data=>{data.ywbh = res})
					this.$loading.show()
					await this.$http.post('/v2/business/save/pre/store',[...hunacundata])
					this.$loading.show()
					this.$router.push({path:'/fwfb_xq',query:{ywbh:res,ywxh:this.$route.query.ywxh}})
				})
            },
		
			//存量房买卖业务申请
		async clfmmShenQing(item){
			this.$loading.show()
			// let issubmit =  await this.$http.get('/validate/validate/is/traded?ywbh='+item.ywbh)
			// if(!issubmit){
			// 	this.$loading.hide()
			// 	this.$message.error('该房源已经申请买卖业务或存在其他限制情况')
			// 	return false
			// }
			this.$loading.show()
			let infoObj = await this.$api.queryDetailData({ywbh:item.ywbh})
			let validateObj = {
				hdjdydm:'',
				grqch:"",
				zjhm:'',
				bdcqzh:'',
			}
			infoObj.jd_gr.forEach(item=>{
				if(item.qllb=='所有权'){
                    validateObj.grqch = item.grqch
					validateObj.zjhm = item.zjhm
				}
			})
			validateObj.hdjdydm = infoObj.jd_f.zhlist[0].hlist[0].hdjdydm
			validateObj.bdcqzh = infoObj.jd_ql.syq[0].djywzmzshm
			let houseIsAccept = await this.$http.post('/validate/validate/limit/seal',{...validateObj})
			if(!houseIsAccept.validate){
				this.$message.error(houseIsAccept.result)
				return false
			}
			this.$loading.show()
			
			let data = {}
			data.hd = {
				ywxlxh:'18233'
			}
			data.businessinfo= {entrust:item.ywbh}
            data.ywxh = '15991'
			data.yd_gr  =  infoObj.jd_gr
			
			data.yd_f  =  infoObj.jd_f
			data.yd_ql  =  infoObj.jd_ql
			data.yd_gr.forEach(item=>{
				if(item.qllb=='所有权'){
					item.js='出让方'
					item.grlb = '出让方'
				}
				if(item.qllb=='抵押权'){
					item.js='抵押人'
					item.grlb = '抵押人'
				}
				if(item.qllb=='用益权'){
					item.js='出租方'
					item.grlb = '出租方'
				}
				if(item.qllb=='限制权'){
					item.js='被限制方'
					item.grlb = '被限制方'
				}
			})
			
			data.zjr = infoObj.zjr
			this.$api.saveData(data).then(async res=>{
				this.$loading.show()
				this.$router.push({path:'/fwmm_xq',query:{ywbh:res,ywxh:'15991'}})
			})
		},

		//存量房买卖加抵押申请
		async clfmmdyShenQing(item){
			this.$loading.show()
			let issubmit =  await this.$http.get('/validate/validate/is/traded?ywbh='+item.ywbh)
			if(!issubmit){
				this.$loading.hide()
				this.$message.error('该房源已经申请买卖业务或存在其他限制情况')
				return false
			}
			this.$loading.show()
			let infoObj = await this.$api.queryDetailData({ywbh:item.ywbh})
			let validateObj = {
				hdjdydm:'',
				grqch:"",
				zjhm:'',
				bdcqzh:'',
			}
			infoObj.jd_gr.forEach(item=>{
				if(item.qllb=='所有权'){
                    validateObj.grqch = item.grqch
					validateObj.zjhm = item.zjhm
				}
			})
			validateObj.hdjdydm = infoObj.jd_f.zhlist[0].hlist[0].hdjdydm
			validateObj.bdcqzh = infoObj.jd_ql.syq[0].djywzmzshm
			let houseIsAccept = await this.$http.post('/validate/validate/limit/seal',{...validateObj})
			if(!houseIsAccept.validate){
				this.$message.error(houseIsAccept.result)
				return false
			}
			this.$loading.show()
			let data = {}
			data.hd = {
				ywxlxh:'17789'
			}
			data.businessinfo= {entrust:item.ywbh}
            data.ywxh = '17869'
			data.yd_gr  = infoObj.jd_gr
		
			data.yd_f  =  infoObj.jd_f
			data.yd_ql  =  infoObj.jd_ql
			data.yd_gr.forEach(item=>{
				if(item.qllb=='所有权'){
					item.js='出让方'
					item.grlb = '出让方'
				}
				if(item.qllb=='抵押权'){
					item.js='抵押人'
					item.grlb = '抵押人'
				}
				if(item.qllb=='用益权'){
					item.js='出租方'
					item.grlb = '出租方'
				}
				if(item.qllb=='限制权'){
					item.js='被限制方'
					item.grlb = '被限制方'
				}
			})
			data.zjr = infoObj.zjr
			this.$api.saveData(data).then(async res=>{
				this.$loading.show()
				this.$router.push({path:'/fwmm_xq',query:{ywbh:res,ywxh:'17869'}})
			})
		},
		
		//房源复核申请
		async shenqingfh(item){
			this.$loading.show()
			let infoObj = await this.$api.queryDetailData({ywbh:item.ywbh})
			let fuhe = {
				hd:{ywxlxh:''}
			} 
			fuhe.jd_f = infoObj.jd_f
			fuhe.jd_ql = infoObj.jd_ql
			fuhe.jd_gr = infoObj.jd_gr.filter(dw=>{
				return dw.dwlb!='经纪企业'
			})
			fuhe.jd_ql.syq[0].sm = ''
			fuhe.ywxh = 90080
			fuhe.hd.ywxlxh = '90070'
			this.$api.saveData(fuhe).then(res=>{
				this.$router.push({path:'/fwfh_xq',query:{ywbh:res,ywxh:90080}})
			})
		},
		
      
		

   
      
    }
}
</script>

<style lang="scss" scoped>
.yewu-box{
    display: flex;
    padding: 10px 10px;
    flex-direction:column;
    height: 100%;
    box-sizing: border-box;
}
.table-div{
    width: 100%;
	overflow: hidden;
	overflow-y: scroll;
    padding-bottom:40px ;
}
.table-div::-webkit-scrollbar {
  display: none;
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
