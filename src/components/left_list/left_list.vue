<template>
  <div class='daohang'>
    <div class='user'>
      <div class='user-img'>
        <img v-if="grInfo.dwinfo.dwlb=='住建/房管'" src='../../assets/hz/住建.svg'>
        <img v-if="grInfo.dwinfo.dwlb=='开发企业'" src='../../assets/hz/开发企业.svg'>
        <img v-if="grInfo.dwinfo.dwlb=='有房家庭'" src='../../assets/hz/有房家庭.svg'>
        <img v-if="grInfo.dwinfo.dwlb=='银行'" src='../../assets/hz/银行.svg'>
      </div>
      <div class='user-name'>{{grInfo.grqch}}</div>
      <div class='unit-name'  @click='showUnit= !showUnit'>{{grInfo.dwinfo.dwqch}}<v-icon color='#DCE5EC'>mdi-chevron-down</v-icon>
     
        <div color='#F6F7F9' class='unit-array' v-if='showUnit'>
           <v-card class="mx-auto" max-width="200" tile>
            <v-list  dense rounded>
              <v-subheader>请选择您的单位!</v-subheader>
              <v-list-item-group v-model="selectedItem" color="primary">
                <v-list-item v-for="(item, i) in DwItems" :key="i">
                  <v-list-item-content>
                    <v-list-item-title v-text="item.dwqch" @click="loginFn(item.grxh, item.dwlb)"></v-list-item-title>
                  </v-list-item-content>
                </v-list-item>
                <v-list-item >
                  <v-list-item-content>
                    <v-list-item-title v-text="'退出登录'" @click="exitLogin"></v-list-item-title>
                  </v-list-item-content>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </v-card>
        </div>
      </div>
    </div>
    <div class='list-hz'>
      <div v-for='item in list' :key='item.text' :class="{'active':active==item.fzmc}" @click='change(item)'  class='list-item-hz'>
        <div class='item-title'>
          <img v-if="active==item.fzmc"  src='../../assets/hz/listactiveicon.svg'> 
          <img v-else  src='../../assets/hz/listicon.svg'> 
          <span>{{item.fzmc}}</span>
        </div>
        <transition name="plus-icon">
          <div v-if='active==item.fzmc' class='item-children'>
            <div class='list-item-dh'  @click='to(dh)' v-for='dh in item.children' :key='dh.sjywmc' :class="{'activeText':activeText==dh.hddyymxh}">
              <span>{{dh.sjywmc}}</span>
            </div>
          </div>
        </transition>
        
      </div>
    </div>
    <!-- <v-list class='hz-list'  style="padding:8px" dense>
      <v-list-group v-for="item in list" :key="item.fzmc" no-action prepend-icon="mdi-application-cog">
        <template v-slot:activator>
          <v-list-item-content>
            <v-list-item-title v-text="item.fzmc"></v-list-item-title>
          </v-list-item-content>
        </template>
        <v-list-item
          v-for="child in item.children"
          :key="child.sjywmc"
          :href='child.href'
          :input-value='child.href==activeHref'
          color='#1976d2'
          @click='changeActiveFn(child)'
        >
          <v-list-item-content>
            <v-list-item-title v-text="child.sjywmc"></v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-group>
    </v-list> -->
  </div>
</template>

<script>
export default {
  name: "left_list",
  async mounted() {
    this.DwItems =  await this.$http.get('/v1/user/getSsdwlbByGrxh')
    let hash = {};
    this.DwItems = this.DwItems.reduce((preVal, curVal) => {
      hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
      return preVal;
    }, []);
    this.DwItems = this.DwItems.filter(item => {
      return item.dwqch && item.dwqch != null && item.dwqch != undefined && item.dwqch != '';
    });
    await this.getMenusGroup()
  },
  watch:{
    $route(to,from){
      this.list.forEach(item=>{
        item.children.forEach(dh=>{
        let dz = '/'+dh.hddyymxh
        if(dz==to.fullPath){
          this.activeText = dh.hddyymxh
          this.active = item.fzmc
        }
        })
        
      })
    },
  },
  data() {
    return {
      list: [],
      activeHref:"",
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      DwItems:[],
      showUnit:false,
      selectedItem:null,
      listArr:[{text:'首页',route:'hzindex'},
               {text:'监管协议',route:'hzindex'},
               {text:'预售资金收款',route:'hzindex'}
              ],
      active:'样式展示',
      activeText:'hzindex',
      changeText:'',
      headerlist:[],
    };
  },
  methods:{
    changeActiveFn(child){
      this.activeHref = child.href
    },
    async loginFn(logData, dwlb) {
      await this.$loading.show();
      await this.$http
        .get(`/sys/login/changeRoleType?grxh=${logData}`, { bitload: false })
        .then(async res1 => {
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$bit.storage.setItem('isLogin', true);
          await this.$bit.storage.setItem('isToken', res1);
          await this.$store.commit('isLogin', true);
          await this.$store.commit('isToken', res1);
          let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async res => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              //存到vuex
              await this.$store.commit('userInfo/set', res);
              if (res.dwinfo) {
                res.userinfo.dwinfo = res.dwinfo;
                res.userinfo.dwinfo.dwid = res.dwid;
              }

              this.grInfo = res.userinfo
              await this.getMenusGroup()
              await this.$loading.hide();
              this.$router.replace('/list_history');
              await this.$message.success('账号切换成功!');
           
            });
          }, 1000);
        })
        .catch(async err => {
          await this.$loading.hide();
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$confirm('角色切换失败,请重新登录.014MDX', [
            {
              text: '知道了',
              onPress: async () => {
                if (window.baseConfig.versionType.indexOf('体验区') !== -1) {
                  await this.$router.replace('/login');
                }
              }
            }
          ]);
        });
    },
    //获取单位菜单
    getMenusGroup(){
       this.headerlist = []
      return new Promise(resolove=>{
        this.$http.post("/qx/getGrantMenusGrouped", {}).then((res) => {
          this.list = res;
          this.list = this.list.filter((item) => {
            return item.fzmc != "未分组";
          });
          this.list.forEach(item=>{
            item.children.forEach(sunItem=>{
              if(sunItem.hddyymxh.indexOf('~') >=0){
                sunItem.hddyymxh = sunItem.hddyymxh.replace("~ywxh~",sunItem.ywdyxh)
              }
              sunItem.href='#/' +sunItem.hddyymxh
            })
          })
          this.list.forEach(item=>{
            this.headerlist = [...item.children,...this.headerlist]
          })
       
          // this.list = [...[{fzmc:'样式展示',children:[{sjywmc:'首页',hddyymxh:'hzindex'},{sjywmc:'表格样式',hddyymxh:'hztable'},{sjywmc:'表单样式',hddyymxh:'hzdetail'}]}],...this.list]
          
          // if(this.grInfo.dwinfo.dwlb=='开发企业'){
          //   let caidan = [
          //     {fzmc:'客体管理',children:[{sjywmc:'楼盘管理',hddyymxh:'no3'}]},
          //     {fzmc:'项目管理',children:[{sjywmc:'项目新建',hddyymxh:'no4'},{sjywmc:'项目变更',hddyymxh:'no41'}]},
          //     {fzmc:'账户管理',children:[{sjywmc:'账户新建',hddyymxh:'no5'},{sjywmc:'账户变更',hddyymxh:'no6'},{sjywmc:'账户注销',hddyymxh:'no7'}]},
          //     {fzmc:'POS监管',children:[{sjywmc:'POS新建',hddyymxh:'no8'},{sjywmc:'POS变更',hddyymxh:'no81'},{sjywmc:'POS注销',hddyymxh:'no82'}]},
          //     {fzmc:'协议管理',children:[{sjywmc:'协议新建',hddyymxh:'no9'},{sjywmc:'协议变更',hddyymxh:'no10'},{sjywmc:'协议变更',hddyymxh:'no91'}]},
          //     {fzmc:'施工节点管理',children:[{sjywmc:'施工节点新建',hddyymxh:'no11'},{sjywmc:'施工节点变更',hddyymxh:'no12'},{sjywmc:'施工节点注销',hddyymxh:'no122'}]},
          //     {fzmc:'分项工程管理',children:[{sjywmc:'分项工程新建',hddyymxh:'no13'},{sjywmc:'分项工程变更',hddyymxh:'no14'},{sjywmc:'分项工程注销',hddyymxh:'no14'}]},
          //     {fzmc:'监管资金管理',children:[{sjywmc:'监管资金管理-收款',hddyymxh:'no15'},{sjywmc:'监管资金管理-用款',hddyymxh:'no151'},{sjywmc:'监管资金管理-退款',hddyymxh:'no151'}]},
          //     {fzmc:'报表管理'},
          //   ]
          //   this.list = [...caidan,...this.list]
          // }
          
          // if(this.grInfo.dwinfo.dwlb=='住建/房管'){
          //   let caidan = [
          //     {fzmc:'主体管理',children:[{sjywmc:'子级监管部门',hddyymxh:'no00'},{sjywmc:'监管银行',hddyymxh:'no01'},{sjywmc:'开发企业',hddyymxh:'no01'}]},
          //     {fzmc:'客体管理',children:[{sjywmc:'楼盘管理',hddyymxh:'no3'}]},
          //     {fzmc:'项目管理',children:[{sjywmc:'项目新建',hddyymxh:'no4'},{sjywmc:'项目变更',hddyymxh:'no41'}]},
          //     {fzmc:'银行入库',children:[{sjywmc:'银行入库新建',hddyymxh:'no501'},{sjywmc:'银行入库变更',hddyymxh:'no502'},{sjywmc:'银行入库注销',hddyymxh:'no503'}]},
          //     {fzmc:'账户管理',children:[{sjywmc:'账户新建',hddyymxh:'no5'},{sjywmc:'账户变更',hddyymxh:'no6'},{sjywmc:'账户注销',hddyymxh:'no7'}]},
          //     {fzmc:'POS监管',children:[{sjywmc:'POS新建',hddyymxh:'no8'},{sjywmc:'POS变更',hddyymxh:'no81'},{sjywmc:'POS注销',hddyymxh:'no82'}]},
          //     {fzmc:'协议管理',children:[{sjywmc:'协议新建',hddyymxh:'no9'},{sjywmc:'协议变更',hddyymxh:'no10'},{sjywmc:'协议注销',hddyymxh:'no91'}]},
          //     {fzmc:'施工节点管理',children:[{sjywmc:'施工节点新建',hddyymxh:'no11'},{sjywmc:'施工节点变更',hddyymxh:'no12'},{sjywmc:'施工节点注销',hddyymxh:'no122'}]},
          //     {fzmc:'分项工程管理',children:[{sjywmc:'分项工程新建',hddyymxh:'no13'},{sjywmc:'分项工程变更',hddyymxh:'no14'},{sjywmc:'分项工程注销',hddyymxh:'no14'}]},
          //     {fzmc:'监管资金管理',children:[{sjywmc:'监管资金管理-收款',hddyymxh:'no15'},{sjywmc:'监管资金管理-用款',hddyymxh:'no151'},{sjywmc:'监管资金管理-退款',hddyymxh:'no151'}]},
          //     {fzmc:'预警管理'},
          //     {fzmc:'接口管理'},
          //     {fzmc:'报表管理'},
          //     {fzmc:'日志管理'},
          //     {fzmc:'系统管理'},
          //   ]
          //   this.list = [...caidan,...this.list]
          // }
          
          resolove()
        })
      })
    },
    exitLogin() {
      this.$confirm('确定要退出登录', [
        {
          text: '取消',
          onPress: () => { }
        },
        {
          text: '确定',
          onPress: () => {
            //清除后台token
            this.$http.get('/sys/login/logout').then(res => {
              let deviceNo = localStorage.getItem('deviceNo');
              let deviceType = localStorage.getItem('deviceType');
              this.$bit.storage.clear();
              this.$bit.session.clear();
              localStorage.setItem('deviceNo', deviceNo);
              localStorage.setItem('deviceType', deviceType);
              let isdfq = localStorage.getItem('panduandfq')
              this.$router.replace('/login');
              this.userInfo = null;
            });
          }
        }
      ]);
    },
    to(item){
      if(item.hddyymxh.indexOf('no')>=0){
        return false
      }
      this.$router.push(item.hddyymxh)
    },
    change(item){
      this.active = item.fzmc
    }
    
  }
};
</script>

<style lang="scss" scoped>
.daohang{
  background: #252e4f;
  height: 100%;
  width: 100%;
}
/* .daohang{
  height: 100%;
  width: 100%;
  background: #009688;
} */
.user{
  width: 100%;
  box-sizing: border-box;
  padding-top: 30px;
  
}
.user-img{
   width: 100%;
   height: 84px;
   display: flex;
   align-items: center;
   justify-content: center;

   img{
    width: 84px;
   }
}
::v-deep .v-list-item{
  border-radius: 5px !important;
}
.user-name{
  margin-left: 4px;
  font-size: 16px;
  height: 35px;
  line-height: 35px;
  text-align: center;
  font-weight: 400;
  color: #DCE5EC;
}
.unit-name{
  margin-left: 4px;
  font-size: 14px;
  text-align: center;
  cursor: pointer;
  position: relative;
  font-weight: 400;
  color: #DCE5EC;
  
}
.icon{
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  right: 0px;
  height: 24px;
  bottom: 0px;
}
.unit-array{
  position: absolute;
  width: 200px;
  left: 0px;
  top: 24px;
  z-index: 99999;

 
}
.unit-select{
  line-height: 30px;
  color: #262626;
  :hover{
    background:#1E88E5 ;
  }
}
.out{
  height: 30px;
  line-height: 30px;
  border-top:1px solid rgba(0,0,0,.15);
  text-align: center;
}
::-webkit-scrollbar {
  display: none;
}
.list-hz{
  padding-left: 10px;
  width: 100%;
  box-sizing: border-box;
  margin-top: 35px;
  user-select: none;
  height: calc(100% - 200px);
  overflow-y:scroll;
  overflow-x:hidden;
  padding-bottom: 20px;
  
  .list-item-hz{
    width: 250px;
    padding-left: 10px;
    font-size: 16px;
    font-weight: 300;
  
    color: #F6F7F9;
    cursor: pointer;
    .item-title{
      height: 40px;
      width: 250px;display: flex;
      align-items: center;
    }
    img{
      width: 20px;
      height: 20px;
      margin-right: 19px;
    }
  }
  .list-item-hz:hover{
    background:  #36426f;
  }
  .active{
    background: #F0F0F0 !important;
    border-radius: 10px 0px 0px 10px !important;
    color: #21333F !important;
  }
  .list-item-dh{
       height: 30px;
       width: 100%;
       padding-left: 40px;
       font-size: 14px;
       font-weight: 400;
  }
   .list-item-dh:hover{
    color:#50A0FE;
   }
  .activeText{
    color:#50A0FE;
  }
}
.item-children{
  width: 100%;

}
.hz-list{
  width: 100%;
 
}
 ::v-deep .v-list-group__header{
    background-color:none !important;
    color: #F6F7F9 !important;
  }

</style>