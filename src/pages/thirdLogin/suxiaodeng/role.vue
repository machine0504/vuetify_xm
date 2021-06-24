<template>
    <div></div>
</template>

<script>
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
  setting
} from "./func.js";
export default {
    name:'role',
    props:{
        watchText:{
            type:String,
            default(){
                return ''
            }
        }
    },
    data() {
    return {
      isYancheng: window.baseConfig.versionType.indexOf('盐城')!=-1,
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
      //是否显示签章
      signshow:false,
      //
      versionType: window.baseConfig.versionType,
      //交房即发证
      xfApply:false,
      //连云港拆迁安置
      lygcqaz:false,
    };
  },
  async mounted(){
      let res = JSON.parse(localStorage.getItem("_userinfo"));
      await this.rolesData(res)
      console.log(this.typeArray)
      this.$emit('showbutton',this.typeArray)
  },
  watch:{
      watchText:function(){
          
          let click = false
          this.typeArray.forEach(item=>{
              if(item.name == this.watchText){
                  item.fn()
                  click =true
              }
          })
          if(!click){
              this.$confirm('您没有该功能业务信息', [{ text: '确定' }]);
          }
      }
      
  },
  methods:{
      //角色菜单
    async rolesData(e) {
      await this.$http.get("/v1/user/getDqdwlbByGrxh").then((res) => {
        this.shzt=res[0].zt
    });
      if (e.dwinfo !== undefined) {
        if (e.dwinfo.dwlb === "住建/房管") {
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
              arrdata=spellRow(arrdata)
              let homedata=indexdata().zj
              console.log(homedata)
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
                else if(v.name.indexOf('审核')!==-1){
                  homedata[8].data.push(v);
                }
                else if(v.name.indexOf('反馈')!==-1){
                  homedata[9].data.push(v);
                }
                else{
                  homedata[10].data.push(v);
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
              this.typeArray = menuRouter(res, e.dwinfo.dwlb, this.typeArray,this.shzt);
              let arrdata=this.typeArray
              //去除重复名称
              // this.typeArray = deleteName(this.typeArray);
              //临时显示图标
              let menuarr = [
                "期房买卖抵(买卖)",
                "期房买卖",
                "现房买卖",
                "现房买卖抵(买卖)",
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
              //菜单名称修改
              //this.typeArray = setting(e.dwinfo.dwlb,this.typeArray)
              //
              //this.expanArray = spellRow(this.expanArray);
              arrdata=spellRow(arrdata)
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
                  v.name === "在建工程最高额抵押"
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
                  homedata[5].data.push(v);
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
              let arrdata=this.typeArray
              this.typeArray = showMenu4(this.typeArray)
              //中文拼音排序
              this.typeArray = spellRow(this.typeArray);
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
  }
}
</script>