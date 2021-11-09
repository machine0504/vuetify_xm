<template>
  <v-container fluid style="padding:0">
		<v-row no-gutters>
      <v-col cols="12">
        <v-form>
          <v-img v-if="isYancheng" @click="test" src="../../assets/bannerYanCheng7.png" width="100%" :height="height"></v-img>
          <v-img v-else @click="test" src="../../assets/banner.png" width="100%" :height="height"></v-img>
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
            <!-- 交房即办证 -->
            <template v-if="versionType.indexOf('铜陵')!=-1&&$bit.isStaffFn()=='是'">
							<v-col
							  :cols="cols"
							  align="center"
							  justify="center"
							  md="2"
							  v-if="xfApply"
							  @click="jfjbzFn('17709')"
							>
							  <v-img
							    width="40"
							    height="40"
							    src="../../assets/iconYanCheng.png"
							    lazy-src="../../assets/loading.gif"
							  ></v-img>
							  <span class="icon-text">预购商品房预告预抵转商品房所有权抵押权登记</span>
							</v-col>
						</template>
						<template v-else-if="versionType.indexOf('盐城')==-1">
							<v-col
							  :cols="cols"
							  align="center"
							  justify="center"
							  md="2"
							  v-if="xfApply"
							  @click="jfjbzFn('17709')"
							>
							  <v-img
							    width="40"
							    height="40"
							    src="../../assets/iconYanCheng.png"
							    lazy-src="../../assets/loading.gif"
							  ></v-img>
							  <span class="icon-text">交房即发证(贷款)</span>
							</v-col>
						</template>
            <!-- 交房即办证 -->
						<template v-if="versionType.indexOf('铜陵')!=-1&&$bit.isStaffFn()=='是'">
							<v-col
							  :cols="cols"
							  align="center"
							  justify="center"
							  md="2"
							  v-if="xfApply"
							  @click="jfjbzFn('15951')"
							>
							  <v-img
							    width="40"
							    height="40"
							    src="../../assets/iconYanCheng.png"
							    lazy-src="../../assets/loading.gif"
							  ></v-img>
							  <span class="icon-text">新购商品房办证(已预告)</span>
							</v-col>
						</template>
						<template v-else-if="versionType.indexOf('盐城')==-1">
							<v-col
							  :cols="cols"
							  align="center"
							  justify="center"
							  md="2"
							  v-if="xfApply"
							  @click="jfjbzFn('15951')"
							>
							  <v-img
							    width="40"
							    height="40"
							    src="../../assets/iconYanCheng.png"
							    lazy-src="../../assets/loading.gif"
							  ></v-img>
							  <span class="icon-text">交房即发证(全款)</span>
							</v-col>
						</template>
            <template>
							<v-col
							  :cols="cols"
							  align="center"
							  justify="center"
							  md="2"
							  v-if="gjjtq"
                @click="ycGjj"
							>
							  <v-img
							    width="40"
							    height="40"
							    src="../../assets/iconYanCheng.png"
							    lazy-src="../../assets/loading.gif"
							  ></v-img>
							  <span class="icon-text">公积金提取</span>
							</v-col>
						</template>
            <!-- 拆迁安置房办证 -->
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="lygcqaz"
              @click="()=>{$router.push('/list_xf?ywxh=15951&ywxlxh=18297')}"
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/iconYanCheng.png"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">拆迁安置房办证</span>
            </v-col>
            <!-- 查询图标 -->
						<template v-if="$bitconfig.showES()">
							<v-col
							  :cols="cols"
							  align="center"
							  justify="center"
							  md="2"
							  v-if="listshow"
							  @click="eslist"
							>
							  <v-img
							    width="40"
							    height="40"
							    src="../../assets/worklist.svg"
							    lazy-src="../../assets/loading.gif"
							  ></v-img>
							  <span class="icon-text banjian">{{versionType.indexOf('盐城')!=-1?'办件进度查询':'办件查询'}}</span>
							</v-col>
						</template>
						<template v-else>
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
							  <span class="icon-text banjian">{{versionType.indexOf('盐城')!=-1?'办件进度查询':'办件查询'}}</span>
							</v-col>
						</template>
           
			<v-col
			  :cols="cols"
			  align="center"
			  justify="center"
			  md="2"
			  v-if="listshow && grInfo.dwinfo && grInfo.dwinfo.dwlb=='开发企业'&&versionType.indexOf('重庆')==-1"
			  @click="myyslist"
			>
			  <v-img
			    width="40"
			    height="40"
			    src="../../assets/worklist.svg"
			    lazy-src="../../assets/loading.gif"
			  ></v-img>
			  <span class="icon-text">{{versionType.indexOf('重庆')!=-1?'销售计划反馈':'预售许可反馈'}}</span>
			</v-col>
            <!-- 住建房管的交易类查询图标 -->
            <!-- <v-col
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
              <span class="icon-text">查询1</span>
            </v-col> -->
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow&&versionType.indexOf('北海')==-1"
              @click=" () => { $router.push('/jiaoKuan'); } "
            >
              <v-img
                width="40"
                height="40"
                src="../../assets/sendmoney.svg"
                lazy-src="../../assets/loading.gif"
              ></v-img>
              <span class="icon-text">收/付款</span>
            </v-col>
						<!-- <v-col
						  :cols="cols"
						  align="center"
						  justify="center"
						  md="2"
						  v-if="listshow&&grInfo.dwinfo&&grInfo.dwinfo.dwlb=='经纪企业'"
						  @click="clfzjrFn"
						>
						  <v-img
						    width="40"
						    height="40"
						    src="../../assets/sendmoney.svg"
						    lazy-src="../../assets/loading.gif"
						  ></v-img>
						  <span class="icon-text">存量房买卖(中介)</span>
						</v-col> -->
            <v-col
              :cols="cols"
              align="center"
              justify="center"
              md="2"
              v-if="listshow&&(wfqtest==='511022198203255536'||wfqtest==='510311199505042334'||wfqtest==='513021198907262174')"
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
    <!-- <v-row justify="center" v-if="expanArray.length > 0">
      <v-expansion-panels focusable>
        <v-expansion-panel v-for="(item, i) in 1" :key="i">
          <v-expansion-panel-header>展开更多选项</v-expansion-panel-header>
          <v-expansion-panel-content class="expan">
            <v-row> -->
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
              <!-- <v-col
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
    </v-row> -->

  </v-container>
</template>
<script>
/* eslint-disable */
import {
  menuRouter,
  menuRouter1,
  menuRouter2,
  menuRouter3,
  deleteName,
  spellRow,
  userRouter,
  showMenu,
  expandArr,
  indexdata,
  showMenu1,
  showMenu2,
  showMenu3,
  showMenu4,
  setting,
  menuSorting
} from "./func";
export default {
  components: {},
  data() {
    return {
			versionType:window.baseConfig.versionType,
      isYancheng: window.baseConfig.versionType.indexOf('盐城')!=-1,
      isChongQing: window.baseConfig.versionType.indexOf('重庆')!=-1,
			grInfo: {},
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
      //当前单位审核状态
      shzt:"",
      //
      versionType: window.baseConfig.versionType,
      //交房即发证
      xfApply:false,
      //连云港拆迁安置
      lygcqaz:false,
      //盐城公积金提取
      gjjtq:false,
      cordova:""
    };
  },
  async created() {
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
					this.grInfo = res;
          await this.topathFn();
          await this.useInitFn();
          await this.confirmFunc();
        })
        .catch((err) => {});
    }
     else {
      if (window.baseConfig.versionType == "体验区") {
        this.$bit.storage.clear();
        this.$bit.session.clear();
        this.$bit.router.replace("/login");
      } else {
        this.$bit.storage.clear();
        this.$bit.session.clear();
        if (this.$bit.storage.getItem("_fromLogin")) {
          this.$bit.router.replace(
            `${this.$bit.storage.getItem("_fromLogin")}`
          );
        }
      }
    }
    if(localStorage.getItem("_userinfo")){
      this.wfqtest = JSON.parse(localStorage.getItem("_userinfo")).zjhm;
      let dqjs=JSON.parse(localStorage.getItem('_userinfo')).dwinfo?JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('有房家庭')!==-1
      ?'购房家庭和有房家庭':JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('有房单位')!==-1
      ?'购房企业和有房企业':JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('住建/房管')!==-1
      ?'住建/房管局-'+JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch:JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb.indexOf('权籍调查企业')!==-1
      ?'权调企业-'+JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch:JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb+'-'+JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwqch:'游客'
      let dqgr=JSON.parse(localStorage.getItem('_userinfo')).grqch
      this.$emit('dqdata',dqjs,dqgr)
      //马鞍山没有交房即办证 20210703 张永胜
      if(this.versionType.indexOf('马鞍山')!=-1||this.versionType.indexOf('重庆')!=-1){
        this.xfApply=false
      }else{
        this.xfApply=true
      }
      if(JSON.parse(localStorage.getItem('_userinfo')).dwinfo&&JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb==='有房家庭'&&this.versionType.indexOf('连云港')!=-1){
        this.lygcqaz=true
      }
      else{
        this.lygcqaz=false
      }
      if(this.versionType.indexOf('盐城')!=-1&&this.$bit.deviceType == "Mobile"&&JSON.parse(localStorage.getItem('_userinfo')).dwinfo.dwlb==='有房家庭'){
        this.cordova=window.cordova
        if(!this.cordova){
          this.gjjtq=true
        }
      }
    }
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    //!!!created 不要添加任何代码!!!
    //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  },
  async mounted() {
    // if (this.$route.params.firstlogin && +this.$route.params.firstlogin == 1) {
    //   delete this.$route.params.firstlogin;
    //   this.$confirm("是否需要查看您的房屋信息?", [
    //     { text: "否" },
    //     {
    //       text: "是",
    //       onPress: () => {
    //         this.$router.push({
    //           path:"/user/myhouses"
    //         });
    //       },
    //     },
    //   ]);
    // }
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
    confirmFunc(){
      //弹出 提醒用户去查看房屋
      if(JSON.parse(localStorage.getItem('_userinfo')).dqdwlb.indexOf('有房家庭')!=-1&&(this.versionType.indexOf('重庆')==-1||this.versionType.indexOf('铜陵')==-1)){
        if(sessionStorage.getItem('confrimHouse')!='1'||sessionStorage.getItem('confrimHouse')==null){
          sessionStorage.setItem('confrimHouse','1')
          this.$confirm("是否需要查看您的房屋信息?", [
            { text: "否" },
            {
              text: "是",
              onPress: () => {
                this.$router.push({
                  path:"/user/myhouses"
                });
              },
            },
          ]);
        }
      }
    },
    async test() {
      // let token = this.$bit.storage.getItem("isToken");
      // console.log(token);
      // let url = "http://dzswj.shaanxi.chinatax.gov.cn:8002/app/redirect.do?FxAppId=6a996d4f6bf841908956da18640fa1c3&redirectUrl=http%3A%2F%2Fdzswj.shaanxi.chinatax.gov.cn%3A8002%2Fstatic%2Fpages%2Fsxgs%2Ffcjysb.html%3Fgdslxdm%3D1%26zwbz%3DY" + "&token=" + token;
      // this.$bit.router.push('/goThreePage',{payUrl: url});


      // window.bitPlugins.bitKyc({
      //   grqch: "黄祖江",//姓名
      //   zjhm: "510121199602046718"//身份证号
      // }).then(res=>{
      //   alert("res")
      //   alert(JSON.stringify(res))
      // }).catch(err=>{
      //   alert("err")
      //   alert(err)
      //   // this.$message.error(res);
      // })
      // sc.share(
      //   {
      //     image: 'http://yth.bit-service.com:30780/ii-ui/common/QRCode?content=http%3A%2F%2Fyth.bit-service.com%3A30988%2Fdownload%2Fhtml%2Findex.html%3Fscheme_param%3Dbitscan%252Fvalidatecode%253Fywbh%253D2020090200001%2526ywxh%253D15911%2526autofill%253Djd_dyq',
      //     title: 'title111',
      //     content: 'content222',
      //     shareUrl: 'http://yth.bit-service.com:30780/ii-ui/common/QRCode?content=http%3A%2F%2Fyth.bit-service.com%3A30988%2Fdownload%2Fhtml%2Findex.html%3Fscheme_param%3Dbitscan%252Fvalidatecode%253Fywbh%253D2020090200001%2526ywxh%253D15911%2526autofill%253Djd_dyq'
      //   },
      //   function(res) {
      //     if (res.code === 0) {
      //       // 成功
      //     } else {
      //       // 失败
      //     }
      //   }
      // );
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
      await this.$http.get("/v1/user/getDqdwlbByGrxh").then((res) => {
        this.shzt=res[0].zt
    });
      if (e.dwinfo !== undefined) {
        if (e.dwinfo.dwlb === "住建/房管"||e.dwinfo.dwlb === "行政审批局") {
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res);
              this.typeArray = menuRouter3(res, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              this.typeArray = showMenu1(this.typeArray)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              // this.expanArray = spellRow(this.expanArray);
              //菜单名称修改
              this.typeArray=setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              arrdata=spellRow(arrdata)
              let homedata=indexdata().zj
              arrdata.forEach((v) => {
                if (
                  v.name.indexOf("测绘成果备案新建")!==-1||
                  v.name.indexOf("测绘成果备案注销")!==-1 
                ) {
                  homedata[0].data.push(v);
                } else if (
                  v.name.indexOf("预售许可新建")!==-1||
                  v.name.indexOf("预售许可注销")!==-1
                ) {
                  homedata[1].data[0].data.push(v);
                } else if(
                  v.name.indexOf("现售许可新建")!==-1||
                  v.name.indexOf("现售许可注销")!==-1 
                ){
                  homedata[1].data[1].data.push(v);
                }
                 else if(
                  (v.name.indexOf("期房买卖")!==-1&&v.name.indexOf("期房买卖抵")===-1)||
                  v.name.indexOf("期房开发企业更名")!==-1||
                  v.name.indexOf("期房开发企业更物")!==-1||
                  v.name.indexOf("期房开发企业更内容")!==-1
                ){
                  homedata[2].data[0].data.push(v);
                }
                  else if(
                  (v.name.indexOf("现房买卖")!==-1&&v.name.indexOf("现房买卖抵")===-1)||
                  v.name.indexOf("现房开发企业更名")!==-1||
                  v.name.indexOf("现房开发企业更物")!==-1||
                  v.name.indexOf("现房开发企业更内容")!==-1
                ){
                  homedata[2].data[1].data.push(v);
                }
                  else if(
                  v.name.indexOf("存量房转移")!==-1||
                  v.name.indexOf("存量房主更名")!==-1||
                  v.name.indexOf("存量房主更物")!==-1||
                  v.name.indexOf("存量房主更内容")!==-1
                ){
                  homedata[2].data[2].data.push(v);
                }
                else if(
                  v.name.indexOf("期房买卖抵")!==-1||
                  v.name.indexOf("期房解抵买卖")!==-1||
                  v.name.indexOf("期房解抵买卖抵")!==-1
                ) {
                  homedata[3].data[0].data.push(v);
                }
                  else if(

                  v.name.indexOf("现房买卖抵")!==-1||
                  v.name.indexOf("现房解抵买卖")!==-1||
                  v.name.indexOf("现房解抵买卖抵")!==-1
                ) {
                  homedata[3].data[1].data.push(v);
                }
                  else if(
                  v.name.indexOf("存量房买卖抵")!==-1||
                  v.name.indexOf("存量房解抵买卖")!==-1||
                  v.name.indexOf("存量房解抵买卖抵")!==-1
                ) {
                  homedata[3].data[2].data.push(v);
                }
                else if(
                  v.name.indexOf("在建工程抵押")!==-1||
                  v.name.indexOf("在建工程最高额抵押")!==-1||
                  v.name.indexOf("期房按揭")!==-1||
                  v.name.indexOf("期房银行更名")!==-1||
                  v.name.indexOf("期房银行更内容")!==-1
                ){
                  homedata[4].data[0].data.push(v);
                }
                else if(
                  v.name.indexOf("现房抵押")!==-1||
                  v.name.indexOf("现房最高额抵押")!==-1||
                  v.name.indexOf("现房银行更名")!==-1||
                  v.name.indexOf("现房银行更内容")!==-1
                ){
                  homedata[4].data[1].data.push(v);
                }
                else if(
                  v.name.indexOf("存量房抵押")!==-1||
                  v.name.indexOf("存量房最高额抵押")!==-1||
                  v.name.indexOf("存量房银行更名")!==-1||
                  v.name.indexOf("存量房银行更内容")!==-1
                ){
                  homedata[4].data[2].data.push(v);
                }
                else if(
                  v.name.indexOf("期房租赁")!==-1||
                  v.name.indexOf("期房出租人更名")!==-1||
                  v.name.indexOf("期房出租人更内容")!==-1
                ){
                  homedata[5].data[0].data.push(v);
                }
                else if(
                  v.name.indexOf("现房租赁")!==-1||
                  v.name.indexOf("现房出租人更名")!==-1||
                  v.name.indexOf("现房出租人更内容")!==-1
                ){
                  homedata[5].data[1].data.push(v);
                }
                else if(
                  v.name.indexOf("存量房租赁")!==-1||
                  v.name.indexOf("存量房出租人更名")!==-1||
                  v.name.indexOf("存量房出租人更内容")!==-1
                ){
                  homedata[5].data[2].data.push(v);
                }
                else if(
                  v.name.indexOf("期房限制备案新建")!==-1||
                  v.name.indexOf("期房限制备案注销")!==-1
                ){
                  homedata[6].data[0].data.push(v);
                }
                else if(v.name.indexOf('填写')!==-1){
                  homedata[7].data.push(v);
                }
                //预售方案审核应放在其它里面
                else if(v.name.indexOf('审核')!==-1&&v.name.indexOf('预售方案')==-1){
                  homedata[8].data.push(v);
                }
                else if(v.name.indexOf('反馈')!==-1){
                  homedata[9].data.push(v);
                }
                else{
                  if(this.versionType.indexOf('重庆')!=-1){
                    if (
                      v.name.indexOf("销售计划新建")!==-1||
                      v.name.indexOf("销售计划注销")!==-1
                    ) {
                      homedata[1].data[0].data.push(v);
                    } else{
                      homedata[10].data.push(v);
                    }
                  }else{
                    homedata[10].data.push(v);
                  }
                }
              });
              let testdata=[]
              homedata.forEach(v=>{
                console.log(v)
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              //2021/09/14 重庆用户让将住建菜单只保留其他
              if(this.isChongQing){
                let chongqingarr = []
                  testdata.forEach(item=>{
                    if(item.name =='其它') {
                      chongqingarr.push(item)
                    }
                  })
                testdata = chongqingarr
              }
              this.$emit("homedata", testdata);
              // this.inite();
            });
        } 
        else if(e.dwinfo.dwlb==='资规局'){
            await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              console.log(res);
              this.typeArray = menuRouter3(res, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              this.typeArray = showMenu2(this.typeArray)
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              // this.expanArray = spellRow(this.expanArray);
              //菜单名称修改
              this.typeArray=setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              arrdata=spellRow(arrdata)
              let homedata=indexdata().zg
              console.log(homedata)
              arrdata.forEach((v) => {
                if (
                  v.name.indexOf("权调成果备案新建")!==-1||
                  v.name.indexOf("权调成果备案注销")!==-1 
                ) {
                  homedata[0].data.push(v);
                } else if (
                  v.name.indexOf("首次登记")!==-1||
                  v.name.indexOf("注销登记")!==-1
                ) {
                  homedata[1].data[0].data.push(v);
                }
                 else if(
                  (v.name.indexOf("期房买卖")!==-1&&v.name.indexOf("期房买卖抵")===-1)||
                  v.name.indexOf("期房开发企业更名")!==-1||
                  v.name.indexOf("期房开发企业更物")!==-1||
                  v.name.indexOf("期房开发企业更内容")!==-1
                ){
                  homedata[2].data[0].data.push(v);
                }
                else if(
                  (v.name.indexOf("现房买卖")!==-1&&v.name.indexOf("现房买卖抵")===-1)||
                  v.name.indexOf("现房开发企业更名")!==-1||
                  v.name.indexOf("现房开发企业更物")!==-1||
                  v.name.indexOf("现房开发企业更内容")!==-1
                ){
                  homedata[2].data[1].data.push(v);
                }
                else if(
                  v.name.indexOf("存量房转移")!==-1||
                  v.name.indexOf("存量房主更名")!==-1||
                  v.name.indexOf("存量房主更物")!==-1||
                  v.name.indexOf("存量房主更内容")!==-1
                ){
                  homedata[2].data[2].data.push(v);
                }
                else if(
                  v.name.indexOf("期房买卖抵")!==-1||
                  v.name.indexOf("期房解抵买卖")!==-1||
                  v.name.indexOf("期房解抵买卖抵")!==-1
                ) {
                  homedata[3].data[0].data.push(v);
                }
                else if(
                  v.name.indexOf("现房买卖抵")!==-1||
                  v.name.indexOf("现房解抵买卖")!==-1||
                  v.name.indexOf("现房解抵买卖抵")!==-1
                ) {
                  homedata[3].data[1].data.push(v);
                }
                else if(
                  v.name.indexOf("存量房买卖抵")!==-1||
                  v.name.indexOf("存量房解抵买卖")!==-1||
                  v.name.indexOf("存量房解抵买卖抵")!==-1
                ) {
                  homedata[3].data[2].data.push(v);
                }
                else if(
                  v.name.indexOf("在建工程抵押")!==-1||
                  v.name.indexOf("在建工程最高额抵押")!==-1||
                  v.name.indexOf("期房按揭")!==-1||
                  v.name.indexOf("期房银行更名")!==-1||
                  v.name.indexOf("期房银行更内容")!==-1
                ){
                  homedata[4].data[0].data.push(v);
                }
                else if(
                  v.name.indexOf("现房抵押")!==-1||
                  v.name.indexOf("现房最高额抵押")!==-1||
                  v.name.indexOf("现房银行更名")!==-1||
                  v.name.indexOf("现房银行更内容")!==-1
                ){
                  homedata[4].data[1].data.push(v);
                }
                else if(
                  v.name.indexOf("存量房抵押")!==-1||
                  v.name.indexOf("存量房最高额抵押")!==-1||
                  v.name.indexOf("存量房银行更名")!==-1||
                  v.name.indexOf("存量房银行更内容")!==-1
                ){
                  homedata[4].data[2].data.push(v);
                }
                else if(
                  v.name.indexOf("期房限制新建")!==-1||
                  v.name.indexOf("期房限制注销")!==-1
                ){
                  homedata[5].data[0].data.push(v);
                }
                else if(
                  v.name.indexOf("现房限制新建")!==-1||
                  v.name.indexOf("现房限制注销")!==-1
                ){
                  homedata[5].data[1].data.push(v);
                }
                else if(
                  v.name.indexOf("存量房限制新建")!==-1||
                  v.name.indexOf("存量房限制注销")!==-1
                ){
                  homedata[5].data[2].data.push(v);
                }
                else{
                  homedata[6].data.push(v);
                }
              });
              //console.log(homedata);
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              this.$emit("homedata", testdata);
              // this.inite();
            });
        }
        else if (e.dwinfo.dwlb === "开发企业") {
          //开发企业
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              console.log(res)
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              //临时显示图标
            let menuarr;
            if(this.versionType.indexOf('连云港')!==-1){
              //7.26 李祥要求开发企业只保留交房及办证
              menuarr = [
                "期房买卖抵(买卖)",
                "期房买卖",
                // "现房买卖",
                // "现房买卖抵(买卖)",
                "在建工程抵押",
                "文档新建-填写",
                "文档新建-审核"
              ];
            }else{
              //9.28 重庆开发企业按照李祥要求展示
              if(this.versionType.indexOf('重庆')!=-1){
                menuarr=[
                  "价格会商",
                  "进度勘察",
                  "项目管理",
                  "业务签章",
                  "预售方案",
                ]
              }else{
                menuarr = [
                  "期房买卖抵(买卖)",
                  "期房买卖",
                  "现房买卖",
                  "现房买卖抵(买卖)",
                  "在建工程抵押",
                  "文档新建-填写",
                  "文档新建-审核"
                ];
              }
            }
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              // this.expanArray = showMenu(
              //   menuarr,
              //   this.typeArray,
              //   this.expanArray
              // ).expanArray;
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              arrdata=spellRow(arrdata)
              if(this.versionType.indexOf('盐城')!=-1){
                // 盐城资金监管半路上车 8.20 
                arrdata.push({
                  fn:()=>{
                    this.$bit.router.push('/list_zjjg_blsc',true)
                  },
                  name:'商品房资金监管协议(半路上车)',
                  show:true
                })
              }
              let homedata=indexdata().kfqy
              //页面分组
                arrdata.forEach((v) => {
                  if (
                    v.name === "预售许可新建" ||
                    v.name === "预售许可注销" ||
                    v.name === "期房买卖" ||
                    v.name === "期房买卖抵(买卖)" ||
                    v.name === "期房开发企业更名" ||
                    v.name === "期房开发企业更物" ||
                    v.name === "期房开发企业更内容" ||
                    v.name === "在建工程抵押" ||
                    v.name === "期房租赁" ||
                    v.name === "期房解抵买卖" ||
                    v.name === "期房解抵买卖抵"||
                    v.name === "在建工程最高额抵押"||
                     v.name === "销售方案"
                  ) {
                    homedata[0].data.push(v);
                  } else if (
                    v.name === "现售许可新建" ||
                    v.name === "现售许可注销" ||
                    v.name === "现房买卖" ||
                    v.name === "现房买卖抵(买卖)" ||
                    v.name === "首次登记" ||
                    v.name === "注销登记" ||
                    v.name === "现房开发企业更名" ||
                    v.name === "现房开发企业更物" ||
                    v.name === "现房开发企业更内容" ||
                    v.name === "现房抵押" ||
                    v.name === "现房最高额抵押" ||
                    v.name === "现房租赁" ||
                    v.name === "现房解抵买卖" ||
                    v.name === "现房解抵买卖抵"
                  ) {
                    homedata[1].data.push(v);
                  }
                  else if(v.name.indexOf('填写')!==-1){
                    homedata[2].data.push(v);
                  }
                  else if(v.name.indexOf('审核')!==-1){
                    homedata[3].data.push(v);
                  }
                  else if(v.name.indexOf('反馈')!==-1){
                    homedata[4].data.push(v);
                  }
                  else{
                    if(this.versionType.indexOf('重庆')!=-1){
                      if(v.name === "销售计划新建" ||v.name === "销售计划注销" ){
                        homedata[0].data.push(v);
                      }else{
                        homedata[5].data.push(v);
                      }
                    }else{
                      homedata[5].data.push(v);
                    }
                  }
                });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(homedata);
              //2021/09/14 重庆用户让将开发企业菜单只保留其他
              if(this.isChongQing){
                let chongqingarr = []
                  testdata.forEach(item=>{
                    if(item.name =='其它') {
                      chongqingarr.push(item)
                    }
                  })
                testdata = chongqingarr
              }

              this.$emit("homedata", testdata);
              //this.inite();
            });
        } 
        else if (e.dwinfo.dwlb === "银行") {
          //银行
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              //临时显示图标
              let menuarr = [
                "期房按揭",
                "期房买卖抵(买卖)",
                "存量房抵押",
                "存量房买卖抵(买卖)",
                "在建工程抵押",
                "文档新建-填写",
                "文档新建-审核"
              ];
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              // this.expanArray = showMenu(
              //   menuarr,
              //   this.typeArray,
              //   this.expanArray
              // ).expanArray;
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              // this.expanArray = spellRow(this.expanArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              arrdata=spellRow(arrdata)
              let homedata=indexdata().yh
              arrdata.forEach((v) => {
                if (
                  v.name === "在建工程抵押" ||
                  v.name === "期房按揭" ||
                  v.name === "期房银行更名" ||
                  v.name === "期房银行更内容" ||
                  v.name === "期房买卖抵(买卖)" ||
                  v.name === "期房解抵买卖" ||
                  v.name === "期房解抵买卖抵" ||
                  v.name === "在建工程最高额抵押" 
                ) {
                  homedata[0].data.push(v);
                } else if (
                  v.name === "现房抵押" ||
                  v.name === "现房银行更名" ||
                  v.name === "现房银行更内容" ||
                  v.name === "现房买卖抵(买卖)" ||
                  v.name === "现房解抵买卖" ||
                  v.name === "现房解抵买卖抵" ||
                  v.name === "现房最高额抵押" 
                ) {
                  homedata[1].data.push(v);
                } else if(
                  //v.name === "存量房最高额抵押"||
                  v.name === "存量房抵押" ||
                  v.name === "存量房银行更名" ||
                  v.name === "存量房银行更内容" ||
                  v.name === "存量房买卖抵(买卖)" ||
                  v.name === "存量房解抵买卖" ||
                  v.name === "存量房解抵买卖抵" ||
                  v.name === "存量房最高额抵押" 
                ){
                  homedata[2].data.push(v);
                }
                else {
                  homedata[3].data.push(v);
                }
              });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(testdata);
              this.$emit("homedata", testdata);
              //this.inite();
            });
        }
        else if (e.dwinfo.dwlb === "权籍调查企业") {
          //银行
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              this.typeArray = showMenu3(this.typeArray)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              arrdata=spellRow(arrdata)
              let homedata=indexdata().qjdc
              arrdata.forEach((v) => {
                homedata[0].data.push(v)
              });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(testdata);
              this.$emit("homedata", testdata);
            });
        } 
        else if (e.dwinfo.dwlb === "测绘企业") {
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
              this.typeArray = showMenu4(this.typeArray)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              let arrdata=this.typeArray
              arrdata=spellRow(arrdata)
              let homedata=indexdata().ch
              arrdata.forEach((v) => {
                homedata[0].data.push(v)
              });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(testdata);
              this.$emit("homedata", testdata);
            });
        } 
        else if (e.dwinfo.dwlb === "法院") {
          //法院
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              //中文拼音排序
             let menuarr = [
                "首次登记",
                "注销登记"
              ];
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              // this.expanArray = showMenu(
              //   menuarr,
              //   this.typeArray,
              //   this.expanArray
              // ).expanArray;
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              // this.typeArray = spellRow(this.typeArray);
              arrdata=spellRow(arrdata)
              let homedata=indexdata().fkfqy
              arrdata.forEach((v) => {
                if (
                  v.name === "首次登记" ||
                  v.name === "注销登记" 
                ) {
                  homedata[0].data.push(v);
                }else {
                  homedata[1].data.push(v);
                }
              });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(testdata);
              this.$emit("homedata", testdata);
              //this.inite();
            });
        }
        else if (e.dwinfo.dwlb === "有房单位"||e.dwinfo.dwlb === "有房家庭") {
          //有房单位/有房家庭
        await this.$http.post("/qx/tree/getGrantMenus", {
            xtmc: this.$xtmc,
          }).then((res) => {
            //菜单+路由
            // this.typeArray = userRouter(res, e.grlb, this.typeArray);
            this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
            let arrdata=this.typeArray
            //临时添加
            let menuarr;
            if(this.versionType.indexOf('北海')!==-1){
              menuarr=["存量房转移（买卖）"]
            }
            else{
                menuarr= [
                "存量房买卖抵(买卖)",
                "存量房转移（买卖）",
                // "现房买卖抵(抵押)",
                "现房买卖抵(买卖)",
                "现房买卖",
                e.dwinfo.dwlb==='有房家庭'?"拆迁安置房办证":''
              ];
            }
            this.typeArray = showMenu(
              menuarr,
              this.typeArray,
              this.expanArray
            ).typeArray;
            //中文拼音排序
            this.typeArray = spellRow(this.typeArray);
            //菜单名称修改
            this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
            this.typeArray = menuSorting(this.typeArray)
            // this.typeArray=this.typeArray.slice(2,3)
            //连云港-将现房买卖移到现房买卖抵后面
            if(this.versionType.indexOf('连云港')!=-1){
                let newobj=null
                let newarr=[]
                this.typeArray.forEach(v=>{
                    if(v.name === '新购商品房办证(全款)'){
                        newobj=v
                    }else{
                      newarr.push(v)
                    }
                })
                newarr.push(newobj)
                this.typeArray=newarr
            }
            // this.expanArray = spellRow(this.expanArray);
            arrdata=spellRow(arrdata)
            console.log(13,arrdata)
            let homedata=indexdata().xfz
            //页面分组
            arrdata.forEach((v) => {
              if (
                v.name === "现房抵押" ||
                v.name === "新购商品房办证(全款)" ||
                v.name === "现房买卖抵(抵押)" ||
                v.name === "新购商品房办证(贷款)" ||
                v.name === "现房最高额抵押" 
              ) {
                homedata[0].data.push(v);
              } else if (
                v.name === "存量房抵押" ||
                v.name === "二手房买卖(买家全款)" ||
                v.name === "存量房主更名" ||
                v.name === "存量房主更物" ||
                v.name === "存量房主更内容" ||
                v.name === "二手房买卖(买家贷款)" ||
                v.name === "存量房解抵买卖" ||
                v.name === "存量房解抵买卖抵" ||
                v.name === "存量房最高额抵押"
              ) {
                homedata[1].data.push(v);
              } else {
                homedata[2].data.push(v);
              }
            });
            let testdata=[]
            homedata.forEach(v=>{
              if(v.data.length>0){
                testdata.push(v)
              }
            })
            this.$emit("homedata", testdata);
            //this.inite();
          });
        }
        else if (e.dwinfo.dwlb === "经纪企业") {
          //经纪企业
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = userRouter(res, e.grlb, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              //临时添加
              let menuarr;
            if(this.versionType.indexOf('北海')!==-1){
              menuarr=["存量房转移（买卖）"]
            }else{
              menuarr = [
                "期房买卖抵(买卖)",
                "期房买卖",
                "现房买卖",
                "现房买卖抵(买卖)",
                "存量房买卖抵(买卖)",
                "存量房转移（买卖）",
                "存量房抵押",
                "现房抵押",
              ];
            }
              this.typeArray = showMenu(
                menuarr,
                this.typeArray,
                this.expanArray
              ).typeArray;
              // this.expanArray = showMenu(
              //   menuarr,
              //   this.typeArray,
              //   this.expanArray
              // ).expanArray;
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              // this.expanArray = spellRow(this.expanArray);
              arrdata=spellRow(arrdata)
              let homedata=indexdata().fkfqy
              arrdata.forEach((v) => {
                if (
                  v.name === "首次登记" ||
                  v.name === "注销登记" 
                ) {
                  homedata[0].data.push(v);
                }else {
                  homedata[1].data.push(v);
                }
              });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(testdata);
              this.$emit("homedata", testdata);
              //this.inite();
            });
        } 
        else if (e.dwinfo.dwlb === "体验师") {
          //体验师
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              this.typeArray = menuRouter1(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
              let arrdata=this.typeArray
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
              // this.expanArray = showMenu(
              //   menuarr,
              //   this.typeArray,
              //   this.expanArray
              // ).expanArray;
              // //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              // this.expanArray = spellRow(this.expanArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              arrdata=spellRow(arrdata)
              let homedata=indexdata().fkfqy
              arrdata.forEach((v) => {
                if (
                  v.name === "首次登记" ||
                  v.name === "注销登记" 
                ) {
                  homedata[0].data.push(v);
                }else {
                  homedata[1].data.push(v);
                }
              });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(testdata);
              this.$emit("homedata", testdata);
              //this.inite();
            });
        } 
        else {
          //其它
          await this.$http
            .post("/qx/tree/getGrantMenus", {
              xtmc: this.$xtmc,
            })
            .then((res) => {
              //菜单+路由
              this.typeArray = menuRouter2(res, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
              // this.expanArray = spellRow(this.expanArray);
              //菜单名称修改
              this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //盐城菜单名称重排序
              this.typeArray = menuSorting(this.typeArray)
              arrdata=spellRow(arrdata)
              let homedata=indexdata().fkfqy
              arrdata.forEach((v) => {
                if (
                  v.name === "首次登记" ||
                  v.name === "注销登记" 
                ) {
                  homedata[0].data.push(v);
                }else {
                  homedata[1].data.push(v);
                }
              });
              let testdata=[]
              homedata.forEach(v=>{
                if(v.data.length>0){
                  testdata.push(v)
                }
              })
              console.log(testdata);
              this.$emit("homedata", testdata);
              // this.expanArray = spellRow(this.expanArray);
              //this.inite();
            });
        }
      }
        //游客
        else {
        await this.$http
          .post("/qx/tree/getGrantMenus", {
            xtmc: this.$xtmc,
          })
          .then((res) => {
            //菜单+路由
            this.typeArray = userRouter(res, e.grlb, this.typeArray);
            let arrdata=this.typeArray
            //去除重复名称
            // this.typeArray = deleteName(this.typeArray);
            //临时添加
            let menuarr = [
              "存量房买卖抵(买卖)",
              "存量房转移（买卖）",
              "存量房抵押",
            ];
            this.typeArray = showMenu(
              menuarr,
              this.typeArray,
              this.expanArray
            ).typeArray;
            // this.expanArray = showMenu(
            //   menuarr,
            //   this.typeArray,
            //   this.expanArray
            // ).expanArray;
            //中文拼音排序
            this.typeArray = spellRow(this.typeArray);
            this.expanArray = spellRow(this.expanArray);
            arrdata=spellRow(arrdata)
            let homedata=indexdata().xfz
            //页面分组
            arrdata.forEach((v) => {
              if (
                v.name === "现房抵押" ||
                v.name === "存量房抵押" 
              ) {
                homedata[0].data.push(v);
              } else if (
                v.name === "存量房转移（买卖）" ||
                v.name === "存量房主更名" ||
                v.name === "存量房主更物" ||
                v.name === "存量房主更内容" ||
                v.name === "存量房买卖抵(买卖)" ||
                v.name === "存量房解抵买卖" ||
                v.name === "存量房解抵买卖抵" ||
                v.name === "存量房最高额抵押"
              ) {
                homedata[1].data.push(v);
              } else {
                homedata[2].data.push(v);
              }
            });
            let testdata=[]
            homedata.forEach(v=>{
              if(v.data.length>0){
                testdata.push(v)
              }
            })
            console.log(homedata);
            this.$emit("homedata", testdata);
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
          if(window.baseConfig.versionType.indexOf('北海')==-1){
              this.listshow = false;
          }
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
			this.$router.push("list_lsjl");
    },
		eslist(){
			this.$router.push("list_history");
		},
    myyslist() {
      this.$router.push("list_yslsjl");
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
        let grInfo = JSON.parse(this.$bit.storage.getItem("_userinfo"));
        // 扫码人脸识别
        if (this.$bit.deviceType == "Mobile") {
          await window.bitPlugins
            .bitKyc({ grqch: grInfo.grqch, zjhm: grInfo.zjhm })
            .then(async (res2) => {
              if (res2.msg == "活体核验成功") {
                await this.$bit.router.push(decodeURIComponent(_topath_));
              } else {
                this.$message.error(res2.msg);
              }
            })
            .catch((err) => {});
        } else {
          await this.$bit.router.push(decodeURIComponent(_topath_));
        }
      }
    },
    //切换体验师
    async loginFn(logData) {
      await this.$loading.show();
      await this.$http
        .post("/sys/login/login", logData, { bitload: false })
        .then(async (res1) => {
          await this.$bit.storage.clear();
          await this.$bit.storage.setItem("isLogin", true);
          await this.$bit.storage.setItem("isToken", res1);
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
          await this.$confirm("账号切换失败,请重新登录!.014MDX", [
            {
              text: "知道了",
              onPress: async () => {
                if (window.baseConfig.versionType == "体验区") {
                  await this.$router.replace("/login");
                }
              },
            },
          ]);
        });
    },
		//存量房中介 15991
		async clfzjrFn(){
			let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			let shareConfig={
				config3: `请分享二维码给卖方授权`
			}
			
			this.$bit.shareCodeFn(shareConfig, '/validatecode_zjr_yd', `tokenInfo=${this.$bit.storage.getItem('isToken')}&ywxh=15991`);
			
			// this.$bit.router.push('/validatecode_zjr_yd',{
			// 	tokenInfo:'V1rNfWNkBwaXodVwLgGiQJvy7FezW7sSlTLYfx2q6FTrxCQCV8ehod_3Fnx1jeIF',
			// 	ywxh:'15991'
			// })
			
			// this.$bit.router.push('/validatecode_zjr_jd',{
			// 	tokenInfo:'V1rNfWNkBwaXodVwLgGiQJvy7FezW7sSlTLYfx2q6FTrxCQCV8ehod_3Fnx1jeIF',
			// 	ywxh:'15991',
			// 	ywbh:'2021011200024'
			// })
			
		},
		//交房即办证
		jfjbzFn(ywxh){
			if(this.$bit.isStaffFn()==='是'){
				this.$bit.router.push(`/list_staff?ywxh=${ywxh}&jfjfz=1`);
			}else{
				this.$bit.router.push(`/list_xf?ywxh=${ywxh}&jfjfz=1&type=agent`);
			}
		},
    //盐城-公积金提取
    ycGjj(){
      let url='http://61.177.252.162:80/mobileApp/weixin/clound/myycfund.jsp'
      this.$bit.router.push('/goThreePage', { payUrl: url });
    }
  },
};
</script>
<style lang="scss" scoped>
.icon-text {
  // overflow: hidden; /*自动隐藏文字*/
  // text-overflow: ellipsis; /*文字隐藏后添加省略号*/
  // white-space: nowrap; /*强制不换行*/
  // width: 100%;
  // display: inline-block;
  font-size: 14px;
}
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
.banjian{
  padding: 0 8px;
  text-align: center;
  display: block;
}
</style>
