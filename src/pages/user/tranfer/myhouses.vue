<template>
  <div class="page-list px-4 py-3" v-if="!isLoad">
    <!-- 提示信息 -->
    <template>
      <div class="tip-div" ref="tipDiv">
      </div>
    </template>
    <!-- 查询 -->
    <template>
      <div class="search-div" ref="searchDiv">
        <!-- <div class="r">
					<bit-input class="search-input" v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div> -->
        <qzhSearch v-if="this.versionType.indexOf('重庆')>=0" @qzhSearchClicj='searchClick'></qzhSearch>
      </div>
    </template>
    <!-- 多选 -->
    <template>
      <div ref="selectDiv" class="select-div">
        <!-- <v-switch v-if="!isMiddleman&&versionType.indexOf('盐城')!=-1&&listData.length>1" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)" @change="headerFn"></v-switch> -->
      </div>
    </template>
    <!-- 查询操作 -->
    <template v-if="!issxd&&versionType.indexOf('盐城')!=-1">
      <div ref="cxczref" class="cxcz">
        <div style="padding:8px 0">
          <v-btn color="primary" @click="djzlCx">不动产登记资料查询<v-icon right dark>mdi-home-search-outline</v-icon>
          </v-btn>
        </div>
        <div style="padding:8px 0">
          <v-btn color="primary" @click="zsztCx">不动产证书状态查询<v-icon right dark>mdi-home-search-outline</v-icon>
          </v-btn>
        </div>
        <div style="padding:8px 0">
          <v-btn color="primary" @click="wcnCx">未成年人不动产查询<v-icon right dark>mdi-home-search-outline</v-icon>
          </v-btn>
        </div>
        <div style="padding:8px 0">
          <v-btn color="primary" @click="yfwfCx">有房无房查询<v-icon right dark>mdi-home-search-outline</v-icon>
          </v-btn>
        </div>
        <div v-if="$bit.deviceType == 'PC'&&lb.indexOf('测试')==-1" style="padding:8px 0">
          <v-btn color="primary" @click="djtCx">地籍图查询<v-icon right dark>mdi-home-search-outline</v-icon>
          </v-btn>
        </div>
      </div>
    </template>
    <!-- 查询结果 -->
    <template>
      <div ref="resultDiv" class="result-div mt-1 mt-md-4 mt-lg-8" v-pullLoading:[listLoad]="pullLoadingFn">
        <v-data-table class="bit-table" :headers="headers" :items="listData" item-key="uuid" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort :show-select="showSelect" :single-select="false" v-model="selected">
          <template v-slot:header.data-table-select></template>
          <!-- 权利人列 -->
          <template v-slot:item.grqch="{ item }">
              <span v-if="$store.getters['desensitize/isShowAll']">{{ item.grqch }}</span>
              <span v-else>{{ $desensitize.name(item.grqch,true) }}</span>
          </template>
          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <v-btn class="ml-1 l0" color="primary" @click="housesDetail(item)">
                {{issxd?'查询':'查看'}}
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn v-if="false" class="ml-1 l0" color="primary" @click="gohouse(item)">
                登记查询
              </v-btn>
            </template>
          </template>

          <!-- 是否已查封 -->
          <template v-slot:item.sfcf="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.sfcf == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfcf }}</span>
              <span v-else style="font-weight: 700;">{{ item.sfcf }}</span>
            </template>
          </template>

          <!-- 是否已抵押 -->
          <template v-slot:item.sfdy="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.sfdy == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfdy }}</span>
              <span v-else style="font-weight: 700;">{{ item.sfdy }}</span>
            </template>
          </template>

          <!-- 是否已落宗 -->
          <template v-slot:item.hdjdydm="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700;">是</span>
              <span v-else style="color: #ff5252;font-weight: 700;">否</span>
            </template>
          </template>

          <!-- 备注 -->
          <template v-slot:item.bz="{ item }">
            <template>
              <span v-if="item.bz" style="color: #ff5252;">{{item.bz}}</span>
            </template>
          </template>

          <!-- 多选车位勾选抵押 -->
          <template v-slot:item.sfcjdyyw="{ item }">
            <!-- 业务办理 房 -->
            <template v-if="showSelect">
              <span style="display: flex;justify-content: center;align-items: center;" v-if="(item.ghyt+'').indexOf('住宅') != -1">{{ sfcjdyywFn('是', item) }}</span>
              <span style="display: flex;justify-content: center;align-items: center;" v-else>
                <!-- <v-radio-group class="bit-radio nowrap" v-model="item.sfcjdyyw" row>
									<v-radio label="是" value="是"></v-radio>
									<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
								</v-radio-group> -->
                <bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
              </span>
            </template>
            <template v-else>
              <span style="display: flex;justify-content: center;align-items: center;">{{ sfcjdyywFn('是', item) }}</span>
            </template>
          </template>

          <!-- 未获取到或匹配到数据 -->
          <template v-slot:no-data>
            <bit-empty tip="无"></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip="无"></bit-empty>
          </template>
        </v-data-table>
      </div>
    </template>
  </div>
</template>

<script>
import qzhSearch from '@/components/qzhSearch/qzhSearch'
import { nameExit } from '@/pages/apply/name';
export default {
  name: 'list_clf',
  components: { qzhSearch },
  data() {
    return {
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      lb: window.baseConfig.lb,
      isLoad: true,
      listLoad: true,
      pageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },
      headers: [],
      listData: [],
      showSelect: false,
      selected: [],
      searchData: {
        grqch: '',
        zjhm: '',
        zl: ''
      },
      btnType: {},
      zjrData: {},
      isMiddleman: false,
      issxd: false,
      isdfq:false,
    };
  },
  created() { },
  watch: {},
  async mounted() {
    if (this.$route.query.isSuxiaodeng) {
      this.issxd = true
    }
    if (this.$route.query.isdfq) {
      this.isdfq = true
    }
    this.isLoad = true;
    let size = Math.ceil(window.innerHeight / 50) + 2;
    console.log('pagesize', size)
    this.pageData.pageSize = size > 5 ? size : 5;
    if (this.$route.query) {
      if (this.$route.query.type == 'middleman') {
        this.isMiddleman = true;
        this.showSelect = true;
      }
    }
    if (this.versionType.indexOf('宝鸡') != -1) {
      this.xzqhdmArr = this.$bit.returnQXArrFn('610300');
    }
    if(this.versionType.indexOf('盐城')!=-1){
      this.xzqhdmArr = this.$bit.returnQXArrFn('320900');
      this.xzqhdmArr = this.xzqhdmArr.filter(item=>{
        return item.dickey.indexOf('大丰')>=0||item.dickey.indexOf('响水')>=0||item.dickey.indexOf('滨海')>=0||item.dickey.indexOf('阜宁')>=0||item.dickey.indexOf('射阳')>=0||item.dickey.indexOf('建湖')>=0||item.dickey.indexOf('东台')>=0
      })
      this.xzqhdmArr.unshift({
        dickey:'市本级',
        dicvalue:320900
      })
    }
    console.log(this.isMiddleman)
    await this.init();


  },

  async beforeRouteEnter(to, from, next) {
    next();
  },
  methods: {
    //1.不动产登记资料查询
    djzlCx() {
      this.$router.push({
        path: '/user/myhouses',
        query: {
          isSuxiaodeng: true,
          xzqhdm:this.searchData.xzqhdm
        }
      })
    },
    //2.有房无房查询
   yfwfCx() {
		let qxmc='市本级';
		if(this.searchData.xzqhdm==320904){
			qxmc = '大丰区'
		}
       this.$router.push({
         path: '/user/yfwfcx',
         query: {
           xzqhdm:qxmc
         }
       })
    },
    //3.不动产证书状态查询
    zsztCx() {
      this.$router.push('/bdcselect')
    },
    //4.地籍图查询
    djtCx() {
      this.$bit.router.push('/goThreePage', { payUrl: 'http://106.14.236.174:8077/proof-server/mapplat' });
    },
    //5.未成年人不动产查询
    wcnCx(){
	  let qxmc='市本级';
	  if(this.searchData.xzqhdm==320904){
			qxmc = '大丰区'
	  }
      this.$router.push({
        path: '/user/wcnselect',
        query: {
          xzqhdm:qxmc
        }
      })
    },
    //上拉加载
    async pullLoadingFn() {
      if (this.listLoad == false) {
        await this.$loading.show();
        this.pageData.currPageNo++;
        this.listLoad = true;
        let payLoad = { ...this.searchData, ...this.pageData, dqdwlb: this.grInfo.dqdwlb }
        if (this.$route.query.isSuxiaodeng) {
          payLoad.isSuxiaodeng = this.$route.query.isSuxiaodeng
          if (this.$route.query.isdfq) {
            payLoad.qxmc = '大丰区'
          } else {
            payLoad.qxmc = ' '
          }
        }
        await this.$http.post('/myhouse/business/house/list', payLoad, { bitload: false }).then(async res => {
          this.listData = [...this.listData, ...res.filter(val => { val.uuid = this.$bit.uuid(); return val })];
          await this.$loading.hide();
          this.listLoad = false;
          this.isLoad = false;
        })
      }
    },
    //初始化
    async init() {
      this.searchData.xzqhdm = this.$route.query.xzqhdm
      let isSelectxzqhdm = true
      if( this.searchData.xzqhdm!=''&& this.searchData.xzqhdm!=null&& this.searchData.xzqhdm!=undefined){
        isSelectxzqhdm = false
      }
      if (isSelectxzqhdm&&this.versionType.indexOf('宝鸡') != -1||(this.versionType.indexOf('盐城') != -1&&!this.isdfq)) {
        await this.inputDataPopFn(async inputRes => {
					console.log(inputRes)
          await this.$loading.show();
          //存量房
          if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
            this.searchData.grqch = this.$route.query.name ? this.$route.query.name : this.grInfo.grqch;
            this.searchData.zjhm = this.$route.query.zjhm ? this.$route.query.zjhm : this.grInfo.zjhm;
          } else {
            this.searchData.grqch = this.grInfo.dwinfo.dwqch;
            this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
          }
          console.log('初始化...')
          this.pageData.currPageNo = 1;
          this.listData = [];
          this.headerFn();
          if (this.versionType.indexOf('重庆') >= 0) {
            this.isLoad = false;
            await this.$loading.hide();
          } else {
            await this.getListDataFn(true);
          }
        })
      } else {
        await this.$loading.show();
        //存量房
        if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
          this.searchData.grqch = this.$route.query.name ? this.$route.query.name : this.grInfo.grqch;
          this.searchData.zjhm = this.$route.query.zjhm ? this.$route.query.zjhm : this.grInfo.zjhm;
        } else {
          this.searchData.grqch = this.grInfo.dwinfo.dwqch;
          this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
        }
        if(this.issxd){

        }
        console.log('初始化...')
        this.pageData.currPageNo = 1;
        this.listData = [];
        this.headerFn();
        if (this.versionType.indexOf('重庆') >= 0) {
          this.isLoad = false;
          await this.$loading.hide();
        } else {
          await this.getListDataFn(true);
        }
      }
    },
    //inputDataPopFn
    async inputDataPopFn(callback) {
      if (this.versionType.indexOf('延安') != -1 || this.versionType.indexOf('宝鸡') != -1|| this.versionType.indexOf('盐城') != -1) {
        if (this.searchData.xzqhdm) {
          if (callback) { callback() }
        } else {
          await this.$loading.hide();
          this.$inputDialog([{ text: '区划', value: 'xzqhdm', type: 'select', items: this.xzqhdmArr, itemText: 'dickey', itemValue: 'dicvalue' }], async res => {
            this.searchData.xzqhdm = res.xzqhdm;
            await this.$loading.show();
            if (callback) { callback() }
          }, async colse => {
            await this.$bit.router.back();
          })
        }
      } else {
        if (callback) { callback() }
      }
    },
    //初始化header
    headerFn() {
      this.selected = [];
      this.headers = [
        { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
        { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
        { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
        { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
        { text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
        { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
        { text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', value: 'btns' }
      ];
    },
    //查询数据
    searchClick(string) {
      this.searchData.djywzmzshm = string
      this.searchFn()
    },
    //获取数据
    async getListDataFn(btnFn) {
      console.log(1, this.searchData)
      console.log(2, this.pageData)
      let payLoad = { ...this.searchData, ...this.pageData, dqdwlb: this.grInfo.dqdwlb }
      if (this.$route.query.isSuxiaodeng) {
        payLoad.isSuxiaodeng = this.$route.query.isSuxiaodeng
        if (this.$route.query.isdfq) {
          payLoad.qxmc = '大丰区'
          payLoad.xzqhdm = '320904'
        } else {
          payLoad.qxmc = '盐城市'
        }
      }

      await this.$http.post('/myhouse/business/house/list', payLoad, { bitload: false }).then(async res => {
        this.listData = res.filter(val => { val.uuid = this.$bit.uuid(); return val });
        this.listLoad = false;
        if (btnFn) {
          this.btnTypeFn();
        } else {
          this.isLoad = false;
          await this.$loading.hide();
        }
      })

    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      await this.$loading.show()
      this.pageData.currPageNo = 1;
      await this.getListDataFn()
    },
    //住宅+车位是否抵押
    sfcjdyywFn(sfcj, item) {
      item.sfcjdyyw = sfcj;
      return sfcj;
    },
    //连云港  在线匹配
    gozxppFn(item) {
      if (this.versionType.indexOf('连云港') != -1) {
        window.bitPlugins.bitWebView(`http://www.lygsbdcdjzx.com/lygbdc/index.html`);
      }
    },
    //按钮判断
    btnTypeFn() {
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let cxczrefheight = (this.$refs.cxczref && this.$refs.cxczref.offsetHeight) ? this.$refs.cxczref.offsetHeight : 0;
        let tipDivHeight = (this.$refs.tipDiv && this.$refs.tipDiv.offsetHeight) ? this.$refs.tipDiv.offsetHeight : 0;
        let btnHeight = (this.$refs.btn && this.$refs.btn.$el.offsetHeight) ? this.$refs.btn.$el.offsetHeight : 0;
        let searchDivHeight = (this.$refs.searchDiv && this.$refs.searchDiv.offsetHeight) ? this.$refs.searchDiv.offsetHeight : 0;
        let selectDivHeight = (this.$refs.selectDiv && this.$refs.selectDiv.offsetHeight) ? this.$refs.selectDiv.offsetHeight : 0;
        console.log(tipDivHeight, searchDivHeight, selectDivHeight, btnHeight);
        this.$refs.resultDiv.style.height = `calc(100% - ${cxczrefheight + btnHeight + tipDivHeight + searchDivHeight + selectDivHeight + 12}px)`;
      }, 0)
      this.$loading.hide();
    },
    //查看房屋
    housesDetail(item) {
      if (this.$route.query.isSuxiaodeng) {
        let text = JSON.stringify(item)
        sessionStorage.setItem('houseInfoSu', text)
        let postData = JSON.parse(sessionStorage.getItem('houseInfoSu'))
        postData.czlx = 'ck'
        postData.ywxh = '15991'
		postData.xzqhdm = this.searchData.xzqhdm=='市本级'?'320900':this.searchData.xzqhdm
        if (this.$route.query.isSuxiaodeng) {
          if (this.$route.query.isdfq) {
            postData.cxqx = '大丰区'
          } else {
            postData.cxqx = '市本级'
          }
        }
		if(this.searchData.xzqhdm==320904){
			postData.cxqx = '大丰区'
		}
        //增加新接口后台生成pdf调用电子签章
        this.getBdcdjzl(postData);
        //this.$router.push({path:'/user/housedetailesu',query:{item:item}})
      } else {
        this.$router.push({ path: "/housesDetail", query: { item: item } });
      }

    },
    getBdcdjzl(listData) {
      this.$http.post('/export/getBdcdjzlCxPdf', {
        houseInfo: listData,
        grqch: this.grInfo.grqch,
        zjhm: this.grInfo.zjhm
      }).then(res => {
        console.log("上传pdf接口", res);
        this.$loading.hide()
        this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/file/downloadpdf?id=${res.wjxh}`) })
      })
    },
    //登记查询
    gohouse(item) {
      let text = JSON.stringify(item)
      sessionStorage.setItem('houseInfoSu', text)
      this.$router.push({ path: '/user/housedetailesu', query: { item: item } })
    }

  }
};
</script>

<style lang="scss" scoped>
.page-list {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.tip-div {
  padding: 0 16px;
  text-align: center;
  line-height: 20px;
  span {
    display: block;
  }
}
.cxcz {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}
.result-div {
  width: 100%;
  overflow: hidden;
  overflow-y: scroll;
}
.create-btn-div {
  position: fixed;
  right: 60px;
  bottom: 100px;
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
.select-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 16px;
}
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
