<template>
  <v-container fluid style="padding:0">
    <v-row no-gutters>
      <v-col cols="12">
        <v-form>
          <v-img @click="test" src="../../assets/banner.png" width="100%" :height="height"></v-img>
          <v-row>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              v-for="(item, k) in typeArray"
              :key="k"
              md="2"
              @click="item.fn"
            >
              <v-img width="40" height="40" :src="item.src" lazy-src="../../assets/loading.gif"></v-img>
              <span class="icon-text">{{ item.name }}</span>
            </v-col>
            <!-- 查询图标 -->
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click="mylist"
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/worklist.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">办件查询</span>
            </v-col>
            <!-- 住建房管的交易类查询图标 -->
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="showTransactionQuery"
              @click="transactionQuerylist"
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/worklist.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">查询</span>
            </v-col>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click=" () => { $router.push('/jiaoKuan'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">交款</span>
            </v-col>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow&&wfqtest===1218703"
              @click=" () => { $router.push('/apitest'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">API测试</span>
            </v-col>
            <!-- <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click=" () => { $router.push('/resourcelist?id=1'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">统一资源标识</span>
            </v-col>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click=" () => { $router.push('/resourcelist?id=2'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">云服务器</span>
            </v-col>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click=" () => { $router.push('/resourcelist?id=3'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">统一资源关系</span>
            </v-col>-->
            <!-- <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click=" () => { $router.push('/resource/relation'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">资源关系</span>
            </v-col>
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow"
              @click=" () => { $router.push('/resource/server'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">资源管理</span>
            </v-col>-->
            <!-- <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              @click=" () => { $router.push('/mymap'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">地图测试</span>
            </v-col>-->
          </v-row>
        </v-form>
      </v-col>
    </v-row>
    <v-row justify="center" v-if="expanArray.length > 0">
      <v-expansion-panels focusable>
        <v-expansion-panel v-for="(item, i) in 1" :key="i">
          <v-expansion-panel-header>展开更多选项</v-expansion-panel-header>
          <v-expansion-panel-content class="expan">
            <v-row>
              <!-- 若是单位管理员登录，可以进行单位变更-->
              <!-- <v-col v-if="isdwadmin == 'true'" :cols="cols" align="center" justify="center" md="2" @click="orgDeal(6528, 7663)">
								<v-img width="40" height="40" src="../../assets/icon.png" lazy-src="../../assets/loading.gif"></v-img>
								<span class="icon-text">单位变更-填写</span>
							</v-col>
							<v-col v-if="isfrdb == 'true'" :cols="cols" align="center" justify="center" md="2" @click="orgDeal(6528, 7668)">
								<v-img width="40" height="40" src="../../assets/icon.png" lazy-src="../../assets/loading.gif"></v-img>
								<span class="icon-text">单位变更-审核</span>
							</v-col>
							<v-col v-if="isdwadmin == 'true'" :cols="cols" align="center" justify="center" md="2" @click="orgDeal(6523, 7653)">
								<v-img width="40" height="40" src="../../assets/icon.png" lazy-src="../../assets/loading.gif"></v-img>
								<span class="icon-text">单位注销-填写</span>
							</v-col>
							<v-col v-if="isfrdb == 'true'" :cols="cols" align="center" justify="center" md="2"  @click="orgDeal(6523, 7658)">
								<v-img width="40" height="40" src="../../assets/icon.png" lazy-src="../../assets/loading.gif"></v-img>
								<span class="icon-text">单位注销-审核</span>
              </v-col>-->
              <v-col
                :cols="cols"
                align="center"
                justify="center"
                v-for="(item, k) in expanArray"
                :key="k"
                md="2"
              >
                <v-img
                  width="40"
                  height="40"
                  :src="item.src"
                  @click="item.fn"
                  lazy-src="../../assets/loading.gif"
                ></v-img>
                <span class="icon-text">{{ item.name }}</span>
              </v-col>
            </v-row>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </v-expansion-panels>
      <!-- <back-Top></back-Top> -->
    </v-row>
  </v-container>
</template>
<script>
/* eslint-disable */
import {
  menuRouter,
  menuRouter1,
  menuRouter2,
  deleteName,
  spellRow,
  userRouter,
  showMenu,
  expandArr,
} from "./func";
export default {
  components: {
    //backTop: () => import("../../components/backtop/index"),
  },
  data() {
    return {
      height: 150,
      listshow: true,
      showTransactionQuery: false, //交易类业务查询
      tooltip: false,
      //用户ID
      dlzh: "",
      cols: 3,
      //扩展面板数据
      expanArray: [],
      typeArray: [],
      newarr: [],
      initeTypeArray: [],
      isdwadmin: false, //是否单位管理员：true是，false否
      isfrdb: false, //是否法定代表人
      dwxh: null,
      wfqtest: "",
    };
  },
  async created() {
    console.log("首页");
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //判断屏幕大小 向下兼容5s等小屏设备
    if (document.body.clientWidth <= 320) {
      this.cols = 4;
    } else {
      this.cols = 3;
    }
    if (document.body.clientWidth > 600) {
      this.height = 300;
    } else {
      this.height = 150;
    }
    //判断是否登录没有登录跳往登录页
    if (
      this.$bit.storage.getItem("isToken") &&
      this.$bit.storage.getItem("isLogin")
    ) {
      await this.$loading.show();
      await this.$api
        .getGrInfo()
        .then(async (res) => {
          res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
          //存到vuex
          await this.$store.commit("userInfo/set", res);
          await this.topathFn();
          await this.useInitFn();
        })
        .catch((err) => {});
    } else {
      if (window.baseConfig.versionType == "必特思维") {
        this.$confirm("未登录或登录已过期!code_003", [
          {
            text: "知道了",
            onPress: () => {
              let tempSelectList = this.$bit.storage.getItem("tempSelectList");
              this.$bit.storage.clear();
              this.$bit.session.clear();
              if (tempSelectList) {
                this.$bit.storage.setItem("tempSelectList", tempSelectList);
              }
              this.$bit.router.replace("/login");
            },
          },
        ]);
      } else {
        this.$confirm("未登录或登录已过期!code_004", [
          {
            text: "知道了",
            onPress: () => {
              let tempSelectList = this.$bit.storage.getItem("tempSelectList");
              this.$bit.storage.clear();
              this.$bit.session.clear();
              if (tempSelectList) {
                this.$bit.storage.setItem("tempSelectList", tempSelectList);
              }
              if (this.$bit.storage.getItem("_fromLogin")) {
                this.$bit.router.replace(
                  `${this.$bit.storage.getItem("_fromLogin")}`
                );
              }
            },
          },
        ]);
      }
    }
    this.wfqtest = JSON.parse(localStorage.getItem("_userinfo")).grxh;
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  },
  async mounted() {
    //弹出绑定单位 勾选菜单或推荐买卖
    if (this.$route.params.firstlogin && +this.$route.params.firstlogin == 1) {
      delete this.$route.params.firstlogin;
      this.$confirm("是否需要注册成为单位管理员?", [
        { text: "暂不需要" },
        {
          text: "好的,去注册",
          onPress: () => {
            this.$router.push("unitregister");
          },
        },
      ]);
    }
    // await this.getTempSelectList();
    //每次登录弹出提示，是否需要切换体验师
    // if (window.baseConfig.versionType.indexOf("test") !== -1&&localStorage.getItem('isToken')) {
    //   if (sessionStorage["roles"] === undefined) {
    //     sessionStorage["roles"] = true;
    //     this.$confirm("您可以切换为体验用户,体验业务申请的功能", [
    //       { text: "暂不需要" },
    //       {
    //         text: "好的,切换",
    //         onPress: () => {
    //           this.loginFn({
    //             account: "exp123",
    //             password: "123456",
    //           });
    //         },
    //       },
    //     ]);
    //   }
    // }
  },
  methods: {
    async test() {
        // function checkMobile() {
        //     var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
        //             "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
        //             "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
        //             "Opera Mini", "Opera Mobi",
        //             "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
        //             "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
        //             "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
        //     var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
        //     var user_agent = navigator.userAgent.toString();
        //     for (var i = 0; i < pda_user_agent_list.length; i++) {
        //         if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
        //             return true;
        //         }
        //     }
        //     var appName = navigator.appName.toString();
        //     for (var i = 0; i < pda_app_name_list.length; i++) {
        //         if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
        //             return true;
        //         }
        //     }
        //     return false;
        // }
        // if (checkMobile()) {
        //     //移动端
        //     //do something
        //     alert("移动端");
        // }
        // else {
        //     //pc端
        //     //do something
        //     alert("pc端");
        // }

            // let u = navigator.userAgent;
            // let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
            // let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
            // if(isAndroid){
            //     //这个是安卓操作系统
            //     alert("安卓操作系统");
            // }
            // if(isIOS){
            //   //这个是ios操作系统
            //   alert("ios操作系统");
            // }

            // window.location.href = "http://yth.bit-service.com:30997/ii-ui/export/file/download?isup=1&wjxh=50&wjbm=YS2020082400013&id=1005&ywbh=2020082400013";
            
            // let  allurl = "http://yth.bit-service.com:30997/ii-ui/export/file/download?isup=1&wjxh=50&wjbm=YS2020082400013&id=1005&ywbh=2020082400013";
            // fetch(allurl ,{
            //   credentials: 'include',
            // }).then(res => res.blob().then(blob => {
            //   const a = document.createElement('a');
            //   const url = window.URL.createObjectURL(blob);
            //   let fname = 'download.pdf';
            //   a.href = url;
            //   a.download = url;
            //   a.setAttribute('download', fname);
            //   a.click();
            //   window.URL.revokeObjectURL(url);
            // }))
    },
    onFileSystemSuccess(fileSystem) {
      let _this = this;
      let entry = "";
      let platform = device.platform.toLowerCase();
      if (platform === "android") {
        entry = fileSystem;
      } else {
        entry = fileSystem.root;
      }
      entry.getDirectory(
        "Cordova",
        {
          create: true,
          exclusive: false,
        },
        _this.onGetDirectorySuccess,
        _this.onGetDirectoryFail
      );
    },
    onGetDirectorySuccess(dir) {
      let _this = this;
      this.cdr = dir;
      dir.getFile(
        _this.fileName,
        {
          create: true,
          exclusive: false,
        },
        _this.downloadFile,
        _this.errorHandler
      );
    },
    downloadFile(fileEntry) {
      this.$toast("正在下载...");
      let fileTransfer = new FileTransfer();
      let _this = this;
      fileTransfer.download(
        encodeURI(
          "http://bdc.mylyg.cn/ii-ui/export/file/download?isup=1&wjxh=50&wjbm=2020081200004&id=1057&ywbh=2020081200004"
        ), //uri网络下载路径
        fileEntry.toURL(), //文件本地存储路径
        function (entry) {
          _this.$toast("下载成功");
        },
        function (error) {
          _this.$toast("下载失败");
        },
        false,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("CFA0")}`,
          },
        }
      );
    },

    //角色菜单
    async rolesData(e) {
      if (e.dwinfo !== undefined) {
        if (e.dwinfo.dwlb === "住建/房管" || e.dwinfo.dwlb === "资规局") {
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res);
              res.forEach((item, i) => {
                //交易系统的菜单，有父级直接跳转配置的父级路由，不再进入filecard界面。
                if (item.xtmc === "交易") {
                  this.typeArray.push({
                    name: item.llywmc,
                    fn: () => {
                      this.$bit.router.push(item.hddyymxh, true);
                    },
                    show: true,
                    src: (function () {
                      try {
                        return require(`../../assets/zjfg1/${item.llywmc
                          .replace(new RegExp(/(：)/g), "")
                          .replace("|", "")
                          .replace("+", "")
                          .replace("/", "")}.svg`);
                      } catch (e) {
                        return require("../../assets/icon.png");
                      }
                    })(),
                  });
                } else {
                  //公共资源的菜单，按拥有的子级菜单个数，在首页直接展示子菜单并跳转，也不再进入filecard界面
                  for (let sunItem of item.children) {
                    this.typeArray.push({
                      name: sunItem.llywmc + sunItem.hdmc, //业务名称+步骤
                      fn: () => {
                        this.$bit.router.push(sunItem.hddyymxh, true);
                      },
                      show: true,
                      src: require("../../assets/icon.png"),
                    });
                  }
                }
              });
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              this.expanArray = spellRow(this.expanArray);
              // this.inite();
            });
        } else if (e.dwinfo.dwlb === "开发企业") {
          //开发企业
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray);
              this.typeArray.forEach((item, i) => {
                if (item.name === "卖抵期房") {
                  this.newarr = this.typeArray.splice(i, 1);
                }
              });
              this.typeArray.unshift(this.newarr[0]);
              //去除重复名称
              this.typeArray = deleteName(this.typeArray);
              //临时显示图标
              let menuarr = [
                "卖抵期房",
                "预售许可新建",
                "卖期房",
                "卖抵现房",
                "卖现房",
                "现售许可新建",
                "首次登记",
                "在建工程抵押",
              ];
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              this.expanArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).expanArray;
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              this.expanArray = spellRow(this.expanArray);
              //this.inite();
            });
        } else if (e.dwinfo.dwlb === "银行") {
          //银行
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray);
              //去除重复名称
              this.typeArray = deleteName(this.typeArray);
              //临时显示图标
              let menuarr = [
                "现房抵押",
                "存量房抵押",
                "存量房最高额抵押",
                "在建工程抵押",
              ];
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              this.expanArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).expanArray;
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              this.expanArray = spellRow(this.expanArray);
              //this.inite();
            });
        } else if (e.dwinfo.dwlb === "法院") {
          //法院
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray);
              //去除重复名称
              this.typeArray = deleteName(this.typeArray);
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              // this.typeArray = spellRow(this.typeArray);
              this.inite();
            });
        } else if (e.dwinfo.dwlb === "经纪企业") {
          //经纪企业
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = userRouter(res, e.grlb, this.typeArray);
              //去除重复名称
              this.typeArray = deleteName(this.typeArray);
              //临时添加
              let menuarr = [
                "转出抵存量房",
                "转出存量房",
                "存量房抵押",
                "现房抵押",
              ];
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              this.expanArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).expanArray;
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              this.expanArray = spellRow(this.expanArray);
              //this.inite();
            });
        } else if (e.dwinfo.dwlb === "体验师") {
          //体验师
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter1(res, e.dwinfo.dwlb, this.typeArray);
              // //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              // //临时显示图标
              let menuarr = [
                "卖抵期房",
                "买抵期房",
                "卖期房",
                "买期房",
                "卖抵现房",
                "买抵现房",
                "卖现房",
                "买现房",
                "转出抵存量房",
                "转入抵存量房",
                "转出存量房",
                "转入存量房",
              ];
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              this.expanArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).expanArray;
              // //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              this.expanArray = spellRow(this.expanArray);
              //this.inite();
            });
        } else {
          //其它
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = menuRouter2(res, this.typeArray);
              //去除重复名称
              this.typeArray = deleteName(this.typeArray);
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              this.expanArray = spellRow(this.expanArray);
              //this.inite();
            });
        }
      } else {
        //消费者
        await this.$http
          .post("/qx/tree/getGrantMenus", {
            xtmc: this.$xtmc,
          })
          .then((res) => {
            console.log(res);
            //菜单+路由
            this.typeArray = userRouter(res, e.grlb, this.typeArray);
            //去除重复名称
            this.typeArray = deleteName(this.typeArray);
            //临时添加
            let menuarr = [
              "转出抵存量房",
              "转出存量房",
              "存量房抵押",
              "现房抵押",
            ];
            this.typeArray = showMenu(
              menuarr,
              this.typeArray,
              this.expanArray
            ).typeArray;
            this.expanArray = showMenu(
              menuarr,
              this.typeArray,
              this.expanArray
            ).expanArray;
            //中文拼音排序
            this.typeArray = spellRow(this.typeArray);
            this.expanArray = spellRow(this.expanArray);
            //this.inite();
          });
      }
    },
    async useInitFn() {
      /* await this.$http.get('/businesszy/getGrxxBytoken').then(res => {
						console.log('getGrInfoBytoken', res);
						this.isdwadmin=res.isadmin;
						this.isfrdb=res.isfrdb;
						this.dwxh=res.dwxh;
					}) */
      let res = JSON.parse(localStorage.getItem("_userinfo"));
      await this.rolesData(res);
      if (res.dwinfo !== undefined) {
        if (res.dwinfo.dwlb !== "住建/房管") {
          this.listshow = true;
        } else {
          //住建/房管时，显示交易类查询图标
          if (res.dwinfo.dwlb === "住建/房管") {
            this.showTransactionQuery = true;
          }
          this.listshow = false;
        }
      }
    },
    inite() {
      //加载多少图标 然后换行到扩展面板
      this.expanArray = [];
      this.initeTypeArray = [];
      this.expanArray = expandArr(
        this.typeArray,
        this.expanArray,
        this.initeTypeArray
      ).expanArray;
      this.initeTypeArray = expandArr(
        this.typeArray,
        this.expanArray,
        this.initeTypeArray
      ).initeTypeArray;
    },
    mylist() {
      this.$router.push("list");
    },

    //交易类业务查询
    transactionQuerylist() {
      this.$router.push("/ctt/yw/pubyw/queryList");
    },

    /**
     * 单位的相关操作
     */
    orgDeal(ywdl, ywxh) {
      if (ywdl == 6528) {
        //单位变更
        this.$router.push(
          `/ctt/res/dw/change?ywdl=${ywdl}&ywxh=${ywxh}&dwxh=${this.dwxh}`
        );
      } else if (ywdl == 6523) {
        //单位注销
        this.$router.push(
          `/ctt/res/dw/cancel?ywdl=${ywdl}&ywxh=${ywxh}&dwxh=${this.dwxh}`
        );
      }
    },
    //有目标页跳转目标页
    async topathFn() {
      let _topath_ = await this.$bit.storage.getItem("_topath");
      await this.$bit.storage.removeItem("_topath");
      //console.log('获取跳转目标:', decodeURIComponent(_topath_));
      if (_topath_ && _topath_ != null && _topath_ != "null") {
        await this.$bit.router.push(decodeURIComponent(_topath_));
      }
    },
    //切换体验师
    async loginFn(logData) {
      await this.$loading.show();
      let tempSelectList = this.$bit.storage.getItem("tempSelectList");
      await this.$http
        .post("/sys/login/login", logData, { bitload: false })
        .then(async (res1) => {
          await this.$bit.storage.clear();
          await this.$bit.storage.setItem("isLogin", true);
          await this.$bit.storage.setItem("isToken", res1);
          if (tempSelectList) {
            await this.$bit.storage.setItem("tempSelectList", tempSelectList);
          }
          await this.$store.commit("isLogin", true);
          await this.$store.commit("isToken", res1);
          let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async (res) => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              //存到vuex
              await this.$store.commit("userInfo/set", res);
              await this.$loading.hide();
              await this.$message.success("账号切换成功!");
              window.location.reload();
            });
          }, 1000);
        })
        .catch(async (err) => {
          await this.$loading.hide();
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          if (tempSelectList) {
            await this.$bit.storage.setItem("tempSelectList", tempSelectList);
          }
          await this.$confirm("账号切换失败,请重新登录!", [
            {
              text: "知道了",
              onPress: async () => {
                if (window.baseConfig.versionType == "必特思维") {
                  await this.$router.replace("/login");
                }
              },
            },
          ]);
        });
    },
  },
};
</script>
<style lang="scss" scoped>
// .icon-text {
//   overflow: hidden; /*自动隐藏文字*/
//   text-overflow: ellipsis; /*文字隐藏后添加省略号*/
//   white-space: nowrap; /*强制不换行*/
//   width: 100%;
//   display: inline-block;
//   font-size: 14px;
// }
.expan {
  .v-expansion-panel-content__wrap {
    padding-right: 12px;
    padding-left: 12px;
  }
}
.wrap {
  .col {
    padding: 0;
  }
}
</style>
