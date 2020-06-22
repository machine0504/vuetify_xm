<template>
	<v-container>
		<v-row class="mb-12">
			<v-col cols="12 pb-0" class="d-flex">
				<v-text-field v-model="searchxx" label="输入幢序号,精确查询" class="mx-4" clearable="" outlined dense>
				</v-text-field>
				<v-btn class="mr-4 blue darken-3" dark @click="query()">查询</v-btn>
				<v-btn class="mr-4 blue darken-3" dark @click="goMerge()">合并</v-btn>
			</v-col>
			<v-divider class="mx-3"></v-divider>
			<v-col cols="12 py-0">
				<!-- table 显示           -->
				<v-data-table :headers="headers" :items="items" :search="search" :page.sync="page" :items-per-page="itemsPerPage" show-select v-model="selected"
				 item-key="zxh" @page-count="pageCount = $event" no-data-text="未查询到任何数据" no-results-text="未匹配到任何信息" hide-default-footer>
					<template v-slot:item.actions="{ item }">
						<v-btn class="" color="blue lighten-4" small rounded @click="goToZhxx(item)">
							详情
						</v-btn>
						<v-btn class="ml-2" color="blue lighten-4" small rounded @click="goChaifen(item)">
							拆分
						</v-btn>
					</template>
				</v-data-table>
				<!-- 分页区 -->
				<div class="text-center py-4">
					<v-pagination v-model="page" :length="pageCount"></v-pagination>
				</div>
			</v-col>
		</v-row>
		<v-btn color="blue darken-3" fab fixed dark right bottom to="/ctt/zhxj/xj">
			新建
		</v-btn>
	</v-container>
</template>

<script>
    import { getZh1ByCjr, getZh1ByTj } from '../../../apis/ctt-zh'

    export default {
        data() {
            return {
				selected: [],
				searchxx:'',
				search: "",
				page: 1,
				pageCount: 0,
				itemsPerPage: 5,
                headers: [
                    {text: '幢序号', value: 'zxh',align: 'center'},
					{text: '期现房', value: 'qxfmc',align: 'center', filterable: false},
                    // {text: '幢登记单元代码', value: 'zhdjdydm',align: 'center', filterable: false},
                    // {text: '幢编码', value: 'zhbm',align: 'center', filterable: false},
					// {text: '宗地序号', value: 'zdxh',align: 'center', filterable: false},
					{text: '宗地坐落', value: 'zdzl',align: 'center', filterable: false},
					{text: '项目名称', value: 'xmmc',align: 'center', filterable: false},
					// {text: '路街巷', value: 'ljx',align: 'center', filterable: false},
					// {text: '小区/院号', value: 'xqyh',align: 'center', filterable: false},
                    // {text: '楼号', value: 'lh',align: 'center', filterable: false},
                    {text: '坐落', value: 'zl',align: 'center', filterable: false},
					{text: '总层数', value: 'zcs',align: 'center', filterable: false},
					// {text: '地上层数', value: 'dscs',align: 'center', filterable: false},
					// {text: '地下层数', value: 'dxcs',align: 'center', filterable: false},
					{text: '建成年代', value: 'jcnd',align: 'center', filterable: false},
					{text: '操作', value: 'actions',align: 'center', sortable: false},
                ],
                items: []
            }
        },
        methods:{
		  query(){
			  if(this.searchxx){
				  let pData = {"query": {}}
				  pData.query.zxh = this.searchxx
				  pData.query.issfyx = "1"
				  getZh1ByTj(pData).then(data => {
					  console.log(data)
					  this.items = data
				  }).catch((err) => {
					  this.$message.error(err)
				  })
			  }else{
				  getZh1ByCjr({"query":{"issfyx":"1"}}).then(resp => {
				  	this.items = resp
				  }).catch((err) => {
				  	this.$message.error(err);
				  });
			  }
		  },
		  goToZhxx (item) {
			this.$store.commit('CTTYw/zh/clearZh')
			this.$store.commit('CTTYw/zh/setZh',item)
			this.$router.push('/ctt/zh/zhxx')
		  },
		  /**
		   * 拆分
		   */
		  goChaifen(obj) {
		  	console.log("goChaifen", obj);
		  	this.$router.push("/ctt/zh/split?zxh=" + obj.zxh)
		  },
		  /**
		   * 合并
		   */
		  goMerge(){
		  	if(!this.selected.length || this.selected.length < 2 ){
		  	    this.$message.error('待合并幢不能少于2个,请确认!')
		  		return false
		  	}else if(this.selected.length >= 5){
		  		this.$message.error("目前待合并幢最多为5个,请确认!");
		  		return false
		  	}else {
		  		for (let i=0;i<this.selected.length-1;i++) {
		  			if(this.selected[i].zdxh!=this.selected[i+1].zdxh){
		  				this.$message.error('待合并幢必须在同一宗地下,请确认!')
		  				return false
		  			}
		  		}
				this.$store.commit('CTTYw/zh/clearZhList')
				this.$store.commit('CTTYw/zh/setZhList',this.selected)
				this.$router.push('/ctt/zh/merge')
		  	}
		  }
        },
        created() {
            //进入页面时发送请求
			getZh1ByCjr({"query":{"issfyx":"1"}}).then(resp => {
				this.items = resp
			}).catch((err) => {
				this.$message.error(err);
			});
        }
    }
</script>

<style>
</style>
