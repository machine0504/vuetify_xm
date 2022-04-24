
<template>
  <div class="bit-page-container">
    <!-- 内容区域 -->
    <bit-input
      class="search-input"
      required
      auto-grow
      label="全称"
      placeholder="请输入权利人全称"
	  v-model="searchData.grqch"
    ></bit-input>
    <bit-input
      class="search-input"
      required
      auto-grow
      label="证件号码"
      placeholder="请输入权利人证件号码"
	  v-model="searchData.zjhm"
    ></bit-input>
    <div style="display:flex;justify-content: flex-end">
      <div>
        <v-btn large color="primary" style="margin-right: 30px" @click="searchFn">
          <v-icon
            size="20"
            style="width: 10px; margin-top: 4px; margin-right: 6px"
            >mdi-magnify</v-icon
          >
          搜索
        </v-btn>
      </div>
    </div>
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef" v-if="show">
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table
          class="bit-table-2"
          ref="bitTable2Ref"
          :headers="headers"
          :items="listData"
          :height="resultRefH - 1"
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
            <span style="width: 0 !important"></span>
            <v-btn
              class="mb-1 ml-2 mt-1 bit-table-2-btn"
              color="primary"
              @click="detail(item)"
            >
              退款
              <v-icon style="width: 10px; margin-top: 1.5px"
                >mdi-chevron-right</v-icon
              >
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
      resultRefH: 0,
      listLoad: false,
      headers: [
        { text: '业务名称', align: 'center', value: 'ywmc' },
        { text: '业务编号', align: 'center', value: 'ywbh' },
        { text: '买卖合同号', align: 'center', value: 'mmhth' },
        { text: '合同状态', align: 'center', value: 'htzt' },
        { text: '房屋坐落', align: 'center', value: 'fwzl' },
        { text: '不动产单元号', align: 'center', value: 'hdjdydm' },
        { text: '购房人', align: 'center', value: 'gfr' },
        { text: '子账号余额', align: 'center', value: 'zzhye' },
        { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' },
      ],
      listData: [],
	  show:false,
	  searchData:{},
    }
  },
  methods: {
	searchFn(){
		if(this.searchData.grqch){
			if(this.searchData.zjhm){
				this.$http.post('/clfzjjg/getZxBjList', {
					grqch: this.searchData.grqch,
					zjhm: this.searchData.zjhm
				}).then((res) => {
					console.log(5556, res)
					this.listData=res
					this.show=true
				})
			}else{
				this.$confirm('请输入权利人证件号码!',[{
					text:'知道了'
				}])
			}
		}else{
			this.$confirm('请输入权利人姓名!',[{
				text:'知道了'
			}])
		}
	},
    //详情
    detail(item) {
		if(item.ywbh){
			this.$confirm(`您确定要退款${item.zzhye}元吗?`,[{
				text:'否',	
			},{
				text:'是',
				onPress:()=>{
					this.$http.post('/spfzjjg/doXnzzhTksqOnline',{
						ywbh:item.ywbh
					}).then(res=>{
						console.log(5466,res)
					})
				}
			}])
		}else{
			this.$confirm('业务编号不存在!',[{
				text:'知道了'
			}])
		}
    },
    //上拉加载
    pullLoadingFn() {
      console.log(1)
    },
  },
}
</script>



