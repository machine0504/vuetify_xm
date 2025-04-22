<template>
  <div class="page-list pa-4">
    <div>
      <div class="addbtns">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="add" v-if="isAddGg">
          新增
        </v-btn>
        <v-select v-if="selectShow"
          v-model="filterStatus"
          :items="statusOptions"
          label="筛选状态"
          outlined
          dense
          style="max-width: 150px;"
          class="ml-2"
          @change="handleStatusChange"
        ></v-select>
      </div>
    </div>
    <!-- 查询结果 -->
    <template>
      <div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" >
            <bit-input v-model="zgmc"   class="search-input"  label="关键字"  auto-grow  ></bit-input>
            <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
              <v-icon  size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
					</div>
				</div>
			</div>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table 
          class="bit-table" 
          :headers="headers" 
          :items="listData"
          :mobile-breakpoint="959"
          no-data-text="未查询到任何数据"
          :server-items-length="total"
          :footer-props="{
            itemsPerPageText:'每页数量',
            itemsPerPageOptions:[10,15,20,30]
          }"
          @update:items-per-page="changeItemPerPage"
          @update:page="changePageNum"
          :page.sync="currpageno"
          :items-per-page.sync="pagesize"
          disable-sort
        >
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="detail(item)" v-if="!item.zt">
              详情
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="detailFn(item)" v-if="item.zt">
              详情
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="submit(item)" v-if="!item.zt&&item.hdwzh=='尾活动'">
              审核
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="back(item)"  v-if="!item.zt&&item.hdwzh=='尾活动'">
              回退
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="tijiao(item)"  v-if="!item.zt&&item.hdwzh=='首活动'">
              提交
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="deleteFn(item)"  v-if="!item.zt&&item.hdwzh=='首活动'">
              删除
            </v-btn>
          </template>
          <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
            {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
          </template>
        </v-data-table>
      </div>
    </template>
  </div>
</template>

<script>
export default {
  name: 'list',
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      listData: [],
      currpageno: 1,
      pagesize: 15,
      total: 0,
      pageTotal: 0,
      ywxh: '',
      zgmc:'',
      llywmc:'',
      isAddGg:false,
      hddy:null,
      // 新增状态筛选相关数据
      filterStatus: '全部',
      selectShow:true,
      statusOptions: [
        { text: '全部', value: '全部' },
        { text: '进行中', value: '进行中' },
        { text: '已完成', value: '已完成' }
      ],
    };
  },
  async mounted() {
    if (this.$route.query.ywxh) {
      this.ywxh = this.$route.query.ywxh;
    }
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      this.listTypeFn();
      this.getList()
    },
    listTypeFn() {
      this.headers = [
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header',value: 'ywbh',  },
        { text: '公告标题', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zgmc', },
        { text: '填写日期', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
        { text: '操作', align: 'center', class: 'bit-table-header', sortable: false,value: 'btns', }
      ]
    },
    // 新增状态变化处理
    handleStatusChange() {
      this.currpageno = 1; // 重置到第一页
      this.getList();
    },
    searchDataFn(){
      this.getList()
    },
    async getList() {
      await this.$http.get(`/ywdy/getYwdy?ywmcxh=${this.ywxh}`).then(async res=>{
        if(res.hddy.hdwzh=='首活动'&&res.hddy.hdmc=='填写'){
          this.isAddGg=true
          this.hddy=res.hddy
          this.selectShow=false
          this.filterStatus=''
        }
        this.llywmc=res.hddy.llywmc
        this.hdmc=res.hddy.hdmc
        await this.$loading.show();
        this.$http.post('/web/pubQueryList', {
          pagesize: this.pagesize,
          currpageno: this.currpageno,
          ywdyxh: this.ywxh,
          llywmc:this.llywmc,
          hdmc:this.hdmc,
          ywzt: this.filterStatus,
          zgmc:this.zgmc
        }).then(async res => {
          if(res.rows.length>0){
          this.listData = res.rows.map(item => {
            item.cjsj = this.timeCheck(item.cjsj)
            return item
          })
          this.total = res.total
          this.pageTotal = res.pageTotal
          await this.$loading.hide();
          }
        })
      })
    },
    timeCheck(time) {
      var date = new Date(time).toJSON();
      var newDate = new Date(+new Date(date) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
      return newDate
    },
    tijiao(item){
      this.$http.post("/web/pubSubmit",{
        hdxh:this.ywxh,
        ywbh:item.ywbh,
        yijian:'同意'
      }).then(res1=>{
        this.$confirm('提交成功!',[{
          text:'知道了',
          onPress:()=>{
            this.$router.push('/index')
          }
        }])
      })
    },
    deleteFn(item){
        this.$http.post('/web/pubDelete', {
          ywbh: item.ywbh
        }).then(res => {
          this.$confirm('删除成功!',[{
            text:'知道了',
            onPress:()=>{
              this.$http.post('/web/pubQueryList', {
                pagesize: this.pagesize,
                currpageno: this.currpageno,
                ywdyxh: this.ywxh,
                llywmc:this.llywmc,
                hdmc:this.hdmc,
                ywzt: this.filterStatus,
                zgmc:this.zgmc
              }).then(async res => {
                this.listData = res.rows.map(item => {
                  item.cjsj = this.timeCheck(item.cjsj)
                  return item
                })
                this.total = res.total
                this.pageTotal = res.pageTotal
              })
            }
          }])
        })
    },
    add(){
      this.$router.push(`/notice_manage?ywxh=${this.hddy.ywdyxh}`)
    },
    detail(item) {
      if (item) {
        this.$router.push(`/notice_manage?ywbh=${item.ywbh}&zgxh=${item.zgxh}&hdxh=${this.ywxh}`)
      }
    },
    detailFn(item){
      if (item) {
        this.$router.push(`/notice_manage?ywbh=${item.ywbh}&zgxh=${item.zgxh}&btn=1`)
      }
    },
    submit(item){
      this.$http.post("/web/pubSubmit",{
        hdxh:this.ywxh,
        ywbh:item.ywbh,
        yijian:'同意'
      }).then(res1=>{
        this.$confirm('审核完成!',[{
          text:'知道了',
          onPress:()=>{
            this.$router.push('/index')
          }
        }])
      })
    },
    back(item) {
      this.$http.post("/web/pubBack",{
        hdxh:this.ywxh,
        ywbh:item.ywbh,
        yijian:'不同意'
      }).then(res1=>{
        this.$confirm('提交成功',[{
          text:'知道了',
          onPress:()=>{
            this.$router.push('/index')
          }
        }])
      })
    },
    //改变每页多少条
    changeItemPerPage(val) {
      this.pagesize = val === -1 ? this.itemsTotal : val
      this.currpageno = 1
      this.getList()
    },
    //跳转到页数
    changePageNum(val) {
      this.currpageno = val
      this.getList()

    },
  }
};
</script>

<style lang="scss" scoped>
.addbtns{
  display: flex;
  width: 100%;
  justify-content: flex-end;
}
.btn-div {
  margin-bottom: 5px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.l0 {
  letter-spacing: 0 !important;
}

.create-btn-div {
  position: fixed;
  right: 60px;
  bottom: 30px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.create-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1976d2;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 1;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
  font-size: 15px;
}

@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    .l {
      width: 100%;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      .search-input {
        flex: 2;
        margin-right: 10px;
        &.type {
          flex: 1;
        }
      }
    }
    .r {
      width: 100%;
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
    .r {
      text-align: right;
    }
  }
}
</style>
