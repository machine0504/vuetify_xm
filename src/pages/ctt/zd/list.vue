<template>
	<v-container>
		<v-row class="mb-12">
			<v-col cols="12 pb-0" class="d-flex">
				<v-text-field v-model="searchxx" label="输入宗地序号,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="query()">查询</v-btn>
				<v-btn class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table class="ctt" show-select v-model="selected" :headers="headers" 
				 :items="items" item-key="zdxh" no-data-text="未查询到任何数据" :server-items-length="itemsTotal"
				 :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}" :page.sync="pageNo" 
				 :items-per-page.sync="itemsPerPage" @update:items-per-page="changeItemPerPage" @update:page="changePageNum"
				 disable-sort>
					<template v-slot:item.actions="{ item }">
						<v-btn class="" color="blue lighten-4" small rounded @click="goToZdxx(item)">
							详情
						</v-btn>
						<v-btn class="ml-2" color="blue lighten-4" small rounded @click="goChaifen(item)">
							拆分
						</v-btn>
					</template>
					<template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
					    {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
					</template>
				</v-data-table>
				<!-- 分页区 -->
			</v-col>
		</v-row>
		<v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/zd/xj">
			新建
		</v-btn>
	</v-container>
</template>

<script>
    import { getZdByCjr,getZdByTj } from '../../../apis/zd'

    export default {
        data() {
            return {
				selected: [],
				searchxx:'',
				search: "",
				page: 1,
				//数据总条数
				itemsTotal: 0,
				//每页数据量
				itemsPerPage: 10,
				//当前页号
				pageNo: 1,
                headers: [
                    {text: '宗地序号', value: 'zdxh',align: 'center'},
					{text: '地籍子区序号', value: 'djzqxh',align: 'center', filterable: false},
					{text: '地籍子区名称', value: 'djzqmc',align: 'center', filterable: false},
					// {text: '路街巷', value: 'ljx',align: 'center', filterable: false},
					// {text: '小区/院号', value: 'xq',align: 'center', filterable: false},
                    {text: '坐落', value: 'zl',align: 'center', filterable: false},
					{text: '宗地面积', value: 'zdmj',align: 'center', filterable: false},
					{text: '操作', value: 'actions',align: 'center', sortable: false}
                ],
                items: []
            }
        },
		created() {
			this.queryByPage()
		},
        methods:{
			changeItemPerPage(val) {
			    this.itemsPerPage = val === -1 ? this.itemsTotal : val;
			    this.pageNo = 1
			    this.queryByPage()
			},
			changePageNum(val) {
			    this.pageNo = val
			    this.queryByPage()
			
			},
			queryByPage() {
				let pData = {
					pageno: this.pageNo,
					pagesize: this.itemsPerPage,
					"query": {"issfyx":"1"}
				}
				getZdByCjr(pData).then(resp => {
					this.items = resp.rows;
					this.itemsTotal = resp.total;
				}).catch((err) => {
					this.$message.error(err);
				});
			},
		  query(){
			  this.pageNo = 1;
			  this.itemsPerPage = 10;
			  if(this.searchxx){
				  let pData = {
				  	pageno: this.pageNo,
				  	pagesize: this.itemsPerPage,
				  	"query": {
						"issfyx":"1",
						"zdxh":this.searchxx
						}
				  }
				  getZdByTj(pData).then(resp => {
					  this.items = resp.rows;
					  this.itemsTotal = resp.total;
				  }).catch((err) => {
					  this.$message.error(err)
				  })
			  }else{
				  this.queryByPage();
			  }
		  },
		  //详情
		  goToZdxx (item) {
			this.$router.push("/ctt/zd/detail?zdxh=" + item.zdxh)
		  },
		  /**
		   * 拆分
		   */
		  goChaifen(obj) {
		  	console.log("goChaifen", obj);
		  	this.$router.push("/ctt/zd/split?zdxh=" + obj.zdxh)
		  },
		  /**
		   * 合并
		   */
		  goMerge(){
		  	if(!this.selected.length || this.selected.length < 2 ){
		  	    this.$message.error('待合并宗地不能少于2个,请确认!')
		  		return false
		  	}else if(this.selected.length >= 5){
		  		this.$message.error("目前待合并宗地最多为5个,请确认!");
		  		return false
		  	}else {
		  		for (let i=0;i<this.selected.length-1;i++) {
		  			if(this.selected[i].djzqxh!=this.selected[i+1].djzqxh){
		  				this.$message.error('待合并宗地必须在同一地籍子区下,请确认!')
		  				return false
		  			}
		  		}
				this.$store.commit('CTTYw/zd/clearZdList')
				this.$store.commit('CTTYw/zd/setZdList',this.selected)
				this.$router.push('/ctt/zd/merge')
		  	}
		  }
        }
    }
</script>

<style>
</style>
