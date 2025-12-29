<template>
  <div ref='content' class='yewu-box'>
    <template>
      <div class="search-area" ref="searchRef">

        <template>
          <v-row>
            <v-col v-if="!isBeiHai" cols="12" sm="12" md="6" lg="3">
              <bit-input auto-grow label="业务关键字" v-model="searchData.query"></bit-input>
            </v-col>
            <v-col v-if='(isChongQing||showxzqh)&&!isBeiHai' cols="12" sm="12" md="6" lg="3">
              <bit-select auto-grow :noDefault='true' :items='chongqingqx' :clearable="true" item-text="dickey" item-value="dicvalue" label="所属区域" v-model="searchData.ssqx"></bit-select>
            </v-col>
            <v-col v-if='isChongQing' cols="12" sm="12" md="6" lg="3">
              <bit-select auto-grow :noDefault='true' :items='yewuleibie' :clearable="true" item-text="text" item-value="text" label="业务类型" v-model="hddyxh"></bit-select>
            </v-col>
            <v-col v-if='!isChongQing' cols="12" sm="12" md="6" lg="3">
              <bit-date label="开始时间" auto-grow v-model="searchData.beginDateStr" :today="false"></bit-date>
            </v-col>
            <v-col v-if='!isChongQing' cols="12" sm="12" md="6" lg="3">
              <bit-date label="结束时间" auto-grow v-model="searchData.endDateStr" :today="false"></bit-date>
            </v-col>
            <v-col v-if='!isChongQing' cols="12" sm="12" md="6" lg="3">
              <v-autocomplete item-text="key" item-value="value" v-model="searchData.llywmc" :items="llywmcArr" dense chips no-data-text='搜索不到相关数据' label="请选择业务类别"></v-autocomplete>
            </v-col>
            <v-col v-if='!isChongQing&&!isBeiHai' cols="12" sm="12" md="6" lg="3">
              <bit-select auto-grow :noDefault='true' :items='ywztsz' :clearable="true" item-text="text" item-value="value" label="业务状态" v-model="searchData.ywzt"></bit-select>
            </v-col>
           
            <!-- <v-col v-if="!isChongQing&&searchData.llywmc=='预售许可新建'" cols="12" sm="12" md="6" lg="3">
              <bit-input auto-grow label="预售套数" v-model="searchData.ysts"></bit-input>
            </v-col>
            <v-col v-if="!isChongQing&&searchData.llywmc=='预售许可新建'" cols="12" sm="12" md="6" lg="3">
              <bit-input auto-grow label="预售套数" v-model="searchData.ysmj"></bit-input>
            </v-col> -->
            <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>搜索
            </v-btn>
            
          </v-row>
        </template>

      </div>

    </template>
    <!-- 业务处理 -->
    <bit-title :title="titletext+'('+pagetotel+')'">
      <template slot="btn">
        <v-btn depressed text color="primary" @click="searchFn">
          <v-icon size="18">mdi-refresh</v-icon>
          <span style="line-height: 20px;">刷新</span>
        </v-btn>
      </template>
    </bit-title>

    <div ref='scroll' @scroll="watchsrcoll" class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
      <v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
        <v-card-text class="py-0">
          <v-row>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="业务名称" v-model="item.sjywmc" disabled></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
            </v-col>
            <!-- <v-col v-if="zt == 1" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="业务状态" v-model="item.hdmc" disabled></bit-input>
						</v-col> -->
            <v-col cols="12" v-if='isChongQing' sm="12" md="6" lg="4">
              <bit-input auto-grow label="企业名称" v-model="item.dwqch" disabled></bit-input>
            </v-col>
            <v-col v-if="isChongQing&&item.sjywmc!='单位管理'" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="项目名称" v-model="item.xmtgm" disabled></bit-input>
            </v-col>
            <v-col v-if="isChongQing&&item.sjywmc!='单位管理'" cols="12" sm="12" md="6" lg="4">
              <bit-input label="所属区域" disabled v-model='item.ssxzqhmc' :items="chongqingqx" item-text="dickey" item-value="dicvalue" clearable></bit-input>
            </v-col>

            <v-col v-if="item.sjywmc=='预售许可新建'" cols="12" sm="12" md="6" lg="4">
              <bit-input label="预售套数" disabled v-model='item.ysts' :items="chongqingqx" item-text="dickey" item-value="dicvalue" clearable></bit-input>
            </v-col>

            <v-col v-if="item.sjywmc=='预售许可新建'" cols="12" sm="12" md="6" lg="4">
              <bit-input label="预售面积"   suffix="㎡" disabled v-model='item.ysmj' :items="chongqingqx" item-text="dickey" item-value="dicvalue" clearable></bit-input>
            </v-col>
			
			<v-col v-if="item.llywmc.indexOf('预售许可') > -1 || item.sjywmc=='现售备案'" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="开发企业名称" disabled v-model='item.kfdwmc' clearable></bit-input>
			</v-col>
			<v-col v-if="item.llywmc.indexOf('预售许可') > -1 || item.sjywmc=='现售备案'" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="业务办结时间" disabled v-model='item.wcsj' clearable></bit-input>
			</v-col>
			<!-- <v-col v-if="item.llywmc.indexOf('预售许可') > -1 || item.sjywmc=='现售备案'" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="预售证号" disabled v-model='item.jyywzmzshm' clearable></bit-input>
			</v-col> -->
			
			<v-col v-if="item.llywmc.indexOf('商品期房转移：网签资管备案|收款新建') > -1 || item.llywmc.indexOf('商品现房转移：网签资管备案|收款新建') > -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="开发企业名称" disabled v-model='item.kfdwmc' clearable></bit-input>
			</v-col>
			<v-col v-if="item.llywmc.indexOf('商品期房转移：网签资管备案|收款新建') > -1 || item.llywmc.indexOf('商品现房转移：网签资管备案|收款新建') > -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="买受人" disabled v-model='item.xgr.jd_xgr.grqch' clearable></bit-input>
			</v-col>
			<v-col v-if="item.llywmc.indexOf('商品期房转移：网签资管备案|收款新建') > -1 || item.llywmc.indexOf('商品现房转移：网签资管备案|收款新建') > -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="建筑面积" disabled v-model='item.jzmj' clearable></bit-input>
			</v-col>
			<v-col v-if="item.llywmc.indexOf('商品期房转移：网签资管备案|收款新建') > -1 || item.llywmc.indexOf('商品现房转移：网签资管备案|收款新建') > -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="合同号" disabled v-model='item.htbh' clearable></bit-input>
			</v-col>
			<v-col v-if="item.llywmc.indexOf('商品期房转移：网签资管备案|收款新建') > -1 || item.llywmc.indexOf('商品现房转移：网签资管备案|收款新建') > -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input label="合同总价" disabled v-model='item.cjjg' clearable></bit-input>
			</v-col>

            <v-col v-if='!isChongQing' cols="12" sm="12" md="6" lg="4">
              <bit-input v-if="item.llywmc.indexOf('预售许可') > -1 || item.sjywmc=='现售备案'" auto-grow label="坐落" disabled v-model='item.zzl'></bit-input>
			  <bit-input v-else auto-grow label="坐落" disabled v-model='item.zl'></bit-input>
            </v-col>
            <v-col v-if='isBeiHai' cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="业务状态" disabled v-model='item.status'></bit-input>
            </v-col>
            <v-col v-if='isBeiHai' cols="12" sm="12" md="6" lg="3">
              <bit-input auto-grow label="业务是否有效" disabled v-model="item.sfyx"></bit-input>
            </v-col>
            <!-- <v-col v-if="(item.llywmc.indexOf('预售许可') > -1)|| (item.llywmc.indexOf('监管协议') > -1) || (item.llywmc.indexOf('监管付款') > -1) || (item.llywmc.indexOf('监管节点核定') > -1)" cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="项目坐落" v-model="item.xmzl" disabled></bit-input>
						</v-col> -->

          </v-row>
        </v-card-text>
        <v-card-actions class="d-flex justify-space-around">
          <v-btn color="primary" @click="detail(item)">详细</v-btn>
          <!-- <v-btn color="primary" @click="goYwrz(item)">{{$CT.YWRZ}}</v-btn> -->
          <v-btn color="primary" @click="goYwrz(item)">进度</v-btn>
        </v-card-actions>
      </v-card>

    </div>
    <v-bottom-navigation v-if='false' v-model="zt" @change="searchFn()" fixed color="blue lighten-1">
      <v-btn>
        <span>处理</span>
        <v-icon>mdi-clipboard-arrow-right</v-icon>
      </v-btn>
      <v-btn>
        <span>已办结业务</span>
        <v-icon>mdi-clipboard-check</v-icon>
      </v-btn>
    </v-bottom-navigation>

  </div>
</template>

<script>
import validateRules from '@/common/validate-rules'
export default {
  name: 'queryListInfo',
  components: {

  },
  data: () => ({
    versionType: window.baseConfig.versionType,
    ywbh: "",
    zt: 0,
    yewuItems: [],
    searchData: {},
    yjnr: "", //意见内容
    validateRules: {
      ...validateRules
    },
    grInfo: {},
    pageInfo: {
      currPageNo: 1,
      pageSize: 20,
    },
    titletext: '业务数据汇总',
    listLoad: false,
    isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
    isBeiHai: window.baseConfig.versionType.indexOf('北海') != -1,
    chongqingqx: [],
    booleanYW: [{dickey:"是",dicvalue:false},{dickey:'否',dicvalue:true}],
    yewuleibie: [
      { key: '21216', text: '单位管理一审' },
      { key: '21216', text: '单位管理办结' },
      { key: '21316', text: '项目管理一审' },
      { key: '21316', text: '项目管理办结' },
      { key: '31164', text: '项目管理|宗地新建一审' },
      { key: '31164', text: '项目管理|宗地新建办结' },
      { key: '41137', text: '项目管理|幢新建一审' },
      { key: '41137', text: '项目管理|幢新建办结' },
      { key: '21416', text: '自律会商一审' },
      { key: '21417', text: '自律会商二审' },
      { key: '21418', text: '自律会商归档' },
      { key: '21418', text: '自律会商办结' },
      { key: '80038', text: '自律再会商一审' },
      { key: '80039', text: '自律再会商归档' },
      { key: '80039', text: '自律再会商办结' },
      { key: '21516', text: '进度勘察受理' },
      { key: '21517', text: '进度勘察现场签字01' },
      { key: '21518', text: '进度勘察现场签字02' },
      { key: '21519', text: '进度勘察归档' },
      { key: '21519', text: '进度勘察办结' },
      { key: '21132', text: '预售方案一审' },
      { key: '21133', text: '预售方案二审' },
      { key: '21134', text: '预售方案三审' },
      { key: '21134', text: '预售方案办结' },
      { key: '15991', text: '买卖' }
    ],
    ywztsz: [{ text: '进行中', value: '0' }, { text: '已办结', value: '1' }],
    ywzt: '',
    hddyxh: "",
    ssqx: "",
    llywmcArr: [],
    llywmc: "",
    sjywmc: "",
    pagetotel: 0,
    pageInfoIndex: 0,
    showLIstMore: false,
    showxzqh: false,
    endDateStr: "",
    beginDateStr: "",

  }),
  created() {

    //使用业务名称查询
    this.$http.get('/bms/search/getLlywmcMap').then(res => {
      let keyobj = JSON.parse(res)
      for (let i in keyobj) {
        let obj = {
          key: i,
          value: keyobj[i]
        }
        this.llywmcArr.push(obj)
      }
    })
    this.grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));

    try {
      if (this.grInfo.dwinfo.xzqhxh == '320900' || this.grInfo.dwinfo.xzqhxh == null) {
        this.showxzqh = true
      }
    } catch (e) {
      this.showxzqh = false
    }
    //这里取重庆的区县代码
    try {
      let allxzqh = JSON.parse(localStorage.getItem('allXZQH'))
      allxzqh.forEach(item => {
        if (this.isChongQing) {
          if (item.dicvalue == '500000') {
            this.chongqingqx = item.shiList[0].qxList
          }
        } else {
          if (item.dicvalue == '320000') {
            item.shiList.forEach(shilist => {
              if (shilist.dicvalue == '320900') {
                this.chongqingqx = shilist.qxList
              }
            })
          }
        }
      })
    } catch (e) {
      this.chongqingqx = []
    }

    this.ywxh = this.$route.query.ywxh;
    this.searchData = this.$getSearch('queryListInfo')
    if(!this.isBeiHai){
      this.searchFn()
    }
   
  },
  computed: {

  },
  mounted() {
    let resultRefH = this.$refs.searchRef.offsetHeight
    let contentheight = this.$refs.content.offsetHeight
    let height = contentheight - resultRefH - 30
    this.$refs.scroll.style.height = ` ${height}px`

  },
  methods: {
    //搜索时点击的方法
    searchDataFn() {
      if(this.isBeiHai){
        this.beihaisousuo()
        return false
      }
      console.log(this.searchData)
      console.log(this.searchData.hddyxh)
      this.$setSearch('queryListInfo', this.searchData)
      this.$loading.show()
      let hdmc = ''
      let ywxh = ''
      console.log(this.hddyxh)
      this.yewuleibie.forEach(item => {
        if (item.text == this.hddyxh) {
          hdmc = item.text
          ywxh = item.key
        }
      })
      if (hdmc.indexOf('办结') >= 0) { this.zt = 1 } else { this.zt = 0 }
      this.pageInfo = { currPageNo: 1, pageSize: 20, }
      let obj = {}
      if (this.isChongQing) {
        obj = {
          llywmc: this.searchData.llywmc, hddyxh: ywxh, ssqx: this.searchData.ssqx, ...this.pageInfo, query: this.searchData.query, zt: this.zt
        }
      } else {
        let sjywmc = ''
        this.llywmcArr.forEach(item => {
          if (item.value == this.llywmc) {
            console.log(item)
            sjywmc = item.key
          }
        })
        obj = {
          sjywmc: sjywmc, llywmc: this.searchData.llywmc, hddyxh: ywxh, ssqx: this.searchData.ssqx, ...this.pageInfo, query: this.searchData.query,
          endDateStr: this.searchData.endDateStr, beginDateStr: this.searchData.beginDateStr, zt: this.searchData.ywzt,ysmj:this.searchData.ysmj,
          ysts:this.searchData.ysts
        }
      }
      this.$http.post('/bms/search/pageSearchYwStatus', { ...obj }).then(res => {
        this.$loading.hide()
        this.yewuItems = res.rows
        this.$refs.scroll.scrollTop = 0
        this.pagetotel = res.total
        console.log(res.rows)
        if (res.rows.length > 0) {
          this.pageInfoIndex = 1
        }
        if (res.rows.length < 20) {
          this.showLIstMore = true
        }
      })
    },
    //滚动时列表查询
    pullLoadingFn() {
      if(this.isBeiHai){
        return false
      }
      if (this.showLIstMore) {
        this.$message.error('已无更多数据')
        return false
      }
      this.$loading.show()
      if (!this.listLoad) {
        this.listLoad = true
        let ywxh = ''
        this.yewuleibie.forEach(item => {
          if (item.text == this.hddyxh) {
            ywxh = item.key
          }
        })
        this.pageInfo.currPageNo = this.pageInfo.currPageNo + 1
        let obj = {}
        if (this.isChongQing) {
          obj = {
            llywmc: this.searchData.llywmc, hddyxh: ywxh, ssqx: this.searchData.ssqx, ...this.pageInfo, query: this.searchData.query, zt: this.zt
          }
        } else {
          let sjywmc = ''
          this.llywmcArr.forEach(item => {
            if (item.value == this.llywmc) {
              console.log(item)
              sjywmc = item.key
            }
          })
          obj = {
            sjywmc: sjywmc, llywmc: this.searchData.llywmc, hddyxh: ywxh, ssqx: this.searchData.ssqx, ...this.pageInfo, query: this.searchData.query,
            endDateStr: this.searchData.endDateStr, beginDateStr: this.searchData.beginDateStr, zt: this.searchData.ywzt
          }
        }
        this.$http.post('/bms/search/pageSearchYwStatus', { ...obj }).then(res => {
          this.$loading.hide()
          this.listLoad = false
          if (res.rows.length < 20) {
            this.$message.error('已无更多数据')
            this.yewuItems = [...this.yewuItems, ...res.rows]
            this.showLIstMore = true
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
      if(this.isBeiHai){
        this.yewuItems = []
        this.pageotel  = 0
        this.searchData ={}
        return false
      }
      this.$loading.show()
      this.showLIstMore = false
      this.zt = 0
      // this.hddyxh = null
      // this.ssqx = null
      // this.sjywmc = ''
      // this.endDateStr = ''
      // this.ywzt = ''
      // this.beginDateStr = ''
      // let esobj = {
      //   currPageNo: 1,
      //   pageSize: 20,
      //   query: ''
      // }
      let obj = {}
      if (this.isChongQing) {
        obj = {
          llywmc: this.searchData.llywmc, ssqx: this.searchData.ssqx, ...this.pageInfo, query: this.searchData.query, zt: this.zt
        }
      } else {
        let sjywmc = ''
        this.llywmcArr.forEach(item => {
          if (item.value == this.llywmc) {
            console.log(item)
            sjywmc = item.key
          }
        })
        obj = {
          sjywmc: sjywmc, llywmc: this.searchData.llywmc, ssqx: this.searchData.ssqx, ...this.pageInfo, query: this.searchData.query,
          endDateStr: this.searchData.endDateStr, beginDateStr: this.searchData.beginDateStr, zt: this.searchData.ywzt
        }
      }
      this.$http.post('/bms/search/pageSearchYwStatus', obj).then(res => {
        this.$loading.hide()
        this.yewuItems = res.rows
        this.$refs.scroll.scrollTop = 0
        this.pagetotel = res.total
        if (res.rows.length > 0) {
          this.pageInfoIndex = 1
        }
      })
    },


    watchsrcoll() {
      // let oidv = document.querySelector('.lighten-5')
      // this.pageInfoIndex = Math.round(this.$refs.scroll.scrollTop/oidv.offsetHeight) + 1
      // if(this.pageInfoIndex>this.pagetotel){
      // 	this.pageInfoIndex = this.pagetotel
      // }
    },

    beihaisousuo(){
      if(this.searchData.llywmc==''||this.searchData.llywmc==null||this.searchData.llywmc==undefined){
        this.$message.error('请先选择业务类型！')
        return false
      }
      this.$http.post('/v2/business/query/all/param',{llywmc:this.searchData.llywmc,start:this.searchData.beginDateStr,end:this.searchData.endDateStr}).then(res=>{
        this.yewuItems = res
        this.yewuItems.forEach(item=>{
          if(item.deleted==false){
            item.sfyx = '是'
          }else{
            item.sfyx = '否'
          }
        })
        this.pageotel = res.length
      })
    },




    //业务日志
    goYwrz(item) {

      this.$router.push(`/process?ywxh=${item.hddyxh}&ywbh=${item.ywbh}`)
    },
    // 详情
    async detail(item) {
      if (item.llywmc.indexOf('测绘成果备案新建') != -1) {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else {
        await this.$loading.show();
        if (item.llywmc.indexOf('资金监管节点核定') != -1) {
          this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管协议') != -1) {
          this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管收款') != -1) {
          this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管付款') != -1) {
          this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('期转现') != -1) {
            this.$bit.router.push('/detail_qzx', { ywbh: item.ywbh, ywxh: item.hddyxh });
		} else if (item.llywmc.indexOf('现售许可') != -1) {
				this.$bit.router.push('/detailXian_Shou', { ywbh: item.ywbh, ywxh: item.hddyxh });
		} else if (item.sjywmc.indexOf('预售许可变更') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('预售许可') != -1) {
          if (item.sjywmc.indexOf('单位管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('价格会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('项目管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('进度勘察') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
          else {
            this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        } else if (item.llywmc.indexOf('预售方案') != -1) {
          await this.$loading.hide()
          this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('建设进度查勘') != -1) {
          this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('幢价格会商') != -1) {
          this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('现售许可') != -1) {
          this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('单位新建') != -1) {
          this.$bit.router.push('/ctt/res/ndw/yw/detail', {
            ywbh: item.ywbh,
            ywdl: 6518,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户变更') != -1) {
          this.$bit.router.push('/ctt/res/h/change', { 
            ywbh: item.ywbh,
            ywdl: 6718,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户拆分') != -1) {
          this.$bit.router.push('/ctt/res/h/split', {
            ywbh: item.ywbh,
            ywdl: 6728,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户合并') != -1) {
          this.$bit.router.push('/ctt/res/h/merge', {
            ywbh: item.ywbh,
            ywdl: 6723,
            ywxh: item.hddyxh,
          }, true)
        }else if (item.llywmc.indexOf('幢变更') != -1) {
          this.$bit.router.push('/ctt/res/zh1/change', { 
            ywbh: item.ywbh,
            ywdl: 6668,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢拆分') != -1) {
          this.$bit.router.push('/ctt/res/zh1/split', {
            ywbh: item.ywbh,
            ywdl: 6678,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢合并') != -1) {
          this.$bit.router.push('/ctt/res/zh1/merge', {
            ywbh: item.ywbh,
            ywdl: 6673,
            ywxh: item.hddyxh,
          }, true)
        } else {
          if (this.$bit.isStaffFn(item, item) === '是') {
            this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.xgrqllb.split(',')[3] == '经纪企业' && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
            this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('现房') != -1) {
            this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('期房') != -1) {
            this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('存量房') != -1) {
            this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else {
            this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        }
      }
    },
  }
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
  overflow: hidden;
  overflow-y: scroll;
  padding-bottom: 40px;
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
