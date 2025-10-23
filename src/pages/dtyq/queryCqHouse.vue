<template>
  <div class='content-box'>
  <v-container>
    <v-card style="padding-bottom: 10px;" class="wrap" v-if="!show">
      <div class="card-div">
        <img src="../../assets/bdcselect.png" alt="" height="100" width="100" />
      </div>
      <div class="card-span">
        <span v-if="versionType.indexOf('重庆')>=0" style="display: block; font-size: 18px; font-weight: 500"
          >该信息在重庆不动产登记库中真实存在</span
        >
        <span v-if="versionType.indexOf('北海')>=0" style="display: block; font-size: 18px; font-weight: 500"
          >该信息在北海数据库中真实存在</span
        >
        <span style="display: block; font-size: 14px; color: #d9d9d9"
          ></span
        >
      </div>
      <div class="card-cont" >
        <div style="title">
          <span style="color:#5fc5d5;display: block;height: 40px;line-height: 40px;margin-left:2.5%;">{{ qzh }}</span>
        </div>
        <table v-if="versionType.indexOf('北海')<0" class="table" cellspacing="0" cellpadding="0">
          <tr>
            <td class="zd">房源核验码</td>
            <td class="val">{{ showObj.code&&showObj.code!=''?showObj.code:'/'}}</td>
          </tr>
          <!-- <tr>
            <td class="zd">权证编号</td>
            <td class="val">{{ showObj.bdcqzh&&showObj.bdcqzh!=''?showObj.bdcqzh:'/'  }}</td>
          </tr> -->
          <tr>
            <td class="zd">抵押情况</td>
            <td class="val">{{ showObj.sfdy&&showObj.sfdy!=''?showObj.sfdy:'/'   }}</td>
          </tr>
          <tr>
            <td class="zd">限制情况</td>
            <td class="val">{{ showObj.sfcf&&showObj.sfcf!=''?showObj.sfcf:'/'   }}</td>
          </tr>
          <tr >
            <td class="zd">租赁情况</td>
            <td class="val">{{ showObj.sfzl&&showObj.sfzl!=''?showObj.sfzl:'/'   }}</td>
          </tr>
          
  
          <tr >
            <td class="zd">是否居住</td>
            <td class="val">{{ showObj.sfjz&&showObj.sfjz!=''?showObj.sfjz:'/'   }}</td>
          </tr>
          <tr>
            <td class="zd">建筑面积</td>
            <td class="val">{{ showObj.jzmj&&showObj.jzmj!=''?showObj.jzmj:'/'  }}</td>
          </tr>
          <tr>
            <td class="zd">规划用途</td>
            <td class="val">{{showObj.ghyt&&showObj.ghyt!=''?showObj.ghyt:'/'  }}</td>
          </tr>
          <tr>
            <td class="zd">房屋坐落</td>
            <td class="val">{{showObj.zl&&showObj.zl!=''?showObj.zl:'/'  }}</td>
          </tr>
          <tr v-if="showObj.gpcyry!=''">
            <td class="zd">核验主体</td>
            <td class="val">{{showObj.gpcyry&&showObj.gpcyry!=''?showObj.gpcyry:'/' }}</td>
          </tr>
          <tr v-if="showObj.gpcyry!=''&& showObj.jjjg!=''">
            <td class="zd">挂牌机构</td>
            <td class="val">{{ showObj.jjjg&&showObj.jjjg!=''?showObj.jjjg:'/'  }}</td>
          </tr>
          <tr >
            <td class="zd">发布平台/网站</td>
            <td class="val">渝快住</td>
          </tr>
        </table>
        <table v-else class="table" cellspacing="0" cellpadding="0">
          <!-- <tr>
            <td class="zd">权证编号</td>
            <td class="val">{{ showObj.bdcqzh&&showObj.bdcqzh!=''?showObj.bdcqzh:'/'  }}</td>
          </tr> -->
          <tr>
            <td class="zd">坐落</td>
            <td class="val">{{ showObj.zl&&showObj.zl!=''?showObj.zl:'/'   }}</td>
          </tr>
          <tr>
            <td class="zd">建筑面积</td>
            <td class="val">{{ showObj.jzmj&&showObj.jzmj!=''?showObj.jzmj+'㎡':'/'   }}</td>
          </tr>
          <tr>
            <td class="zd">套内建筑面积</td>
            <td class="val">{{ showObj.tnjzmj&&showObj.tnjzmj!=''?showObj.tnjzmj:'/'  }}</td>
          </tr>
          <tr>
            <td class="zd">规划用途</td>
            <td class="val">{{ showObj.ghyt&&showObj.ghyt!=''?showObj.ghyt:'/'   }}</td>
          </tr>
          <tr >
            <td class="zd">租赁备案情况</td>
            <td class="val">{{ showObj.sfzl&&showObj.sfzl!=''?showObj.sfzl:'/'   }}</td>
          </tr>
          <tr>
            <td class="zd">抵押情况</td>
            <td class="val">{{ showObj.sfdy&&showObj.sfdy!=''?showObj.sfdy:'/'   }}</td>
          </tr>
        
         
          <tr v-if="showObj.gpcyry!=''&&showObj.jjjg==''">
            <td class="zd">核验主体</td>
            <td class="val">{{showObj.gpcyry&&showObj.gpcyry!=''?showObj.gpcyry:'/' }}</td>
          </tr>
          <tr v-if=" showObj.jjjg!=''">
            <td class="zd">核验主体</td>
            <td class="val">{{ showObj.jjjg&&showObj.jjjg!=''?showObj.jjjg:'/'  }}</td>
          </tr>
          <tr>
            <td class="zd">查看时间</td>
            <td class="val">{{  cksj }}</td>
          </tr>
         
        </table>
      </div>
    </v-card>
  </v-container>
  </div>
</template>
<script>
/*eslint-disable*/
export default {
  name:'queryCqHouse',
  data() {
    return {
      valid: true,
      rules: [(v) => !!v || "不能为空"],
      heyan:"",
      hdjdydm: "",
      zl: "",
      qzh: "",
      fwxz: "",
      fwyt: "",
      jzmj: "",
      fwjg: "",
      ydmj: "",
      tdyt: "",
      dyzt: "",
      cfzt: "",
      show: true,

      showObj:{},
      versionType: window.baseConfig.versionType,
      cksj:null,
      format : 'yyyy-MM-dd HH:mm:ss'
    };
  },
  mounted(){
    this.cksj = ''
      this.$loading.show()
      const now = new Date();
  
      // 提取时间信息（月份+1，日期/时分秒补0）
      const year = now.getFullYear(); // 年（4位，如 2024）
      const month = String(now.getMonth() + 1).padStart(2, '0'); // 月（补0，如 09）
      const day = String(now.getDate()).padStart(2, '0'); // 日（补0，如 05）
      const hour = String(now.getHours()).padStart(2, '0'); // 时（24小时制，补0，如 08）
      const minute = String(now.getMinutes()).padStart(2, '0'); // 分（补0，如 03）
      const second = String(now.getSeconds()).padStart(2, '0'); // 秒（补0，如 09）
       this.cksj = this.format
    .replace('yyyy', year)
    .replace('MM', month)
    .replace('dd', day)
    .replace('HH', hour)
    .replace('mm', minute)
    .replace('ss', second)
      try{
        // if(this.versionType.indexOf('北海')>=0){
        //   this.queryDetail()
        //   return false
        // }
         this.selectCont()
      }catch(e){
          this.$loading.hide()
           this.$confirm("未查询到相关结果", [
              {
                text: "知道了",
              },
            ]);
      }
      
  },
  methods: {
    selectCont() {
        this.$http
          .get("/query/query/adi/house?ywbh="+this.$route.query.ywbh)
          .then((res) => {
              this.$loading.hide()
            if (res) {
              this.show = false;
              this.showObj =res
            } else {
              this.$confirm("未查询到相关结果", [
                {
                  text: "知道了",
                },
              ]);
            }
          })
          .catch((err) => {
            this.$confirm("未查询到相关结果", [
              {
                text: "知道了",
              },
            ]);
          });
      
    },
    queryDetail(){
      this.$api.queryDetailData({ ywbh: this.$route.query.ywbh}).then(res=>{
        this.showObj.jzmj = res.yd_f.zhlist[0].hlist[0].jzmj
        this.showObj.ghyt = res.yd_f.zhlist[0].hlist[0].ghyt
        this.showObj.code = this.$route.query.ywbh
        this.showObj.gpcyry =  res.zjr[0].grqch
        this.showObj.jjjg =  res.zjr[0].dwqch
   
        this.$http.post('/v2/business/bdc/house/list',{currPageNo: 1,dqdwlb: "有房家庭",grxh: res.yd_gr[0].grxh,houseType: "存量房",pageSize: 19,pageTotal: 0,total: 0,ywxh: "15991",zjhm:  res.yd_gr[0].zjhm,grqch:  res.yd_gr[0].grqch}).then(rest=>{
          rest.forEach(e => {
            if(e.hdjdydm ==  res.yd_f.zhlist[0].hlist[0].hdjdydm){
              this.showObj.sfcf = e.sfcf
              this.showObj.sfdy  = e.sfdy 
              this.showObj.sfjz = e.sfjz
            }
          });
          this.show = false;
        })
      
        
      })
    },
  },
};
</script>
<style scoped>
.content-box{
  position: absolute;
  top:-60px;
  overflow: scroll;
  width: 100%;
  z-index: 100;
  background: #fff;
  height: calc(100% + 60px);
}
.content-box::-webkit-scrollbar {
  width: 0;
}
.wrap {
  background: #f3f3f3;
}
.card-div {
  width: 100%;
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.card-span {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-bottom: 20px;
}
.card-cont {
  width: 95%;
  margin: 2.5%;
  background-color: #fff;
}
.table {
  border: 1px solid gray;
  width: 95%;
  margin: 0 2.5%;
}
.table tr {
  height: 60px;
  width: 100%;
}
.table td {
  border: 1px solid gray;
}
.zd {
  width: 30%;
  text-align: center;
  background-color: #f3f4f6;
  font-weight: 500;
  color: #000;
}
.val {
  width: 70%;
  text-align: center;
  font-weight: 500;
  color: #000;
}
</style>