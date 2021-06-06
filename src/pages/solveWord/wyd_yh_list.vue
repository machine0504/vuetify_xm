<template>
  <div class="page-list px-4 py-3">
    <!-- 查询 -->
    <!-- <template>
      <div class="search-div">
        <div class="r">
          <template>
            <bit-input class="search-input" v-model="searchData.ywbh" auto-grow label="业务编号" placeholder="请输入业务编号"></bit-input>
          </template>

          <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
            <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
        </div>
      </div>
    </template> -->


    <!--按钮-->
    <template>
      <v-btn class="ml-1 l0" color="primary" @click="goToAddFn()">
        提出问题
        <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
      </v-btn>
    </template>

    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-1 mt-md-4 mt-lg-8" style="margin-top:10px">
        <v-data-table
            class="bit-table"
            :headers="headers"
            :items="listData"
            item-key="xh"
            :page="pageData.currPageNo"
            :items-per-page="pageData.pageSize"
            :mobile-breakpoint="959"
            hide-default-footer
            fixed-header
        >
          <!-- 解答时间 -->
          <template v-slot:item.jdsj="{ item }">
            {{nvlStr(item.jdsj,'等待解答中')}}
          </template>
          <!-- 解答 -->
          <template v-slot:item.jd="{ item }">
            {{nvlStr(item.jd,'等待解答中')}}
          </template>
          <!-- 完成率 -->
          <template v-slot:item.wcl="{ item }">
            {{nvlStr(item.wcl,'0%')}}
          </template>

          <!-- 评论 -->
          <template v-slot:item.pj="{ item }">
            {{nvlStr(item.pj,'未评价')}}
          </template>

          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <!-- 历史记录 -->
            <template>
              <v-btn v-if="item.jdsj==null||item.jdsj==''" class="ml-1 l0" color="primary" @click="goDeleteFn(item)">
                删除
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn v-if="item.jdsj==null||item.jdsj==''" class="ml-1 l0" color="primary" @click="goDetailFn(item)">
                查看
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn v-if="item.jdsj !=''" class="ml-1 l0" color="primary" @click="changeQuerstion(item)">
                修改
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn v-if="item.jdsj !=''" class="ml-1 l0" color="primary" @click="goPlFn(item)">
                评论
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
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
    </template>

  </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import moment from "moment";
export default {
  name: 'wyd_yh_list',
  components: {},
  data() {
    return {
      nameExit,
      isLoad:true,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      pageData:{
        currPageNo: 2, //当前页
        pageSize: 2000, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },
      headers: [],
      listData:[],
      searchData:{
        grxh:''
      },

    };
  },
  created() {

  },
  watch: {

  },
  async mounted() {
    await this.init();
  },
  async beforeRouteEnter(to, from, next) {
    next();
  },
  methods: {
    //初始化
    async init(){
      this.headerFn();
      console.log('个人数据:--->',this.grInfo);
      this.searchData.grxh = this.grInfo.grxh
      this.getListDataFn();
    },
    //初始化header
    headerFn(){
      this.headers = [
        /*{ text: '问题内容', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'wt' },*/
        { text: '重要度', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'zyd' },
        { text: '完成率', align: 'center', sortable: false, class: 'bit-table-header', width: '5%', value: 'wcl' },
        { text: '解答时间', align: 'center', sortable: false, class: 'bit-table-header', width: '5%', value: 'jdsj' },
        /*{ text: '解答内容', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'jd' },*/
        { text: '评价', align: 'center', sortable: false, class: 'bit-table-header', width: '5%', value: 'pj' },
        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
      ];
    },
    //获取数据
    async getListDataFn(callback){
      let getData = {
        txrxh:this.searchData.grxh
      }
      console.log('查询数据---->',getData);
      await this.$loading.show();
      await this.$http.post('/wyd/findByParam', getData).then(async res=>{
        this.listData = [];
        console.log('getListDataFn查询结果---->',res);
        if (res.length > 0) {
          this.listData = res;
          this.listData.forEach(item=>{
            let jdsj = item.jdsj;
            if(jdsj != null && jdsj !=''){
              item.jdsj = moment(item.jdsj).format('YYYY-MM-DD HH:mm:ss')
            }else {
              item.jdsj=''
            }
          })
          /*this.pageData.pageSize = +res.pageSize;
          this.pageData.currPageNo = +res.currPageNo;
          this.pageData.pageTotal = +res.pageTotal;
          this.pageData.total = +res.total;*/
          this.isLoad = false;
          await this.$loading.hide();
        } else {
          this.isLoad = false;
          await this.$loading.hide();
        }
      }).catch(err => {
        this.isLoad = false;
      });
    },
    //搜索
    async searchFn(){
      await document.activeElement.blur();
      await this.$loading.show()
      this.pageData.currPageNo = 1;
      await this.getListDataFn()
    },
    nvlStr(str,text){
      if(str==null || str == ''){
        return text
      }
      return str
    },
    //跳转到新增问题页面
    goToAddFn(){
      this.$bit.router.push('/wyd_yh_add',{type:'add'});
    },
    //删除问题
    async goDeleteFn(item){
      await this.$confirm(`是否确认删除该问题?`, [
        { text: '暂不删除' },
        {
          text: '确认删除',
          onPress: async () => {
            await this.$loading.show();
            await this.$http.post(`/wyd/deleteWydByid?xh=${item.xh}`).then(async res => {
              await this.$loading.hide();
              await this.getListDataFn();
            });
          }
        }
      ]);
    },
    //修改问题
    async changeQuerstion(item){
      this.$bit.router.push("/wyd_yh_add",{type:'edit',wydinfo:item})
    },
    //评论
    async goPlFn(item){
      this.$bit.router.push("/wyd_yh_pl",{wydinfo:item})
    },
    async goDetailFn(item){
      this.$bit.router.push("/wyd_yh_add",{type:'detail',wydinfo:item})
    }

  }
};
</script>

<style lang="scss" scoped>
@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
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
