<template>
  <div class="page-list pa-4" v-if="!isLoad">
    <!-- 查询 -->
    <template>
      <div class="search-div">
        <v-btn v-if="ifTLXX && listType != 'LSJL'" title="读取身份证" class="search-btn mb-2 ml-2" large color="primary" @click="dqspz">
          <v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-smart-card-reader-outline</v-icon>
          读取身份证
        </v-btn>

        <div class="l" v-if="listType != 'LSJL' && ignoreLb.includes(grInfo.dqdwlb)">
          <bit-input class="search-input qc" label="全称" v-model="keyword.grqch"></bit-input>
          <bit-input required class="search-input zjhm" label="证件号码" v-model="keyword.zjhm"></bit-input>
          <template v-if="ywdy && ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && (ywdy.hddy.llywmc.indexOf('期房') != -1 || ywdy.hddy.llywmc.indexOf('现房') != -1)">
            <bit-select class="search-input type" label="是否已网签" v-model="keyword.type" @change="sfywqChangeFn" :items="[{ text: '是', value: 'hascontract' }]"></bit-select>
          </template>
        </div>
        <div class="r" v-if="listType != 'LSJL' && versionType.indexOf('马鞍山') != -1 && ywdy.hddy.llywmc.indexOf('权籍调查')!=-1">
          <template>
            <bit-input required class="search-input bdcdyh" label="坐落" placeholder="请输入坐落" v-model="ldzl"></bit-input>
            <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="searchFn">
              <v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </template>
        </div>
        <div class="r" v-if="listType != 'LSJL' && versionType.indexOf('马鞍山') != -1 && grInfo.dqdwlb.indexOf('有房家庭') != -1">
          <template v-if="ywdy && ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && (ywdy.hddy.llywmc.indexOf('期房') != -1 || ywdy.hddy.llywmc.indexOf('现房') != -1)">
            <bit-select class="search-input type" label="是否已网签" v-model="keyword.type" @change="sfywqChangeFn" :items="[{ text: '是', value: 'hascontract' }]"></bit-select>
            <bit-input required v-if="listType != 'LSJL' && bdcdyhShow" class="search-input bdcdyh" label="网签合同编号" placeholder="请输入网签合同编号" v-model="jyywzmzsh"></bit-input>
            <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="searchFn">
              <v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </template>
        </div>
        <div class="r" v-if="ignoreLb.includes(grInfo.dqdwlb)">
          <bit-input v-if="listType == 'LSJL'" class="search-input ywbh" label="业务编号" v-model="keyword.ywbh"></bit-input>
          <bit-input required v-if="listType != 'LSJL' && bdcdyhShow" class="search-input bdcdyh" label="不动产单元号" placeholder="请输入28位不动产单元号" v-model="hdjdydm"></bit-input>
          <bit-input v-if="listType != 'LSJL'" class="search-input zl" label="坐落" v-model="keyword.zl"></bit-input>
          <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="searchFn">
            <v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>
            搜索
          </v-btn>
          <id-card-read-tl v-if="(listType == 'YWBLZH' || listType == 'YWBLF') && ignoreLb.includes(grInfo.dqdwlb) && versionType == '铜陵' && $bit.deviceType == 'PC'" @read="idCardReadTlFn"></id-card-read-tl>
        </div>
      </div>
    </template>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort :show-select="showSelect" :single-select="false" v-model="selected">
          <!-- 多选 -->
          <template v-slot:top v-if="ifYC && listType == 'YWBLF' && listData.length > 0&&ywdy.hddy.llywmc.indexOf('存量房')==-1">
            <div style="width: 100%;line-height: 40px;padding: 0 14px;display: flex;justify-content: flex-end;align-items: center;">
              <v-switch v-model="showSelect" label="住宅+车库(车位)"></v-switch>
            </div>
          </template>
          <template v-slot:header.data-table-select></template>
          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <!--2022-3-22 马鞍山查看房屋列表-->
            <template v-if="listType == 'YWBLMAS'">
              <v-btn class="ml-1 l0" color="primary" @click="goFWXXFn(item)">
                房屋信息
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <!-- 业务办理 幢 -->
            <template v-if="listType == 'YWBLZH'">
              <v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
                楼盘表
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <!-- <v-btn class="ml-1 l0" color="primary" @click="goMapFn(item)">
								地图
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn> -->
            </template>
            <!-- 业务办理 房 -->
            <template v-if="listType == 'YWBLF' && !showSelect">
              <v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
                申请
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn class="ml-1 l0" color="primary" v-if="showzxpp && (!item.hdjdydm || item.hdjdydm.length != 28)" @click="gozxppFn(item)">
                在线匹配
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <!-- 历史记录 单位/个人 -->
            <template v-if="listType == 'LSJL'">
              <v-btn v-if="isFQR(item) && item.hdmc == '申请'" class="ml-1 l0" color="error" @click="cancelFn(item)">
                取消
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn v-if="isFQR(item) && item.hdmc == '受理' && item.sjywmc.indexOf('抵(买卖)') == -1" class="ml-1 l0" color="error" @click="revokeFn(item)">
                撤回
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn class="ml-1 l0" color="primary" @click="goProcessFn(item)">
                进度
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn class="ml-1 l0" color="primary" @click="goDetailFn(item)">
                详情
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
          </template>

          <!-- 是否已查封 -->
          <template v-slot:item.sfcf="{ item }">
            <!-- 业务办理 房 -->
            <template v-if="listType == 'YWBLF'">
              <span v-if="item.sfcf == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfcf }}</span>
              <span v-else style="font-weight: 700;">{{ item.sfcf }}</span>
            </template>
          </template>

          <!-- 是否已抵押 -->
          <template v-slot:item.sfdy="{ item }">
            <!-- 业务办理 房 -->
            <template v-if="listType == 'YWBLF'">
              <span v-if="item.sfdy == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfdy }}</span>
              <span v-else style="font-weight: 700;">{{ item.sfdy }}</span>
            </template>
          </template>

          <!-- 是否已落宗 -->
          <template v-slot:item.hdjdydm="{ item }">
            <!-- 业务办理 房 -->
            <template v-if="listType == 'YWBLF'">
              <span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700;">是</span>
              <span v-else style="color: #ff5252;font-weight: 700;">否</span>
            </template>
          </template>

          <!-- 多选车位勾选抵押 -->
          <template v-slot:item.sfcjdyyw="{ item }">
            <!-- 业务办理 房 -->
            <template v-if="listType == 'YWBLF'">
              <span v-if="item.ghyt.indexOf('住宅') != -1">{{ sfcjdyywFn('是', item) }}</span>
              <span v-else>
                <!-- <v-radio-group v-model="item.sfcjdyyw" row>
									<v-radio label="是" value="是"></v-radio>
									<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
								</v-radio-group> -->
                <bit-checkbox radio v-model="item.sfcjdyyw" :items="[{text:'是',value:'是'},{text:'否',value:'否',color:'#ff5252'}]"></bit-checkbox>
              </span>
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

        <!-- <v-pagination
					v-if="+pageTotal > 1 && listType != 'KFQY'"
					class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
					style="justify-content: flex-end;"
					v-model="currPageNo"
					:length="+pageTotal"
				></v-pagination>
				<v-pagination
					v-if="listType == 'KFQY' && +listData.length > 0"
					class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
					style="justify-content: flex-end;"
					v-model="currPageNo"
					:length="Math.ceil(+listData.length / +pageSize)"
				></v-pagination> -->
      </div>
    </template>
    <!-- 申请按钮 -->
    <div class="create-btn-div" v-if="showSelect"><span class="create-btn" title="申请" @click.prevent="goApplyFn1">申请</span></div>
    <v-dialog v-model="dialog1" persistent width="600">
      <v-card>
        <v-card-title class="headline">请输入一体机上面的联机编号</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12">
              <v-text-field prefix="联机编号：" v-model="machineCode"></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="srOk">确定</v-btn>
          <v-btn color="green darken-1" text @click="dialog1 = false">取消</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="dialogDuQu" persistent width="600">
      <v-card>
        <v-card-title class="headline"></v-card-title>
        <v-card-text>点击读取身份证</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="duquSFZOk">读取身份证</v-btn>
          <v-btn color="green darken-1" text @click="dialogDuQu = false">取消</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import axios from 'axios';
import MachineCodeUtil from '@/pages/ext-device/MachineCodeUtil';
export default {
  name: 'list',
  components: {
    idCardReadTl: () => import('@/components/idCardReadTl/idCardReadTl')
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      ywdy: null,
      ywxh: '',
      listType: '',
      isLoad: true,
      keyword: {},
      bdcdyhShow: false,
      hdjdydm: '',
      jyywzmzsh: '',
      currPageNo: 1, //当前页
      pageSize: 10000, //每页显示多少
      pageTotal: 0, //总页数
      total: 0, //总数
      headers: [],
      showSelect: false,
      selected: [],
      listData: [],
      ignoreLb: ['经纪企业', '住建/房管', '资规局', '法院'],
      searchedKeyword: {},
      showzxpp: false,
      dialogDuQu: false,
      dialog1: false,
      machineCode: '',
      ip: '',
      http: null,
      pageInfo: 'index',
      ifTLXX: false, //铜陵线下
      ifYC: false, //盐城
      ldzl: '',
    };
  },
  created() {
    //判断铜陵线下：1.铜陵的2.PC端3.资规局的
    if (window.baseConfig.versionType.indexOf('铜陵') != -1 && this.$bit.deviceType == 'PC' && this.grInfo.dqdwlb === '资规局') {
      this.ifTLXX = true;
      //回车事件
      this.$nextTick(() => {
        document.onkeydown = e => {
          if (e.keyCode == 13) {
            this.searchFn();
          }
        };
      });
    }
    //判断是否是盐城
    if (window.baseConfig.versionType.indexOf('盐城') != -1) {
      this.ifYC = true;
    }
    this.http = axios.create();
    this.http.interceptors.request.use(
      config => {
        config.headers['Content-Type'] = 'text/plain';
        if (config.method === 'post') {
          config.data = JSON.stringify(config.data);
        }
        return config;
      },
      error => {
        return Promise.reject(error);
      }
    );
    this.http.interceptors.response.use(
      async response => {
        console.log(response);
        let res = response.data;
        if (res.type == 'success') {
          console.log(res);
          return Promise.resolve(res.data);
        } else {
          console.log(res.msg);
          return Promise.reject(res.msg);
        }
      },
      error => Promise.reject(error)
    );
    this.machineCode = window.localStorage.getItem('ext-device-code');
  },
  watch: {
    machineCode(val) {
      this.ip = MachineCodeUtil(val);
      if (this.ip) {
        window.localStorage.setItem('ext-device-code', val);
      }
    },
    showSelect(val) {
      this.listTypeFn(val);
    }
  },
  async mounted() {
    this.versionType = window.baseConfig.versionType;
    //判断类别 有无ywxh
    if (this.$route.query.ywxh) {
      this.ywxh = this.$route.query.ywxh;
      this.listType = 'YWBL';
    } else {
      this.listType = 'LSJL';
    }
    let keyword = this.$bit.session.getItem('_keyword') ? JSON.parse(this.$bit.session.getItem('_keyword')) : {};
    if (this.ignoreLb.includes(this.grInfo.dqdwlb) && this.listType != 'LSJL') {
      this.keyword.grqch = '';
      this.keyword.zjhm = '';
      this.keyword.zl = '';
    } else {
      //判断单位是否是 有房家庭 是传入个人，不是有单位传单位，没有单位传个人 2020.10.17
      if (this.grInfo.dwinfo) {
        if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
          this.keyword.grqch = this.grInfo.grqch;
          this.keyword.zjhm = this.grInfo.zjhm;
        } else {
          this.keyword.grqch = this.grInfo.dwinfo.dwqch;
          this.keyword.zjhm = this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '';
        }
      } else {
        this.keyword.grqch = this.grInfo.grqch;
        this.keyword.zjhm = this.grInfo.zjhm;
      }
      this.keyword.zl = keyword.zl ? keyword.zl : '';
    }
    this.$bit.session.removeItem('_keyword');
    await this.init();
  },
  async beforeRouteEnter(to, from, next) {
    if (from.path == '/index') {
      let session = sessionStorage || window.sessionStorage;
      session.removeItem('_keyword');
    }
    next();
  },
  methods: {
    duquSFZOk() {
      this.http
        .get(this.getServerUrl('/IDCardInfo'))
        .then(respData => {
          let idCardInfo = respData;
          console.log(idCardInfo);
          this.keyword.grqch = idCardInfo.name;
          this.keyword.zjhm = idCardInfo.id;
          this.pageInfo = 'IDCard';
          this.dialogDuQu = false;
        })
        .catch(err => {
          this.$message.error(err);
        });
    },
    srOk() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl('/device2/index'))
          .then(respData => {
            this.$message.info(respData);
            this.pageInfo = 'index';
            this.http.get(this.getServerUrl('/device2/IDCard')).then(respData => {
              this.$message.info('读取成功点击识别');
              this.pageInfo = 'IDCard';
              this.dialog1 = false;
              this.dialogDuQu = true;
            });
          })
          .catch(err => {
            this.$message.error('连接失败，请重新连接！');
            this.dialog1 = true;
          });
      } else {
        this.dialog1 = true;
      }
    },
    dqspz() {
      // this.dialog1 = true;
      this.srOk();
    },
    //拼接URL
    getServerUrl(url) {
      return `http://${this.ip}:8795${url}`;
    },

    //读取身份证
    idCardReadTlFn(res) {
      this.keyword.grqch = res.partyName;
      this.keyword.zjhm = res.certNumber;
      this.searchFn();
    },
    //初始化 列表类型:YWBLZH 业务办理  LSJL历史记录
    async init() {
      window.scrollTo(0, 0);
      this.isLoad = true;
      this.listData = [];
      if (this.listType == 'YWBL' || this.listType == 'YWBLZH' || this.listType == 'YWBLF' || this.listType == 'YWBLMAS') {
        this.listTypeFn();
        await this.getYwdyFn(async () => {
          if (this.versionType.indexOf('马鞍山') != -1 && this.ywdy.hddy.llywmc.indexOf('权籍调查') != -1) {
            if (this.ldzl) {
              await this.getZhListFn();
              return
            } else {
              await this.$loading.hide();
              this.isLoad = false;
              return
            }
          }
          //在线匹配 存量房
          if (window.baseConfig.versionType.indexOf('连云港') != -1 && this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
            this.showzxpp = true;
          } else {
            this.showzxpp = false;
          }
          await this.listLoadFn();
        });
      } else if (this.listType == 'LSJL') {
        this.listTypeFn();
        await this.getGridData();
      } else {
        this.$confirm('类型错误!', [{ text: '知道了' }]);
      }
    },

    //listTypeFn
    listTypeFn(val) {
      this.selected = [];
      if (val == void 0) {
        val = false;
      }
      if (this.listType == 'YWBLMAS') {
        this.headers = [
          { text: '小区/院号', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'xqyh' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '30%', value: 'ldzl' },
          { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
        ];
      } else if (this.listType == 'YWBLZH') {
        this.headers = [
          { text: '小区/院号', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'xqyh' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '30%', value: 'zl' },
          { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
        ];
      } else if (this.listType == 'LSJL') {
        this.headers = [
          { text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
          { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
          { text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
          { text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc' },
          { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
        ];
      } else if (this.listType == 'YWBLF') {
        if (val) {
          this.headers = [
            { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
            { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
            { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
            { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
            { text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
            { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
            { text: '是否抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcjdyyw' }
          ];
        } else {
          this.headers = [
            { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
            { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
            { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
            { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
            { text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
            { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
            { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
          ];
        }
      }
    },
    //sfywqChangeFn
    sfywqChangeFn(e) {
      if (e != this.bdcdyhShow) {
        if (e == 'hascontract') {
          this.bdcdyhShow = true;
        } else {
          this.bdcdyhShow = false;
          this.hdjdydm = '';
          this.jyywzmzsh = '';
        }
      }
    },
    //根据ywxh获取业务定义
    async getYwdyFn(callback) {
      await this.$loading.show();
      await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
        this.ywdy = res;
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        if (callback) {
          callback();
        }
      });
    },
    //除LSJL外获取数据
    async listLoadFn() {
      //存量房
      if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
        this.listType = 'YWBLF';
        console.log('列表类型存量房:', this.listType);
        if (!this.keyword.zjhm) {
          console.log('list不初始加载1');
          this.isLoad = false;
          await this.$loading.hide();
        } else {
          console.log('list初始加载2');
          await this.getCLFDataFn();
        }
      }
      //期房和现房
      //现房 开发商 直接查以首次登记的 返回房列表
      if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.grInfo.dwinfo.dwlb.indexOf('开发企业') != -1) {
        //查房
        this.listType = 'YWBLF';
        console.log('列表类型期房/现房-开发商:', this.listType);
        await this.getYscdjFDataFn();
      } else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1) {
        if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1 || this.grInfo.dwinfo.dwlb.indexOf('有房单位') != -1) {
          //查房
          this.listType = 'YWBLF';
          console.log('列表类型期房/现房:', this.listType);
          await this.getFDataFn();
        } else if (this.ignoreLb.includes(this.grInfo.dqdwlb)) {
          if (!this.keyword.type) {
            this.keyword.type = 'hascontract';
          }
          if (this.keyword.type == 'hascontract') {
            //查房
            this.listType = 'YWBLF';
            console.log('列表类型期房/现房:', this.listType);
            if (!this.keyword.zjhm) {
              console.log('list不初始加载3');
              this.isLoad = false;
              await this.$loading.hide();
            } else {
              console.log('list初始加载4');
              await this.getFDataFn();
            }
          } else if (this.keyword.type == 'nocontract') {
            //查幢
            this.listType = 'YWBLZH';
            console.log('列表类型期房/现房:', this.listType);
            if (!this.keyword.zjhm) {
              console.log('list不初始加载5');
              this.isLoad = false;
              await this.$loading.hide();
            } else {
              console.log('list初始加载6');
              await this.getZhDataFn();
            }
          }
        } else {
          //查幢
          this.listType = 'YWBLZH';
          console.log('列表类型:', this.listType);
          await this.getZhDataFn();
        }
      }
    },
    //获取历史记录（单位/个人）
    async getGridData() {
      await this.$loading.show();
      if (!this.keyword.zjhm || this.keyword.zjhm == '') {
        await this.$loading.hide();
        this.isLoad = false;
        console.log(this.keyword);
        this.$confirm('证件号码不能为空!', [{ text: '知道了' }]);
      } else {
        this.$bit.session.setItem('_keyword', JSON.stringify(this.keyword));
        let gridData = (gridData = {
          rows: this.pageSize,
          page: this.currPageNo,
          type: this.grInfo.dwinfo ? 'company' : '',
          query: {
            ...this.keyword
          }
        });
        await this.$api.getHandleBussDataList(gridData).then(async res => {
          if (res.rows.length > 0) {
            this.searchedKeyword = JSON.parse(JSON.stringify(this.keyword));
            this.listData = res.rows;
            this.pageSize = +res.pageSize;
            this.currPageNo = +res.currPageNo;
            this.pageTotal = +res.pageTotal;
            this.total = +res.total;
            this.isLoad = false;
            await this.$loading.hide();
          } else {
            this.isLoad = false;
            await this.$loading.hide();
          }
        }).catch(err => {
          this.isLoad = false;
        });
      }
    },
    //2022-3-21 获取马鞍山幢列表
    async getZhListFn() {
      await this.$loading.show();
      await this.$http.post('qjdcInfo/queryZlb', {
        'ldzl': this.ldzl
      })
        .then(async res => {
          if (res.ktt_fw_zrz.length > 0) {
            this.listData = res.ktt_fw_zrz.filter(val => { val.xqyh = res.adi_trackvalue; return val })
            this.listType = 'YWBLMAS';
            this.listTypeFn(false);
            this.isLoad = false;
            await this.$loading.hide();
          } else {
            await this.$loading.hide();
            this.isLoad = false;
          }
          console.log(res)
        })
        .catch(err => {
          this.isLoad = false;
        });
    },
    //获取幢列表
    async getZhDataFn() {
      await this.$loading.show();
      if (!this.keyword.zjhm || this.keyword.zjhm == '') {
        await this.$loading.hide();
        this.isLoad = false;
        this.$confirm('证件号码不能为空!', [{ text: '知道了' }]);
      } else {
        this.$bit.session.setItem('_keyword', JSON.stringify(this.keyword));
        await this.$api
          .getLpbZh1({ ...this.keyword, ywxh: this.ywxh })
          .then(async res => {
            if (res.zh1.length > 0) {
              this.searchedKeyword = JSON.parse(JSON.stringify(this.keyword));
              this.listData = res.zh1;
              this.listTypeFn(false);
              this.isLoad = false;
              await this.$loading.hide();
            } else {
              await this.$loading.hide();
              this.isLoad = false;
            }
          })
          .catch(err => {
            this.isLoad = false;
          });
      }
    },
    //获取存量房列表
    async getCLFDataFn() {
      if (!this.keyword.zjhm || this.keyword.zjhm == '') {
        await this.$loading.hide();
        this.isLoad = false;
        this.$confirm('证件号码不能为空!', [{ text: '知道了' }]);
      } else {
        this.$bit.session.setItem('_keyword', JSON.stringify(this.keyword));
        await this.$http
          .post('/v2/business/bdc/house/list', { ...this.keyword, ywxh: this.ywxh, houseType: this.ywdy.hddy.llywmc.indexOf('存量房') != -1 ? '存量房' : '', ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } })
          .then(async res => {
            if (res.length > 0) {
              this.searchedKeyword = JSON.parse(JSON.stringify(this.keyword));
              this.listData = res;
              this.listTypeFn(false);
              this.isLoad = false;
              await this.$loading.hide();
            } else {
              await this.$loading.hide();
              this.isLoad = false;
            }
          })
          .catch(err => {
            this.isLoad = false;
          });
      }
    },
    //获取已网签的房列表
    async getFDataFn() {
      if (!this.keyword.zjhm || this.keyword.zjhm == '') {
        await this.$loading.hide();
        this.isLoad = false;
        this.$confirm('证件号码不能为空!', [{ text: '知道了' }]);
      } else {
        this.$bit.session.setItem('_keyword', JSON.stringify(this.keyword));
        await this.$http.post('/businesswqba/getwqbalist', { ...this.keyword, ywxh: this.ywxh, jyywzmzsh: this.jyywzmzsh })
          .then(async res => {
            if (res.length > 0) {
              this.searchedKeyword = JSON.parse(JSON.stringify(this.keyword));
              this.listData = res;
              this.listTypeFn(false);
              this.isLoad = false;
              await this.$loading.hide();
            } else {
              await this.$loading.hide();
              this.isLoad = false;
            }
          })
          .catch(err => {
            this.isLoad = false;
          });
      }
    },
    //开发商获取以首次登记的房列表
    async getYscdjFDataFn() {
      if (!this.keyword.zjhm || this.keyword.zjhm == '') {
        await this.$loading.hide();
        this.isLoad = false;
        this.$confirm('证件号码不能为空!', [{ text: '知道了' }]);
      } else {
        this.$bit.session.setItem('_keyword', JSON.stringify(this.keyword));
        await this.$http
          .post('/businessgrfc/getkfqyxf', { ...this.keyword, ywxh: this.ywxh })
          .then(async res => {
            if (res.length > 0) {
              this.searchedKeyword = JSON.parse(JSON.stringify(this.keyword));
              this.listData = res;
              this.listTypeFn(false);
              this.isLoad = false;
              await this.$loading.hide();
            } else {
              await this.$loading.hide();
              this.isLoad = false;
            }
          })
          .catch(err => {
            this.isLoad = false;
          });
      }
    },
    //搜索
    async searchFn() {
      console.log(this.keyword, this.hdjdydm, this.jyywzmzsh);
      await document.activeElement.blur();
      if (this.keyword.zjhm == '' || !this.keyword.zjhm) {
        await this.$message.warning('请输入证件号码!');
        return false;
      }
      if (this.keyword.type == 'hascontract' && this.versionType.indexOf('马鞍山') == -1) {
        if (!this.hdjdydm && this.hdjdydm.length != 28) {
          await this.$message.warning('请输入28位不动产单元号!');
          return false;
        }
      }
      if (this.keyword.type == 'hascontract' && this.versionType.indexOf('马鞍山') != -1) {
        if (!this.jyywzmzsh) {
          await this.$message.warning('请输入网签合同编号!');
          return false;
        }
      }
      if (this.versionType.indexOf('马鞍山') != -1 && this.ywdy.hddy.llywmc.indexOf('权籍调查') != -1 && !this.ldzl) {
        await this.$message.warning('请输入坐落!');
        return false;
      }
      this.currPageNo = 1;
      this.init();
    },
    //2022-3-22 马鞍山查看房屋信息
    goFWXXFn(item) {
      this.$bit.router.push('/list_fwxx', {
        ldzl: item.ldzl
      });
    },
    //楼盘表
    goLPBFn(item) {
      this.$bit.router.push('/louPanBiao', {
        ...this.searchedKeyword,
        hdczqllb: this.ywdy.hddy.hdczqllb,
        zhdjdydm: item.zhdjdydm,
        lh: encodeURIComponent(item.lh),
        zxh: item.zxh,
        kfdwmc: encodeURIComponent(item.kfdwmc),
        ywxh: this.ywxh
      });
    },
    //申请
    async goApplyFn(item) {
      let path;
      if (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
        if (this.ignoreLb.includes(this.grInfo.dqdwlb)) {
          if (this.ifTLXX) {
            if ((this.ywdy.hddy.llywmc.indexOf('期房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1) && this.keyword.type == 'hascontract') {
              // path = '/applyzy_tlxx_ywq'; //转移 政府 线下 已网签
              path = '/applyzy_tlxx'; //转移 政府 线下 已网签
            } else {
              path = '/applyzy_tlxx'; //转移 政府 线下
            }
          } else {
            path = '/applyzy_gov'; //转移 政府
          }
        } else {
          if (
            (this.ywdy.hddy.llywmc.indexOf('期房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1) &&
            (this.grInfo.dwinfo.dwlb.indexOf('有房单位') != -1 || this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1)
          ) {
            path = '/applyzy_ywq'; //转移 已网签
          } else {
            path = '/applyzy_self'; //转移
          }
        }
      } else if (this.ywdy.hddy.hdbgdnr.indexOf('更名') != -1) {
        path = '/applygrm'; //更名
      } else if (this.ywdy.hddy.hdbgdnr.indexOf('更物') != -1) {
        path = '/applygw'; //更物
      } else if (this.ywdy.hddy.hdbgdnr.indexOf('更内容') != -1) {
        path = '/applygnr'; //更内容
      }
      console.log(path, this.keyword);
      if (path) {
        //判断能否出售
        let yzData = {};
        yzData.ywxh = this.ywxh;
        yzData.fwxx = [
          {
            ...item
          }
        ];
        if (this.showzxpp) {
          if (!item.hdjdydm || item.hdjdydm.length != 28) {
            await this.$confirm(`该房产尚未落宗,请先点击在线匹配前去落宗!`, [{ text: '知道了' }]);
            return false;
          }
        }
        if (item.infoComplete && item.infoComplete == true) {
          await this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
            if ((this.ywdy.hddy.llywmc.indexOf('期房') != -1 || this.ywdy.hddy.llywmc.indexOf('现房') != -1) && this.keyword.type == 'hascontract') {
              this.$bit.router.push(path, {
                ...this.searchedKeyword,
                ywxh: this.ywxh,
                hdjdydm: this.hdjdydm,
                jyywzmzsh: this.jyywzmzsh,
                hxh: item.hxh ? item.hxh : '',
                fbm: item.fbm ? item.fbm : ''
              });
            } else {
              this.$bit.router.push(path, {
                ...this.searchedKeyword,
                ywxh: this.ywxh,
                hdjdydm: item.hdjdydm ? item.hdjdydm : '',
                jyywzmzsh: this.jyywzmzsh,
                hxh: item.hxh ? item.hxh : '',
                fbm: item.fbm ? item.fbm : ''
              });
            }
          });
        } else {
          await this.$confirm(`${item.infoCompleteTips}`, [{ text: '知道了' }]);
        }
      }
    },
    //申请多套
    async goApplyFn1() {
      //判断：（选择长度大于1时）
      //1. 有且只有一个是住宅 其他的为车库或则车位
      //2.排序，将住宅放在第一个 以确保申请时，生成的业务编号第一个是住宅的，后续车库/车位的关联业务编号是住宅的，
      //即车库挂在住宅上
      if (this.selected.length > 1) {
        let iszz = false;
        let zzNo = 0;
        let hasQT = false;
        this.selected.forEach(val => {
          if (val.ghyt.indexOf('住宅') != -1) {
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
        console.log(iszz, zzNo, hasQT);
      }
      //判断能否出售
      if (this.selected.length > 0) {
        let canNext = true;
        let tipTxt = '';
        this.selected.forEach(val => {
          if (!val.infoComplete || val.infoComplete != true) {
            canNext = false;
            tipTxt = val.infoCompleteTips;
          }
          if (!val.sfcjdyyw || (val.sfcjdyyw != '是' && val.sfcjdyyw != '否')) {
            canNext = false;
            tipTxt = '请勾选车位是否抵押!';
          }
        });
        if (canNext) {
          let yzData = {};
          yzData.ywxh = this.ywxh;
          yzData.fwxx = [...this.selected];
          await this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
            this.$bit.router.push('/applyzy_self_multiple', { ywxh: this.ywxh, ...this.searchedKeyword, houseArr: this.selected }, true);
          });
        } else {
          await this.$confirm(`${tipTxt}`, [{ text: '知道了' }]);
        }
      } else {
        await this.$confirm(`请选择不动产!`, [{ text: '知道了' }]);
      }
    },
    //连云港  在线匹配
    gozxppFn(item) {
      window.bitPlugins.bitWebView(`http://www.lygsbdcdjzx.com/lygbdc/index.html`);
    },
    //地图
    // goMapFn(item) {
    // 	console.log(item);
    // 	this.$bit.router.push('/mymap', { searchkey: item.zhdjdydm ? item.zhdjdydm : item.hdjdydm ? item.hdjdydm : '' });
    // },
    //流程进度
    goProcessFn(item) {
      if (item.xtmc == '一体化') {
        this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
      } else {
        this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
      }
    },
    //详情
    async goDetailFn(item) {
      if (item.llywmc.indexOf('预售许可') != -1) {
        this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
      } else if (item.llywmc.indexOf('现售许可') != -1) {
        this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
      } else if (window.baseConfig.versionType.indexOf('铜陵') != -1 && this.grInfo.dqdwlb.indexOf('资规') != -1) {
        this.$bit.router.push('/detail_tlxx', { ywbh: item.ywbh, ywxh: item.ywmcxh });
      } else {
        this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.ywmcxh });
      }
    },
    //是否取消按钮 现在是发起人可取消
    //20200928 现在是发起人 可取消 判断发起人 非限制权 已登修改人，限制权法院、住建/房管、资规
    isFQR(item) {
      let isFQR = false;
      if (item.hdmc == '申请' && (item.ywmcxh == '15781' || item.ywmcxh == '15931')) {
        //预售\现售许可业务单独判断
        let grqch = item.jd_grqch;
        let zjhm = item.jd_zjhm;
        if (this.grInfo.dqdwlb == '开发企业' && grqch && grqch != null && zjhm && zjhm != null) {
          if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm) {
            isFQR = true;
          }
        }
      } else if (item.xgrqllb && item.xgrqllb != '') {
        let lsArr = item.xgrqllb.split(',');
        let grqch = lsArr[0];
        let zjhm = lsArr[1];
        let qllb = lsArr[2];
        if (qllb != '限制权') {
          if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm) {
            isFQR = true;
          }
        } else {
          if (this.grInfo.dwinfo && (this.grInfo.dwlb == '法院' || this.grInfo.dwlb == '住建/房管' || this.grInfo.dwlb == '资规')) {
            isFQR = true;
          }
        }
      } else {
        isFQR = false;
      }
      console.log('是否是发起人:', isFQR);
      return isFQR;
    },
    //取消
    async cancelFn(item) {
      await this.$confirm(`业务编号:${item.ywbh},确认取消此业务?`, [
        { text: '暂不取消' },
        {
          text: '确认取消',
          onPress: async () => {
            await this.$loading.show();
            await this.$api.ywCancel({ ywbh: item.ywbh, ywmcxh: item.ywmcxh }).then(async res => {
              await this.$loading.hide();
              await this.init();
            });
          }
        }
      ]);
    },
    //撤回
    async revokeFn(item) {
      await this.$confirm(`业务编号:${item.ywbh},确认撤回此业务?`, [
        { text: '暂不撤回' },
        {
          text: '确认撤回',
          onPress: async () => {
            await this.$loading.show();
            await this.$api.ywRevoke({ ywbh: item.ywbh, ywmcxh: item.ywmcxh }).then(async res => {
              await this.$loading.hide();
              await this.$confirm('撤回成功!', [
                {
                  text: '知道了',
                  onPress: async () => {
                    await this.init();
                  }
                }
              ]);
            });
          }
        }
      ]);
    },
    //住宅+车位是否抵押
    sfcjdyywFn(sfcj, item) {
      item.sfcjdyyw = sfcj;
      return sfcj;
    }
  }
};
</script>

<style lang="scss" scoped>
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
