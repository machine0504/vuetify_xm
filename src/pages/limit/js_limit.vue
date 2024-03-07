<template>
  <div class="yewu-box">
    <template>
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r">
            <template>
              <bit-input
                class="search-input"
                v-model="searchData"
                auto-grow
                placeholder="请输入..."
                clearable
              ></bit-input>
            </template>
            <v-btn @click="searchDataFn" class="mb-1 ml-2 mt-1" color="primary">
              <v-icon
                size="20"
                style="width: 10px; margin-top: 4px; margin-right: 6px"
                >mdi-magnify</v-icon
              >
              搜索
            </v-btn>
          </div>
        </div>
      </div>
    </template>
    <!-- 业务处理 -->
    <bit-title :title="titletext + '(' + pageInfoIndex + '/' + pagetotel + ')'">
      <template slot="btn">
        <v-btn depressed text color="primary" @click="searchFn">
          <v-icon size="18">mdi-refresh</v-icon>
          <span style="line-height: 20px">刷新</span>
        </v-btn>
      </template>
    </bit-title>

    <div
      ref="scroll"
      @scroll="debouncewatchsrcoll"
      class="table-div"
      v-pullLoading:[listLoad]="pullLoadingFn"
    >
      <v-card
        :class="{ isactive: index + 1 == pageInfoIndex }"
        class="mb-6 orange lighten-5"
        v-for="(item, index) in listcomputed"
        :key="index"
      >
        <v-card-text class="py-0">
          <v-row>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input
                auto-grow
                label="业务名称"
                v-model="item.sjywmc"
                disabled
              ></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input
                auto-grow
                label="业务编号"
                v-model="item.ywbh"
                disabled
              ></bit-input>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="d-flex justify-space-around">
          <v-btn color="primary" @click="js_dialog(item)">解除限制</v-btn>
          <v-btn color="primary" @click="goDetailFn(item)">详细</v-btn>
          <v-btn color="primary" @click="goYwrz(item)">进度</v-btn>
        </v-card-actions>
      </v-card>
    </div>
    <v-dialog v-model="dialog1" max-width="90%">
      <v-card v-if="dialog1">
        <v-card-title class="headline">
          填写原因
          <v-btn
            icon
            color="red"
            absolute
            :right="true"
            @click="dialog1 = !dialog1"
          >
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid">
            <text-area-auto-complete
              :rules="validateRules.NOEmpty"
              label="请填写解除限制原因"
              v-model="js_yijian"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red lighten-4" @click="dialog1 = false" rounded
            >取消</v-btn
          >
          <v-btn color="blue lighten-4" rounded @click="js_limit_fn">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import validateRules from '@/common/validate-rules'

import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'

export default {
  name: 'js_limit',
  components: {
    TextAreaAutoComplete,
  },
  computed: {
    listcomputed: function () {
      this.yewuItems.forEach((item) => {
        item.zhuanghao = ''
        try {
          item.zhuanghao = item.ldhTmp.toString()
          if (item.sbjg === '' || item.sbjg == null) {
            item.sbjg = 0
          } else {
            item.sbjg = parseInt(item.sbjg)
          }

          if (item.qlqsrq) {
            item.qlqsrq2 = this.$bit.bitDateFormat(item.qlqsrq)
            item.qlqsrq2 = item.qlqsrq2.substring(0, 10)
          }
        } catch (e) {}
      })
      return this.yewuItems
    },
  },
  activated() {
    if (this.zt == 1) {
      this.searchFn()
    }
  },
  data: () => ({
    versionType: window.baseConfig.versionType,

    ywbh: '',
    zt: 1,

    yewuItems: [],
    searchData: '',
    dialog: false,
    click_item: {}, //选中某行进行处理
    yjnr: '', //意见内容

    yjnrList: [],
    valid: false,
    validateRules: {
      ...validateRules,
    },
    grInfo: {},
    isShowHtbh: false,
    isYSShowHtbh: false,
    isXmmcShow: false,

    shifouguidang: false,
    pageInfo: {
      currPageNo: 1,
      pageSize: 20,
    },

    titletext: '业务处理',
    listLoad: false,

    //特殊提交判断符
    showsubmitbox: false,
    showsubmitJD: false,
    showyushoufangan: false,
    showsubmitjghsgd: false,
    showsubmitfuhe: false,
    showsubmittk: false,

    submitywbh: '',
    checkbox: false,
    ysxkzh: '',
    ysxkzbz: '',
    fzrq: '',
    //重庆签字签章配置数据
    qianzhangkeywordArr: [
      //价格会商
      {
        ywxh: 21418,
        addParentFileNum: ['5679'],
        keyWord:
          '5679_重庆市中心城区商品住房销售价格自律会商确认表,5679_时间盖章',
      },
      //进度查勘
      {
        ywxh: 21518,
        addParentFileNum: ['5643'],
        keyWord: '5643_现场勘察人02',
      },
      {
        ywxh: 21519,
        addParentFileNum: ['5643'],
        keyWord: '5643_勘察记录表单位盖章',
      },
      //预售方案
      {
        ywxh: 21132,
        addParentFileNum: ['5688'],
        keyWord: '5688_审查人,5688_审查人意见,5688_审查人日期',
      },
      {
        ywxh: 21133,
        addParentFileNum: ['5688'],
        keyWord: '5688_审核人,5688_审核人意见,5688_审核人日期',
      },
      {
        ywxh: 21134,
        addParentFileNum: ['5688', '5638'],
        keyWord:
          '5688_批准人,5638_预售方案监管部门盖章,5688_批准人意见,5688_批准人日期',
      },
      {
        ywxh: 80039,
        addParentFileNum: ['5714'],
        keyWord:
          '5714_重庆市中心城区商品住房销售价格自律会商确认表,5714_时间盖章',
      },
    ],

    //进度流程
    jindu: [
      { name: '项目管理', ywxh: 21316, jindu: '一审' },
      { name: '项目管理|幢新建', ywxh: 41137, jindu: '一审' },
      { name: '项目管理|宗地新建', ywxh: 31164, jindu: '一审' },
      { name: '进度勘察', ywxh: 21516, jindu: '受理' },
      { name: '进度勘察', ywxh: 21517, jindu: '现场签字确认1' },
      { name: '进度勘察', ywxh: 21518, jindu: '现场签字确认2' },
      { name: '进度勘察', ywxh: 21519, jindu: '归档' },
      { name: '价格会商', ywxh: 21416, jindu: '一审' },
      { name: '价格会商', ywxh: 21417, jindu: '二审' },
      { name: '价格会商', ywxh: 21418, jindu: '归档' },
      { name: '预售方案', ywxh: 21132, jindu: '一审' },
      { name: '预售方案', ywxh: 21133, jindu: '二审' },
      { name: '预售方案', ywxh: 21134, jindu: '归档' },
    ],

    isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,

    ShowTiJiao: true,

    showLIstMore: false,

    pagetotel: 0,
    pageInfoIndex: 0,
    dataHeight: [],

    liushuidio: false,
    jyzjlsarr: [],

    timeout: null,
    dialog1: false,
    js_yijian: '',
    js_ywbh: '',
  }),
  created() {
    this.grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'))

    this.ywxh = this.$route.query.ywxh
    this.searchFn()
  },

  methods: {
    //解除限制
    js_dialog(item) {
      this.dialog1 = true
      this.js_ywbh = item.ywbh
    },
    js_limit_fn() {
      this.$http.post(`/limit/start/secureGrDw`,{
        ywbh:this.js_ywbh,
        optUserId:JSON.parse(localStorage.getItem('_userinfo')).grxh,
        ywxh:this.ywxh
      })
        .then((res) => {
          this.dialog1=false
          console.log(res)
          if(res){
            this.$api.submitData({ hdxh: this.ywxh, ywbh: res, yijian: this.js_yijian }).then(res1=>{
              //刷新es
              this.$http.post('/bms/search/exsitYwbhsListToEs',{
                ywbhs:[res]
              }).then(res2=>{
                this.$confirm('提交成功!',[{
                  text:'知道了',
                  onPress:()=>{
                    this.$router.push('/index')
                  }
                }])
              })
            })
          }
      })
    },
    debouncewatchsrcoll() {
      if (this.timeout) {
        clearTimeout(this.timeout)
      }
      this.timeout = setTimeout(() => {
        this.watchsrcoll()
      }, 50)
    },
    //滚动时的方法监听
    watchsrcoll() {
      console.log('11111')
      let odivArr = document.querySelectorAll('.lighten-5')
      if (odivArr.length != this.dataHeight.length) {
        this.dataHeight = []
        let showheight = 0
        odivArr.forEach((div) => {
          showheight = div.offsetHeight + 24 + showheight
          this.dataHeight.push(showheight)
        })
      }
      for (let i = 0; i < this.dataHeight.length; i++) {
        if (this.$refs.scroll.scrollTop + 100 < this.dataHeight[i]) {
          this.pageInfoIndex = i + 1
          break
        }
      }
    },
    //搜索时点击的方法
    searchDataFn() {
      this.$refs.scroll.scrollTop
      this.$loading.show()
      this.pageInfo = {
        currPageNo: 1,
        pageSize: 20,
      }
      this.$http
        .post('/bms/search/pageSearch', {
          ...this.pageInfo,
          query: this.searchData,
          hddyxh: '800350',
          zt: this.zt,
          xtmc: '交易',
        })
        .then((res) => {
          this.$loading.hide()
          this.yewuItems = []
          this.yewuItems = res.rows
          this.$refs.scroll.scrollTop = 0
          this.pagetotel = res.total
          if (res.rows.length > 0) {
            this.pageInfoIndex = 1
          }
        })
    },
    //滚动时列表查询
    pullLoadingFn() {
      if (this.showLIstMore) {
        this.$message.error('已无更多数据')
        return false
      }
      this.$loading.show()
      if (!this.listLoad) {
        this.listLoad = true
        this.pageInfo.currPageNo = this.pageInfo.currPageNo + 1
        this.$http
          .post('/bms/search/pageSearch', {
            ...this.pageInfo,
            query: this.searchData,
            hddyxh: '800350',
            zt: this.zt,
            xtmc: '交易',
          })
          .then((res) => {
            this.$loading.hide()
            this.listLoad = false
            this.pagetotel = res.total
            if (res.rows.length < 20) {
              this.showLIstMore = true
              this.yewuItems = [...this.yewuItems, ...res.rows]
              return false
            }
            if (this.pageInfo.currPageNo == 1) {
              this.yewuItems = res.rows
            } else {
              this.yewuItems = [...this.yewuItems, ...res.rows]
            }
          })
      }
    },

    //初始化
    async searchFn() {
      this.$loading.show()
      this.showLIstMore = false
      this.pageInfo = {
        currPageNo: 1,
        pageSize: 20,
      }
      this.searchData = ''
      let esobj = {
        currPageNo: 1,
        pageSize: 20,
        hddyxh: '800350',
        zt: this.zt,
        xtmc: '交易',
        query: '',
      }
      this.$http.post('/bms/search/pageSearch', esobj).then((res) => {
        this.$loading.hide()
        this.yewuItems = []
        this.yewuItems = res.rows
        this.$refs.scroll.scrollTop = 0
        this.pagetotel = res.total
        if (res.rows.length > 0) {
          this.pageInfoIndex = 1
        }
      })
    },
    //业务日志
    goYwrz(item) {
      this.$router.push(
        `/process?ywxh=800350&ywbh=${item.ywbh}`
      )
    },
    //详情
    async goDetailFn(item) {
      this.$bit.router.push('/limit_detail', {
        ywbh: item.ywbh,
        ywxh: item.hddyxh,
        zt: this.zt,
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.yewu-box {
  display: flex;
  padding: 10px 10px;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
}
.table-div {
  width: 100%;

  overflow-y: auto;
  padding-bottom: 40px;
  padding-top: 20px;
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

.isactive::before {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 5px;
  height: 100%;

  background: #ffb25a;
  content: '';
}
.huituianniu {
  background: #f54743 !important;
  border-color: #f54743 !important;
  color: #fff;
  border-radius: 3px;
}
.tijiaoanniu {
  background: #1d87d1 !important;
  border-color: #1d87d1 !important;
  color: #fff;
  border-radius: 3px;
}
.checkBox {
  display: inline;
}
</style>
