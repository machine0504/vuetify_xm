<template>
  <div class="page-list px-4 py-3" v-if="!isLoad">
    <!-- 铜陵进度条 -->
    <div  ref="steper"  v-if="versionType.indexOf('铜陵')>=0&&(ywdy.hddy.sjywmc == '存量房转移（买卖）'||ywdy.hddy.sjywmc == '存量房抵押'||ywdy.hddy.sjywmc == '存量房最高额抵押'||ywdy.hddy.sjywmc == '存量房抵押变更')" class='steper'>
      <bitstepper :ywdy="ywdy" :stepperIndex="0" :ywxlxh="ywxlxh"></bitstepper>
    </div>
    <!-- 提示信息 -->
    <template>
      <div class="tip-div" ref="tipDiv">
        <template v-if="isMiddleman">
          <span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
          <span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
        </template>
      </div>
    </template>
    <!-- 查询 -->
    <template>
     
      <div class="search-div" ref="searchDiv">
        <div class="r" v-if="this.ywdy.hddy.sjywmc.indexOf('存量房主更名')!=-1">
          <bit-input class="search-input" required v-desensitize="{ type: 'name', value: searchData.grqch }" auto-grow label="原全称" placeholder="原全称"></bit-input>
          <bit-input class="search-input" required v-desensitize="{ type: 'idCard', value: searchData.zjhm }" auto-grow label="原证件号码" placeholder="原姓名"></bit-input>
          <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="不动产单元号"></bit-input>
          <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
            <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
        </div>
        <div class="r" v-if="this.ywdy.hddy.sjywmc.indexOf('存量房房源核验')!=-1">
          <bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入全称"></bit-input>
          <bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
          <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
          <bit-input class="search-input" v-if="versionType.indexOf('铜陵')>=0&&this.ywdy.hddy.sjywmc == '存量房抵押注销'" required v-model="searchData.dyzmh" auto-grow label="抵押证明号" placeholder="请输入抵押证明号"></bit-input>
          <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
            <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
        </div>
        <!-- 2022-3-16 存量房买卖合同注销时不显示筛选 -->
        <div class="r" v-if="versionType.indexOf('重庆')!=-1&&this.ywdy.hddy.llywmc.indexOf('注销')<0">
          <bit-input class="search-input" required v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="所有权证号"></bit-input>
          <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
            <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
        </div>
        <div class="r" v-if="(grInfo.dqdwlb.indexOf('开发企业')!=-1||grInfo.dqdwlb.indexOf('有房单位')!=-1)&&ywxh&&ywxh=='16141'&&this.ywdy.hddy.llywmc.indexOf('注销')<0">
          <bit-input class="search-input" required v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
          <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
          <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
            <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
        </div>
        <div class="r" v-if="(grInfo.dqdwlb.indexOf('开发企业')!=-1)&&ywxh&&ywxh=='16071'">
          <bit-input class="search-input" v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
          <bit-input class="search-input" v-model="searchData.bdcqzh" auto-grow label="不动产权证号" placeholder="请输入不动产权证号"></bit-input>
          <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
            <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
        </div>
        <div class="r" v-if="ywdy.hddy.llywmc!='存量房国有建设用地使用权及房屋所有权注销登记'&&versionType.indexOf('重庆')<0&&this.ywdy.hddy.llywmc.indexOf('注销')>=0">
          <bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入全称"></bit-input>
          <bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
          <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
          <bit-input class="search-input" v-if="versionType.indexOf('铜陵')>=0&&this.ywdy.hddy.sjywmc == '存量房抵押注销'" required v-model="searchData.dyzmh" auto-grow label="抵押证明号" placeholder="请输入抵押证明号"></bit-input>
          <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
            <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
        </div>
				<template v-if="ywxlxh&&(ywxlxh=='17819'||ywxlxh=='18283'||ywxlxh=='18200')">
					<div class="r" >
						<template v-if="versionType.indexOf('邢台')!=-1">
							<bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入全称"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
						</template>
						<template v-else>
							<bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入全称"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
						</template>
					</div>
					<div class="r" >
						<template v-if="versionType.indexOf('邢台')!=-1">
							<bit-input class="search-input" required v-model="searchData.pjsbh" auto-grow label="判决书编号" placeholder="请输入判决书编号"></bit-input>
							<bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="不动产证书号" placeholder="请输入不动产证书号"></bit-input>
						</template>
						<template v-else>
							<bit-input class="search-input"  v-model="searchData.pjsbh" auto-grow label="判决书编号" placeholder="请输入判决书编号"></bit-input>
						</template>
					  <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
					    <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
					    搜索
					  </v-btn>
					</div>
				</template> 
        <template v-if="ywxlxh&&(ywxlxh=='92276')">
          <div class="r" >
							<bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="义务人名称" placeholder="请输入全称"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
					</div>
          <div class="r" >
            <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
					  <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
					    <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
					    搜索
					  </v-btn>
					</div>
        </template>
        <template v-if="ywxh=='92370'">
          <div class="r" >
							<bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="姓名" placeholder="请输入全称"></bit-input>
							<bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
					</div>
          <div class="r" >
            <bit-input class="search-input" required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
					  <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
					    <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
					    搜索
					  </v-btn>
					</div>
        </template>
      </div>
    </template>
    <!-- 多选 -->
    <template>
      <div ref="selectDiv" class="select-div">
        <v-switch v-if="!isMiddleman&&versionType.indexOf('盐城')!=-1&&ywdy.hddy.llywmc.indexOf('存量房')==-1" :disabled="listData.length<2" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)" @change="headerFn"></v-switch>
        <v-switch v-if="multipleModel&&!isMiddleman&&ywdy.hddy.llywmc.indexOf('存量房')!=-1" :disabled="listData.length<2" class="bit-list-switch" v-model="showSelect" label="多选模式" @change="headerFn"></v-switch>
      </div>
    </template>
    <!-- 查询结果 -->
    <template>
      <div ref="resultRef" class="result-div mt-1 mt-md-4 mt-lg-6">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" item-key="uuid" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort :show-select="showSelect" :single-select="false" v-model="selected" v-tablePullLoading:[listLoad]="pullLoadingFn">
          <template v-slot:header.data-table-select></template>
          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)" data-cy="apply_clf">
                申请
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn class="ml-1 l0" color="primary" v-if="versionType.indexOf('连云港')!=-1 && (!item.hdjdydm || item.hdjdydm.length != 28)" @click="gozxppFn(item)">
                在线匹配
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
          </template>
          <!-- 权利人列 -->
          <template v-slot:item.grqch="{ item }">
						<span v-desensitize="{ type: 'name', value: item.grqch }"></span>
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
            <bit-empty tip=""></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip=""></bit-empty>
          </template>
        </v-data-table>
      </div>
    </template>
    <!-- 申请按钮 -->
    <div class="create-btn-div" v-if="showSelect&&!isMiddleman"><span class="create-btn" title="申请" @click.prevent="goApplyFn1(null)">申请1</span></div>
    <!-- 按钮 -->
    <btn v-if="isMiddleman" ref="btn" :btnType="btnType"></btn>
  </div>
</template>

<script>
import btn from '@/components/modules/btn';
import bitstepper from '@/components/stepper/bitstepper';
import { nameExit } from '@/pages/apply/name';
export default {
  name: 'list_clf',
  components: { btn,bitstepper },
  data() {
    return {
      nameExit,
      hasDy:false,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      isLoad: true,
      listLoad: true,
      resultRefH: 0,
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
      ywxh: '',
      ywxlxh: '',
      ywdy: {},
      searchData: {
        grqch: '',
        dqdwlb: '',
        zjhm: '',
        zl: '',
        hdjdydm:''
      },
      btnType: {},
      zjrData: {},
      isMiddleman: false,
      sjly: '',
      multipleModel: false,
    };
  },
  created() { },
  watch: {},
  async mounted() {
    this.searchData = this.$getSearch('list_clf')
    this.isLoad = true;
    let size = Math.ceil(window.innerHeight / 50) + 2;
    console.log('pagesize', size)
    this.pageData.pageSize = size > 5 ? size : 5;
    if (this.$route.query) {
      if (this.$route.query.sjly) {
        this.sjly = this.$route.query.sjly;
      }
      if (this.$route.query.type == 'middleman') {
        this.isMiddleman = true;
        this.showSelect = true;
      }
      
    }
    console.log(this.isMiddleman)
    //行政区划
    if (this.versionType.indexOf('延安') != -1) {
      this.xzqhdmArr = this.$bit.returnQXArrFn('610600');
    }
    if (this.versionType.indexOf('宝鸡') != -1) {
      this.xzqhdmArr = this.$bit.returnQXArrFn('610300');
    }
    await this.init();
  },
  async beforeRouteEnter(to, from, next) {
    next();
  },
  methods: {
    //上拉加载
    async pullLoadingFn() {
      if (this.listLoad == false) {
        await this.$loading.show();
        this.pageData.currPageNo++;
        this.listLoad = true;
        //2022-3-16 存量房合同买卖注销
        if (this.ywdy.hddy.sjywmc == '存量房买卖合同注销') {
          await this.$http.post('/query/deregister/contract', { ...this.searchData, ywxh: this.ywxh, houseType: '存量房', ...this.pageData, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }, { bitload: false }).then(async res => {
            this.listData = [...this.listData, ...res.data.filter(val => { val.uuid = this.$bit.uuid(); return val })];
            await this.$loading.hide();
            this.listLoad = false;
          })
        }
        await this.$http.post('/v2/business/bdc/house/list', { ...this.searchData, ywxh: this.ywxh, houseType: '存量房', ...this.pageData, ...{grxh:this.grInfo.grxh, dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }, { bitload: false }).then(async res => {
          this.listData = [...this.listData, ...res.filter(val => { val.uuid = this.$bit.uuid(); return val })];
          await this.$loading.hide();
          this.listLoad = false;
        })
      }
    },
    //初始化
    async init() {
      if (this.$route.query.ywxh) {
        await this.$loading.show();
        this.ywxh = this.$route.query.ywxh;
        if (this.$route.query.ywxlxh) {
          this.ywxlxh = this.$route.query.ywxlxh;
        }
        console.log('初始化...')
        this.pageData.currPageNo = 1;
        this.listData = [];
        await this.getYwdyFn(async () => {
          if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
            //2022-3-16 存量房合同买卖注销,在原有业务判断中添加
            if (this.ywdy.hddy.sjywmc == '存量房买卖合同注销') {
              this.searchData.userName = this.grInfo.grqch;
              this.searchData.id = this.grInfo.zjhm;
            } else if (this.ywdy.hddy.hdczqllb == '抵押权') {
              this.searchData.grqch = '';
              this.searchData.zjhm = '';
              this.searchData.dqdwlb = '';
            } else {
              if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
                this.searchData.grqch = this.grInfo.grqch;
                this.searchData.zjhm = this.grInfo.zjhm;
                this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
              } else if (this.grInfo.dwinfo.dwlb.indexOf('开发企业') != -1||this.grInfo.dwinfo.dwlb.indexOf('有房单位') != -1) {
                this.searchData.grqch = this.grInfo.dwinfo.dwqch;
                this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
                this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
              }
            }
          } else {
            //存量房 已登发起
            //20220517 判决将登发起 
            //查询条件为原权利人之一姓名+证件号码+坐落（判断三个信息均与系统完全匹配）、判决书编号（目前只要求不为空，后期有共享接口再进行信息核验）
            if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
              if (this.ywxlxh && (this.ywxlxh === '17819' || this.ywxlxh === '18283'||this.ywxlxh=='18200'||this.ywxlxh=='92276')) {
                this.searchData.grqch = '';
                this.searchData.zjhm = '';
                this.searchData.dqdwlb = '';
              } else {
                this.searchData.grqch = this.grInfo.grqch;
                this.searchData.zjhm = this.grInfo.zjhm;
                this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
              }

            } else {
              this.searchData.grqch = this.grInfo.dwinfo.dwqch;
              this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
              this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
            }
          }
          this.headerFn();
          await this.getZJRDataFn(async () => {
            if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
              //2022-3-16 存量房合同买卖注销,在原有业务判断中添加
              if (this.ywdy.hddy.sjywmc == '存量房买卖合同注销') {
                this.getListDataFn1()
              }
              if (this.ywdy.hddy.hdczqllb == '抵押权') {
                this.btnTypeFn();
              }
              if(this.ywdy.hddy.sjywmc == '存量房国有建设用地使用权及房屋所有权注销登记'){
                this.searchFn()
                this.btnTypeFn();
              }
              // 房屋租赁备案注销：需要加载列表并展示中介授权按钮，避免一直加载不结束
              if (this.ywdy.hddy.sjywmc.indexOf('房屋租赁备案注销') != -1) {
                await this.getListDataFn(true);
              }
            } else {
              //2022-3-17 重庆以人查房不能直接查需要先输入不动产单元号   
              if (this.versionType.indexOf('重庆') < 0) {
                if (this.ywxlxh && (this.ywxlxh === '17819' || this.ywxlxh === '18283'||this.ywxlxh=='18200'||this.ywxlxh=='92276')||this.ywxh=='92370') {
                  this.listLoad = false;
                  this.btnTypeFn();
                } else {
                  if(this.versionType.indexOf('北海')!=-1&&(this.grInfo.dqdwlb.indexOf('开发企业')!=-1||this.grInfo.dqdwlb.indexOf('有房单位')!=-1)){
                    if(this.ywxh&&this.ywxh=='16141'){
                      this.listLoad = false;
                      this.btnTypeFn();
                    }
                  }else{
                    if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1 || this.grInfo.dwinfo.dwlb.indexOf('有房单位') != -1) {
                      if(this.ywdy.hddy.sjywmc.indexOf('存量房主更名')!=-1){
                        this.isLoad = false;
                        await this.$loading.hide();
                      }else{
                        await this.getListDataFn(true);
                      }
                    } else {
                      this.listLoad = false;
                      this.btnTypeFn();
                    }
                  }
                }

              } else {
                this.isLoad = false;
                await this.$loading.hide();
              }

            }
          })
        });
      } else {
        this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
        return false;
      }
    },
    //初始化header
    headerFn() {
      this.selected = [];
      //2022-3-16 存量房合同买卖注销表头
      if (this.ywdy.hddy.sjywmc == '存量房买卖合同注销') {
        this.headers = [
          { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', value: 'ywbh' },
          { text: '买方', align: 'center', sortable: false, class: 'bit-table-header', value: 'buyer' },
          { text: '卖方', align: 'center', sortable: false, class: 'bit-table-header', value: 'seller' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'location' },
          { text: '不动产单元号', align: 'center', sortable: false, class: 'bit-table-header', value: 'houseId' },
        ];
      } else if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
        this.headers = [
          { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
          { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
          { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
          { text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
          { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
          { text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
          { text: '是否抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcjdyyw' }
        ];
        if(this.versionType.indexOf('铜陵')>=0){
          this.headers.splice(5, 0, { text: '是否已居住', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfjz' })
        }
      } else {
        this.headers = [
          { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
          { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
          { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
          { text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
          { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
          { text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' }
        ];
        if(this.versionType.indexOf('铜陵')>=0){
          this.headers.splice(5, 0, { text: '是否已居住', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfjz' })
        }
      }
      console.log(8888, this.showSelect)
      if (!this.isMiddleman && !this.showSelect) {
        this.headers = [...this.headers, { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }];
      }
    },
    //根据ywxh获取业务定义
    async getYwdyFn(callback) {
      await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
        this.ywdy = res;
        if (this.ywxlxh) {
          this.ywdy.ywxl = this.ywdy.ywxl.filter(val => { return val.ywdyxh == this.ywxlxh });
        }
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        if (this.$bitconfig.showCLFMULTIPLE() && this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
          this.multipleModel = true;
        }
        if (callback) {
          callback();
        }
      });
    },
    //获取数据
    async getListDataFn(btnFn) {
      await this.inputDataPopFn(async inputRes => {
        let url;
        if (this.ywdy.hddy.hdczqllb == '抵押权' && this.ywdy.hddy.llywmc.indexOf('注销') != -1) {
          url = '/zxyw/business/dyzx/list';
        } else {
          url = '/v2/business/bdc/house/list';
        }
        await this.$http.post(url, { ...this.searchData, ywxh: this.ywxh=='83210'? '15991':this.ywxh, houseType: '存量房', ...this.pageData, ...{ grxh:this.grInfo.grxh,dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc=='补证换证|收款|登记新建'? '存量房转移：网签资管备案|收款|登记新建':this.ywdy.hddy.llywmc } }, { bitload: false }).then(async res => {
          try {
            this.listData = res.filter(val => { val.uuid = this.$bit.uuid(); return val });
          } catch (error) {
            this.listDat = []
          }
         
          this.listLoad = false;
          if (res.length == 0) {
            this.$confirm('未查询到不动产信息,无法申请此业务!', [{
              text: '知道了',
            }])
          }
          if (btnFn) {
            this.btnTypeFn();
          } else {
            this.isLoad = false;
            await this.$loading.hide();
          }
        })
      })
    },
    //2022-3-16 获取存量房合同注销数据
    async getListDataFn1(btnFn) {
      let url;
      url = '/query/deregister/contract';
      await this.$http.post(url, { ...this.searchData, ywxh: this.ywxh, houseType: '存量房', ...this.pageData, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }, { bitload: false }).then(async res => {
        this.listData = res.data.filter(val => { val.uuid = this.$bit.uuid(); return val });
        this.listLoad = false;
        if (res.data.length == 0) {
          this.$confirm('未查询到不动产信息,无法申请此业务!', [{
            text: '知道了',
          }])
        }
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
      if (this.ywxlxh && (this.ywxlxh === '17819' || this.ywxlxh === '18283'||this.ywxlxh=='18200')) {
        if (!this.searchData.grqch) {
          await this.$message.warning('请输入全称');
          return false;
        }
        if (!this.searchData.zjhm) {
          await this.$message.warning('请输入证件号码');
          return false;
        }
				if(this.versionType.indexOf('邢台')!=-1){
					if (!this.searchData.hdjdydm) {
					  await this.$message.warning('请输入28位不动产单元号');
					  return false;
					}
				}else{
					if (!this.searchData.zl) {
					  await this.$message.warning('请输入坐落');
					  return false;
					}
				}
        
        // if (!this.searchData.pjsbh) {
        //   await this.$message.warning('请输入判决书编号');
        //   return false;
        // }
      }
      if (this.ywxlxh === '92276'){
        this.searchData.ywxlxh='92276'
        if (!this.searchData.grqch) {
          await this.$message.warning('请输入义务人名称');
          return false;
        }
        if (!this.searchData.zjhm) {
          await this.$message.warning('请输入证件号码');
          return false;
        }
        if (!this.searchData.zl) {
          await this.$message.warning('请输入坐落');
          return false;
        }
        if (!this.searchData.hdjdydm) {
          await this.$message.warning('不动产单元号');
          return false;
        }

      }
      if (this.ywxh === '92370'){
        if (!this.searchData.grqch) {
          await this.$message.warning('请输入姓名');
          return false;
        }
        if (!this.searchData.zjhm) {
          await this.$message.warning('请输入证件号码');
          return false;
        }
        if (!this.searchData.hdjdydm) {
          await this.$message.warning('不动产单元号');
          return false;
        }

      }
      if(this.ywdy.hddy.sjywmc.indexOf('存量房主更名')!=-1){
          if(!this.searchData.hdjdydm){
            await this.$message.warning('请输入不动产单元号');
            return false;
          }
        if (!this.searchData.grqch) {
          await this.$message.warning('请输入全称');
          return false;
        }
        if (!this.searchData.zjhm) {
          await this.$message.warning('请输入证件号码');
          return false;
        }
        }
      if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        if (!this.searchData.grqch) {
          await this.$message.warning('请输入全称');
          return false;
        }
        if (!this.searchData.zjhm) {
          await this.$message.warning('请输入证件号码');
          return false;
        }
        if(this.versionType.indexOf('铜陵')>=0&&this.ywdy.hddy.sjywmc == '存量房抵押注销'&&!this.searchData.dyzmh){
          await this.$message.warning('请输入抵押证明号');
          return false;
        }

      }
      if (this.versionType.indexOf('重庆') != -1) {
        if (this.searchData.djywzmzshm == '' || this.searchData.djywzmzshm == undefined || this.searchData.djywzmzshm == null) {
          await this.$message.warning('请输入不动产所有权证号');
          return false;
        }
      }
      if(this.versionType.indexOf('北海') != -1&&this.ywdy.hddy.sjywmc!='存量房房源核验'){
       
        if(!this.searchData.fwzl){
          await this.$message.warning('请输入坐落');
          return false;
        }
       
        
        
      }
      if(this.ywdy.hddy.sjywmc=='存量房房源核验'){
        if(!this.searchData.hdjdydm){
          await this.$message.warning('不动产单元号');
          return false;
        }
         if (!this.searchData.zjhm) {
          await this.$message.warning('请输入证件号码');
          return false;
        }
        if (!this.searchData.grqch) {
          await this.$message.warning('请输入姓名');
          return false;
        }
      }
      await this.$loading.show()
      this.pageData.currPageNo = 1;
      this.$setSearch('list_clf', this.searchData)
      if (this.versionType.indexOf('重庆') != -1||this.versionType.indexOf('北海') != -1) {
        await this.getListDataFn(true)
      } else {
        await this.getListDataFn()
      }

    },
    //申请业务
    async goApplyFn(item, callback) {
      console.log(item)
      if (callback == void 0) {
        callback = false;
      }
      
      // if (this.ywdy.hddy.sjywmc != '补证换证') {
      //   this.$loading.show()
      //   let obj = item
      //   this.bzhz(obj)
      //   return false
      // }
      //2022-3-16 存量房买卖合同注销申请
      if (this.ywdy.hddy.sjywmc == '存量房买卖合同注销') {
        if (item.ywbh) {
          this.$loading.show()
          //判断能否注销
          //判断北海是否过户
          if (this.versionType.indexOf('北海') >= 0) {
            let dengbu = await this.$http.get(`/validate/validate/is/complete?ywbh=${item.ywbh}`)
            if (dengbu && !dengbu.isPass) {
              this.$message.error(dengbu.mesg)
              return false
            }
          }

          //获取详情
          await this.$api.queryDetailData({ ywbh: item.ywbh }).then(async res => {
            //组装数据生成新业务
            if (res.zjr.length > 0) {
              this.$message.error('该业务只能由中介发起!')
              return
            } else {
              res.zjr = null
            }
            res.hd = {}
            res.businessinfo.ssqdfwfs = null
            res.businessinfo.ssywbh = item.ywbh
            res.ssywbh = item.ywbh
            res.ywbh = null
            res.ywxh = this.ywxh
            res.hd.ywxlxh = 16311
            res.xgr = null

            console.log(res)
            this.$loading.show()
            await this.$api.saveData(res).then(async res1 => {
              console.log(res1)
              if (res1) {
                this.$bit.router.push(`detail_clf?ywbh=${res1}&ywxh=${this.ywxh}`);
              }
            })
          })


        }
        return
      }
      let yzData = {};
      yzData.ywxh = this.ywxh;
      yzData.fwxx = [
        {
          ...item
        }
      ];
      if (this.versionType.indexOf('连云港') != -1) {
        if (!item.hdjdydm || item.hdjdydm.length != 28) {
          await this.$confirm(`该房产尚未落宗,请先点击在线匹配前去落宗!`, [{ text: '知道了' }]);
          return false;
        }
      }
      //判断能否做业务
      if (item.infoComplete && item.infoComplete == true) {
        if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
          item.sfcjdyyw = '是';
        }
        this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
          if (this.ywxlxh && (this.ywxlxh === '17819' || this.ywxlxh === '18283'||this.ywxlxh=='18200'||this.ywxlxh=='92276')) {
            //判决
            await this.createPJYWFn(item)
            //邢台20251207要求能够多次抵押
          } else if(this.ywdy.hddy.sjywmc == "存量房抵押"&&this.versionType.indexOf('邢台') != -1){
            await this.createDYZXYWFn(item)
          } else if(this.ywdy.hddy.sjywmc == "存量房抵押更正"){
            await this.createDYZXYWFn(item)
          } else if(this.ywdy.hddy.sjywmc.indexOf( "产权更正登记")!=-1){
            await this.createDYZXYWFn(item)
          } else if(this.ywdy.hddy.sjywmc == "存量房房源核验"){
            this.createXw(item)
          }else if(this.ywdy.hddy.sjywmc == "存量房国有建设用地使用权及房屋所有权注销登记"){
            await this.createDYZXYWFn(item)
          } else if (this.ywdy.hddy.llywmc.indexOf('注销') != -1 && this.ywdy.hddy.hdczqllb == '抵押权') {
            //抵押注销
            await this.createDYZXYWFn(item)
          } else if (callback) {
            console.log(callback)
            callback();
          } else {
            if (this.$route.query.ywxlxh) {
              this.$bit.router.push(`/applyzy_clf?ywxlxh=${this.$route.query.ywxlxh}` + (this.sjly ? ('&sjly=' + this.sjly) : ''), { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
            } else {
              if ((this.ywxh == '15991' || this.ywxh == '17869') && (this.versionType.indexOf('体验区') != -1 || window.baseConfig.versionType.indexOf('重庆') >= 0 || window.baseConfig.versionType.indexOf('连云港') >= 0 || window.baseConfig.versionType.indexOf('延安') >= 0)) {
                this.createGRMM(item)
                return false
              }
              this.$bit.router.push('/applyzy_clf' + (this.sjly ? ('?sjly=' + this.sjly) : ''), { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
            }
          }
        })
      } else {
        await this.$confirm(`${item.infoCompleteTips}`, [{ text: '知道了' }]);
      }
    },
    //申请多套
    async goApplyFn1(callback) {
      if (callback == void 0) {
        callback = false;
      }
      //20220817 多套房屋 不区分规划用途
      if (this.multipleModel) {
        console.log(this.selected);
        if (this.selected.length > 0) {
          await this.$loading.show();
          let yzData = {};
          yzData.ywxh = this.ywxh;
          yzData.fwxx = [...this.selected];
          await this.$http.post('/v2/business/validateCanDone', yzData, { bitload: false }).then(async response => {
            let indexModulesData = {};
            //获取每个房子的七大段 应校验权利人是否一致~
            await this.$http.all(this.postArrFn(this.selected)).then(async res => {
              indexModulesData = await this.$bit.mergeModulesDataFn(res);
              if (this.$route.query.ywxlxh) {
                indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
                indexModulesData.hd.ywxlxhAbled = false;
              } else {
                indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
              }
              if (this.sjly) {
                indexModulesData.hd.sjly = this.$route.query.sjly;
              }
              if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
                indexModulesData.sfcjdyyw = '是';
              }
              //获取联系信息
              await this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
                indexModulesData = resModulesData;
                //添加代理人……
                //初始化快递信息
                indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                //获取房屋信息之后先保存一次,即先生成业务编号
                //await this.$loading.hide();
                if(this.ywdy.hddy.sjywmc == "存量房抵押"&&this.versionType.indexOf('邢台')!=-1){
                  //邢台抵押业务 允许多次抵押
                  let syq = {}
                  indexModulesData.yd_gr.forEach(item=>{
                    if(item.qllb=='所有权'){
                      syq = item
                    }
                  })
                  indexModulesData.yd_ql.dyq.forEach(item=>{
                    item.zjhm = syq.zjhm
                    item.grqch = syq.grqch
                    item.djywzmzsh = ''
                    item.djywzmzshm = ''
                  })
                  indexModulesData.yd_gr.forEach(item=>{
                    if(item.qllb=='抵押权'){
                      item.zjhm = syq.zjhm
                      item.grqch = syq.grqch
                      item.djywzmzsh = ''
                    }
                  })
                }
                console.log('初次保存的数据:', indexModulesData)
                await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                  await this.$loading.hide();
                  await this.$message.success('业务生成成功!');
                  await this.$bit.router.push('/detail_clf', { ywbh: res1, ywxh: this.ywxh });
                })
              });
            })
          })
        } else {
          await this.$message.warning(`请选择不动产!`);
        }
      } else {
        //判断：（选择长度大于1时）
        //1. 有且只有一个是住宅 其他的为车库或则车位
        //2.排序，将住宅放在第一个 以确保申请时，生成的业务编号第一个是住宅的，后续车库/车位的关联业务编号是住宅的，
        //即车库挂在住宅上
        if (this.selected.length > 1) {
          let iszz = false;
          let zzNo = 0;
          let hasQT = false;
          this.selected.forEach(val => {
            if (val.ghyt && val.ghyt.indexOf('住宅') != -1) {
              iszz = true;
              zzNo++;
            } else if ((val.ghyt && val.ghyt.indexOf('车库') == -1 && val.ghyt.indexOf('车位') == -1) || !val.ghyt) {
              hasQT = true;
            }
          });

          if (!iszz) {
            await this.$confirm(`请选择一套住宅!`, [{ text: '知道了' }]);
            return false;
          }
          if (zzNo != 1) {
            await this.$confirm(`只能有一套住宅!`, [{ text: '知道了' }]);
            return false;
          }
          if (hasQT) {
            await this.$confirm(`只能选择住宅和车库(或车位)!`, [{ text: '知道了' }]);
            return false;
          }
          this.selected.sort(a => {
            if (a.ghyt.indexOf('住宅') != -1) {
              return -1;
            } else {
              return 1;
            }
          });
        }
        //判断能否出售
        if (this.selected.length > 0) {
          let canNext = true;
          let tipTxt = '';
          this.selected.forEach((val, index) => {
            if (!val.infoComplete || val.infoComplete != true) {
              canNext = false;
              tipTxt = val.infoCompleteTips;
            }
            if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
              if (!val.sfcjdyyw || (val.sfcjdyyw != '是' && val.sfcjdyyw != '否')) {
                canNext = false;
                tipTxt = '请勾选车位是否抵押!';
              }
            }
            //多套时,权利人必须一致
            if (index > 0) {
              if (this.$bit.isGRFn(val)) {
                if (!(this.$bit.isAequalB(val.grqch, this.selected[0].grqch) && this.$bit.isAequalB(val.zjlb, this.selected[0].zjlb) && this.$bit.isAequalB(val.zjhm, this.selected[0].zjhm))) {
                  canNext = false;
                  tipTxt = '多套不动产的权利人应一致!';
                }
              } else {
                if (!this.$bit.isAequalB(val.grqch, this.selected[0].grqch)) {
                  canNext = false;
                  tipTxt = '多套不动产的权利人应一致!';
                }
              }
            }

          });
          if (canNext) {
            let yzData = {};
            yzData.ywxh = this.ywxh;
            yzData.fwxx = [...this.selected];
            await this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
              console.log(callback)
              if (callback) {
                callback();
              } else {
                this.$bit.router.push('/applyzy_clf' + (this.sjly ? ('&sjly=' + this.sjly) : ''), { ywxh: this.ywxh, ...this.searchData, ...this.selected[0], houseArr: this.selected }, true);
              }
            });
          } else {
            await this.$confirm(`${tipTxt}`, [{ text: '知道了' }]);
          }
        } else {
          await this.$confirm(`请选择不动产!`, [{ text: '知道了' }]);
        }
      }

    },
    //生成请求
    postArrFn(validateArr) {
      let postArr = [];
      validateArr.forEach(h => {
        let url;
        if (this.ywdy.hddy.llywmc.indexOf('注销') != -1) {
          if (this.ywdy.hddy.hdczqllb == '抵押权') {
            url = '/zxyw/business/dyzx/info';
          } else {
            url = '/zxyw/business/house/info';
          }
        } else {
          url = '/businesslpb/getHouseDetail';
        }
        let data = { ...this.paramData, ywxh: this.ywxh, ...h, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc, sjywmc: this.ywdy.hddy.sjywmc } };
        postArr.push(this.$http.post(url, data, { bitload: false }));
      })
      return postArr;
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
    //inputDataPopFn
    async inputDataPopFn(callback) {
      if (this.versionType.indexOf('延安') != -1 || this.versionType.indexOf('宝鸡') != -1) {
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
    //按钮判断
    btnTypeFn() {
      if (this.isMiddleman) {
        this.btnType = {
          backFn: '否',
          tip: '请先选择要授权的房屋,再授权',
          btns: [
            {
              str: '不同意',
              color: 'error',
              fn: async () => {
                await this.$bit.router.back();
              }
            },
            {
              str: `授权`,
              color: 'primary',
              fn: async () => {
                console.log(this.selected);
                if (this.versionType.indexOf('连云港') != -1) {
                  await this.$loading.show();
                  await this.middlemanCreateYWBBHFn();
                } else {
                  if (this.selected.length == 1) {
                    await this.goApplyFn(this.selected[0], async () => {
                      await this.$loading.show();
                      await this.middlemanCreateYWBBHFn();
                    });
                  } else if (this.selected.length > 1) {
                    await this.goApplyFn1(async () => {
                      await this.$loading.show();
                      await this.middlemanCreateYWBBHFn();
                    });
                  }
                }
              }
            }
          ]
        }
      }

      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let steperheight = (this.$refs.steper && this.$refs.steper.offsetHeight) ? this.$refs.steper.offsetHeight : 0;
        let tipDivHeight = (this.$refs.tipDiv && this.$refs.tipDiv.offsetHeight) ? this.$refs.tipDiv.offsetHeight : 0;
        let btnHeight = (this.$refs.btn && this.$refs.btn.$el.offsetHeight) ? this.$refs.btn.$el.offsetHeight : 0;
        let searchDivHeight = (this.$refs.searchDiv && this.$refs.searchDiv.offsetHeight) ? this.$refs.searchDiv.offsetHeight : 0;
        let selectDivHeight = (this.$refs.selectDiv && this.$refs.selectDiv.offsetHeight) ? this.$refs.selectDiv.offsetHeight : 0;
        console.log(tipDivHeight, searchDivHeight, selectDivHeight, btnHeight,steperheight);
        this.$refs.resultRef.style.height = `calc(100% - ${btnHeight + steperheight + tipDivHeight + searchDivHeight + selectDivHeight + 12}px)`;
        this.resultRefH = this.$refs.resultRef.offsetHeight;
      }, 0)
      this.$loading.hide();
    },
    //获取经纪人信息
    async getZJRDataFn(callback) {
      if (this.isMiddleman) {
        await this.$http.post('/v2/business/getInfoByToken', { tokenInfo: this.$route.query.tokenInfo }, { bitload: false }).then(async res => {
          this.zjrData = res;
          if (callback) {
            callback();
          }
        })
      } else {
        if (callback) {
          callback();
        }
      }
    },
    //中介生成业务
    async middlemanCreateYWBBHFn() {
      let zjrObj = {
        dwlb: this.zjrData.dwinfo.dwlb,
        dwqch: this.zjrData.dwinfo.dwqch,
        dwxh: this.zjrData.dwinfo.dwxh,
        grqch: this.zjrData.userinfo.grqch,
        grxh: this.zjrData.userinfo.grxh,
        zjhm: this.zjrData.userinfo.zjhm,
        zjlb: this.zjrData.userinfo.zjlb,
        zjrlb: '经纪企业'
      }
      for (var index = 0; index < this.selected.length; index++) {
        let val = this.selected[index];
        let data = { ywxh: this.ywxh, ...val, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } };
        await this.$http.post('/businesslpb/getHouseDetail', data, { bitload: false }).then(async res => {
          let indexModulesData = await this.$bit.modulesDataFn(res);
          indexModulesData.ywxh = this.ywxh;
          if (this.sjly) {
            indexModulesData.hd.sjly = this.sjly;
          }
          if (this.$route.query.ywxlxh) {
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            indexModulesData.hd.ywxlxhAbled = false;
          } else {
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          }
          indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          indexModulesData.sfcjdyyw = val.sfcjdyyw;
          
          //获取联系信息
          console.log(111231323, indexModulesData)
          await this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
            console.log('3333')
            indexModulesData = resModulesData;
            //添加当前人为中间人...
            indexModulesData.zjr.push(zjrObj);
            //添加代理人
            if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
              indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
            }
            //初始化快递信息
            indexModulesData = this.$bit.initKDXXFn(indexModulesData);
            //获取房屋信息之后先保存一次,即先生成业务编号
            console.log('初次保存的数据:', indexModulesData)

            //北海/邢台-存量房买卖
            if(this.versionType.indexOf('北海')!=-1&&this.ywxh=='15991'){
              console.log(5566622,this.selected)
              await this.$http.post('/v2/business/validate/validateCheckFwDyzt',{
                fwxx:[{
                  fbm:val.fbm,
                  fh:val.fh,
                  zl:val.zl,
                  bdcdyh:val.bdcdyh,
                  grqch:val.grqch,
                  zjhm:val.zjhm,
                }],
                ywxh:this.ywxh
              },{ bitload: false }).then(async res=>{
                if(res.hasDy){
                  this.hasDy=res.hasDy
                  this.$confirm(`该不动产存在抵押!请知晓`,[{
                    text:'知道了'
                  }])
                }else{
                  this.hasDy=false
                }
                //北海房屋有抵押 不传ywxlxh
                if(this.hasDy&&this.versionType.indexOf('北海')!=-1){
                  delete indexModulesData.hd.ywxlxh
                }
                if (index == 0) {
                  this.modulesData = indexModulesData;
                } else {
                  indexModulesData.glywbh = this.ywbh;
                }
                await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                  if (index == 0) { this.ywbh = res1; }
                  if (index == this.selected.length - 1) {
                    await this.$loading.hide();
                    await this.$confirm('授权成功', [{
                      text: '知道了', onPress: async () => {
                        await this.$bit.router.replace('/list_history');
                      }
                    }])
                  }
                })
              })
            }else {
              if (index == 0) {
                this.modulesData = indexModulesData;
              } else {
                indexModulesData.glywbh = this.ywbh;
              }
              await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                if (index == 0) { this.ywbh = res1; }
                if (index == this.selected.length - 1) {
                  await this.$loading.hide();
                  await this.$confirm('授权成功', [{
                    text: '知道了', onPress: async () => {
                      await this.$bit.router.replace('/list_history');
                    }
                  }])
                }
              })
            }
          });
        })
          .catch(async err => {
            await this.$loading.hide();
          });
      }
    },
    //抵押注销生成业务
    async createDYZXYWFn(item) {
      await this.$loading.show();
      let houseArr = [item];
      for (var index = 0; index < houseArr.length; index++) {
        let url;
        let val = houseArr[index];
        let data = { ...this.paramData, ywxh: this.ywxh, ...val, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } };
        if (this.ywdy.hddy.llywmc.indexOf('注销') != -1) {
          if (this.ywdy.hddy.hdczqllb == '抵押权') {
            url = '/zxyw/business/dyzx/info';
          } else {
            url = '/zxyw/business/house/info';
          }
        } else {
          url = '/businesslpb/getHouseDetail';
        }
        if(this.ywdy.hddy.sjywmc == "存量房抵押更正"){
          url = "/zxyw/business/dyzx/info";
        }
        if(this.ywdy.hddy.sjywmc == "存量房国有建设用地使用权及房屋所有权注销登记"){
          url = "/businesslpb/getHouseDetail";
        }
        if(this.ywdy.hddy.sjywmc.indexOf( "产权更正登记")!=-1){
          url = "/businesslpb/getHouseDetail";
        }
        await this.$http.post(url, data, { bitload: false }).then(async res => {
       
          let indexModulesData = await this.$bit.modulesDataFn(res);
          if(this.ywdy.hddy.sjywmc == "存量房抵押"&&this.versionType.indexOf('邢台')!=-1){
            //邢台抵押业务 允许多次抵押
            let syq = {}
            indexModulesData.yd_gr.forEach(item=>{
              if(item.qllb=='所有权'){
                syq = item
              }
            })
            indexModulesData.yd_ql.dyq.forEach(item=>{
              item.zjhm = syq.zjhm
              item.grqch = syq.grqch
              item.djywzmzsh = ''
              item.djywzmzshm = ''
            })
             indexModulesData.yd_gr.forEach(item=>{
              if(item.qllb=='抵押权'){
                item.zjhm = syq.zjhm
                item.grqch = syq.grqch
                item.djywzmzsh = ''
              }
            })
          }

          //注销
          if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1&&this.ywdy.hddy.sjywmc!='存量房国有建设用地使用权及房屋所有权注销登记') {
            if (this.$bit.isJDFn(indexModulesData, this.ywdy.hddy) == '是') {
              indexModulesData = await this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'jd');
            }
            if (this.$bit.isYDFn(indexModulesData, this.ywdy.hddy) == '是') {
              indexModulesData = await this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
            }
          } else {
            //添加代理人
            if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
              indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
            }
          }
          if(this.ywdy.hddy.sjywmc.indexOf('产权更正登记')!=-1){
            indexModulesData.jd_f = indexModulesData.yd_f
            indexModulesData.jd_gr = JSON.parse(JSON.stringify( indexModulesData.yd_gr))
            indexModulesData.jd_ql = JSON.parse(JSON.stringify( indexModulesData.yd_ql))
            indexModulesData.jd_gr.forEach(ITEM=>{
              if(item.qllb == '所有权'){
                item.grlb == '受让方'
                item.js = '受让方'
              }
              if(item.qllb == '抵押权'){
                item.grlb == '抵押权人'
                item.js = '受让方'
              }
              if(item.qllb == '限制权'){
                item.grlb == '限制方'
                item.js = '受让方'
              }
              if(item.qllb == '用益权'){
                item.grlb == '承租方'
                item.js = '受让方'
              }
            })
            indexModulesData.jd_ql.syq.forEach(item=>{
              item.js = '受让方'
            })
            indexModulesData.jd_ql.dyq.forEach(item=>{
              item.js = '受让方'
            })
            indexModulesData.jd_ql.xzq.forEach(item=>{
              item.js = '受让方'
            })
            indexModulesData.jd_ql.yyq.forEach(item=>{
              item.js = '受让方'
            })
          }

          
          indexModulesData.ywxh = this.ywxh;
          if (this.sjly) {
            indexModulesData.hd.sjly = this.sjly;
          }
          if (this.$route.query.ywxlxh) {
            indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
            indexModulesData.hd.ywxlxhAbled = false;
          } else {
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          }
          indexModulesData.sfcjdyyw = val.sfcjdyyw;
          //获取联系信息
          console.log(111231323, indexModulesData)
          await this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
            indexModulesData = resModulesData;
            //初始化快递信息
            indexModulesData = this.$bit.initKDXXFn(indexModulesData);
            //获取房屋信息之后先保存一次,即先生成业务编号
            if (index == 0) {
              this.modulesData = indexModulesData;
            } else {
              indexModulesData.glywbh = this.ywbh;
            }
            console.log('初次保存的数据:', indexModulesData)

            await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
              if (index == 0) {
                this.ywbh = res1;
              }
              if(this.ywdy.hddy.sjywmc.indexOf('产权更正登记')!=-1){
                await this.$loading.hide();
                await this.$message.success('业务生成成功!');
                await this.$bit.router.push('/detail_cqgz', { ywbh: this.ywbh, ywxh: this.ywxh })
                return false
              }
             
              if (index == houseArr.length - 1) {
                await this.$loading.hide();
                await this.$message.success('业务生成成功!');
                await this.$bit.router.push('/detail_clf', { ywbh: this.ywbh, ywxh: this.ywxh })
              }
            })
          });
        })
          .catch(async err => {
            await this.$loading.hide();
          });
      }
    },
    createXw(item){
      let obj = item
      if(this.grInfo.dqdwlb == '有房家庭'){
        this.$confirm('该业务完成后您的房源及联系电话等信息将同步在北海市房地产交易管理网对外发布!',[{text:'取消',onPress:async()=>{this.$loading.hide()}},{text:'确定',onPress:async()=>{  this.createGRMM(obj)}}])
      }else{
        this.createGRMM(obj)
      }
    },
    //个人发起直接生成业务
    async createGRMM(item) {
      let zjrObj = {}
      if(this.grInfo.dqdwlb == '经纪企业'){
        zjrObj = {
          dwlb: this.grInfo.dwinfo.dwlb,
          dwqch: this.grInfo.dwinfo.dwqch,
          dwxh: this.grInfo.dwinfo.dwxh,
          grqch: this.grInfo.grqch,
          grxh: this.grInfo.grxh,
          zjhm: this.grInfo.zjhm,
          zjlb: this.grInfo.zjlb,
          zjrlb: '经纪企业'
        }
      }
    
      await this.$loading.show()
      let val = item
      let data = { ywxh: this.ywxh, houseArr: [item], ...val, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }
      await this.$http.post('/businesslpb/getHouseDetail', data, { bitload: false }).then(async res => {
        let indexModulesData = await this.$bit.modulesDataFn(res)
        if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
          indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
        }
        indexModulesData.ywxh = this.ywxh;
        if (this.sjly) {
          indexModulesData.hd.sjly = this.sjly;
        }
       
        indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
        indexModulesData.sfcjdyyw = item.sfcjdyyw;
        this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
          indexModulesData = resModulesData;
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
        
          if(this.grInfo.dqdwlb == '经纪企业'){
            indexModulesData.zjr = []
            indexModulesData.zjr.push(zjrObj);
          }
          let ywbh = await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '')
          if(this.ywdy.hddy.sjywmc == '存量房房源核验'){
            this.$router.replace(`detail_ydfyfb?ywbh=${ywbh}&ywxh=${this.ywxh}`)
            return false
          }
          this.$router.replace(`fwmm_xq?ywbh=${ywbh}&ywxh=${this.ywxh}`)
        })
      })
    },
    async createPJYWFn(item) {
      await this.$loading.show();
      let val = item
      let data = { ywxh: this.ywxh, houseArr: [item], ...val, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }
      await this.$http.post('/businesslpb/getHouseDetail', data, { bitload: false }).then(async res => {
        let indexModulesData = await this.$bit.modulesDataFn(res)
        //添加当前人为将登
        indexModulesData = await this.$bit.addJDGRFn(indexModulesData, this.ywdy.hddy);
        indexModulesData = await this.$bit.addJDQLFn(indexModulesData, this.ywdy.hddy);
        indexModulesData.ywxh = this.ywxh;
        if (this.$route.query.ywxlxh) {
          indexModulesData.hd.ywxlxh = this.ywxlxh;
          indexModulesData.hd.ywxlxhAbled = false;
          if ((this.ywxlxh === '17819' || this.ywxlxh === '18283'||this.ywxlxh=='18200')) {
            indexModulesData.hd.pjsbh = this.searchData.pjsbh;
          }
        } else {
          indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
        }
        if (this.sjly) {
          indexModulesData.hd.sjly = this.sjly;
        }
        indexModulesData.sfcjdyyw = item.sfcjdyyw;
        this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
          indexModulesData = resModulesData;
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
          console.log('初次保存的数据:', indexModulesData)
          await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res => {
            await this.$loading.hide();
            await this.$message.success('业务生成成功!');
            if(this.ywxlxh === '92276'){
                this.$router.replace(`detail_clf?ywbh=${res}&ywxh=${this.ywxh}&&ywxlxh=${this.ywxlxh}`)
            }else{
                this.$router.replace(`detail_clf?ywbh=${res}&ywxh=${this.ywxh}`)
            }
          })
        })
      })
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
.result-div {
  width: 100%;
  overflow: hidden;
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
.checkbox {
  width: 120px;
  height: 32px;
  box-sizing: border-box;
  .checkbox-item {
    width: 60px;
    height: 32px;
    float: left;
    line-height: 32px;
    font-size: 14px;
    text-align: right;
    position: relative;
    .checkbox-gou {
      position: absolute;
      top: 6px;
      left: 20px;
      width: 20px;
      height: 20px;
      border: 1px solid #000;
      box-sizing: border-box;
      float: left;
      display: flex;
      justify-content: center;
      align-items: center;
      background: cornflowerblue;
      .checkbox-showgou {
        width: 6px;
        height: 12px !important;
        border-color: white;
        border-style: solid;
        border-width: 0 2px 2px 0;
        transform: rotate(45deg);
      }
    }
  }
}
.containertest {
  width: 8px;
  height: 16px !important;
  border-color: white;
  border-style: solid;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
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
