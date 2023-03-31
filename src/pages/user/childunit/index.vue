<template>
  <v-container fluid>
    <v-text-field
      v-model="searchDwqch"
      placeholder="请输入单位名称关键词/支持模糊搜索"
      append-icon="mdi-account-search"
      @click:append="searchDw"
    ></v-text-field>
    <v-btn dark color="#6595f4" :disabled="btnObj.dis" @click="getMenus" class="fabtn">权限管理</v-btn>
    <template v-if="zdwcy.length > 0">
      <v-card
        elevation="12"
        style="margin-bottom: 16px"
        v-for="(item, i) in zdwcy"
        :key="i"
        :disabled="fjdwxh"
      >
        <v-card-title>
          <v-checkbox
            @change="checkFn($event, i,item.dwxh)"
            :value="i != checkObj.num ? false : checkObj.data"
          ></v-checkbox
          ><span class="headline">{{ item.dwqch }}</span></v-card-title>
        <v-card-text>
          <div class="selecttype" v-if="zdwcyList &&zdwcyList.length>0 && !(i != checkObj.num ? true : !checkObj.data)">
            <v-switch
              color="#6595f4"
              label="批量选中授权"
              value="批量选中授权"
              hide-details
              dense
              class="swtich"
              @change="selectplsq(item.dwxh)"
          ></v-switch>
            <v-switch
            color="#6595f4"
            label="全部选中授权"
            value="全部选中授权"
            hide-details
            dense
            class="swtich"
            @change="selectqbxz(item.dwxh)"
          ></v-switch>
        </div>
          <v-expansion-panels
            popout
            focusable
            :disabled="i != checkObj.num ? true : !checkObj.data"
            v-if="zdwcyList &&zdwcyList.length>0 && !(i != checkObj.num ? true : !checkObj.data)"
          >
            <v-expansion-panel
              v-for="(item1, k) in zdwcyList"
              :key="k"
              @click="sureMember(i, k, item1.grxh,item1.dwxh)"
            >
              <v-expansion-panel-header>
                {{ item1.grqch }}
                <span>({{ item1.grdwj }})</span>
              </v-expansion-panel-header>
              <v-expansion-panel-content>
                <v-row>
                  <v-col cols="12" sm="6"
                    ><v-text-field
                      dense
                      disabled
                      v-model="item1.js"
                      prepend-icon="mdi-podium"
                      label="个人类别"
                    ></v-text-field
                  ></v-col>
                  <v-col cols="12" sm="6"
                    ><v-text-field
                      dense
                      disabled
                      v-model="item1.grxh"
                      prepend-icon="mdi-book-open-outline"
                      label="个人序号"
                    ></v-text-field
                  ></v-col>
                  <v-col cols="12" sm="6"
                    ><v-text-field
                      dense
                      disabled
                      v-model="item1.lxdh"
                      prepend-icon="mdi-tablet-android"
                      label="联系电话"
                    ></v-text-field
                  ></v-col>
                </v-row>
              </v-expansion-panel-content>
            </v-expansion-panel>
            <v-pagination v-model="currPageNo" :total-visible="7" :length="pageTotal" @input="changePage(item.dwxh)" class="my-4" v-if="pageTotal > 1"></v-pagination>
          </v-expansion-panels>
        </v-card-text>
      </v-card>
    </template>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      //子单位成员
      zdwcy: [],
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      //子单位成员个人序号
      zdwgrxh: '',
      //子单位成员单位序号
      zdwdwxh:'',
      disabled: true,
      checkbox: false,
      checkObj: {},
      btnObj: {},
      searchDwqch: '',
      //fjdwxh有值 表示是其它单位的子单位
      fjdwxh:false,
      //子单位成员列表
      zdwcyList:[],
      currPageNo:1,
      pageSize:20,
      pageTotal:1
    }
  },
  async created() {
    await this.$http
      .post('/organization/getChildDw', {
        fjdwxh: this.grInfo.dwxh,
      })
      .then((res) => {
        if (res) {
          this.zdwcy = res
          if(sessionStorage.getItem('zdwcy')){
            sessionStorage.removeItem('zdwcy')
          }
          sessionStorage.setItem('zdwcy', JSON.stringify(this.zdwcy))
        }
      })
      await this.$http.get('/v1/user/getDqdwlbByGrxh').then(res => {
          if(res[0].fjdwxh){
            this.fjdwxh=true
          }
			});
  },
  methods: {
    selectplsq(dwxh){
      //跳转新界面
      this.$router.push('/user/myunit/zdwplsq?dwxh='+dwxh)
    },
    selectqbxz(dwxh){
      //跳转新界面
      this.$router.push('/user/myunit/zdwallplsq?dwxh='+dwxh)
    },
    getMenus(){
      this.$router.push(`/user/myunit/treeview?grxh=${this.zdwgrxh}&dwxh=${this.zdwdwxh}`)
    },
    //选中成员
    sureMember(i, k, grxh,dwxh) {
      this.zdwgrxh = grxh
      this.zdwdwxh = dwxh
      if (this.btnObj.index == k && this.btnObj.num == i) {
        this.btnObj.dis = !this.btnObj.dis
      } else {
        this.btnObj.dis = false
        this.btnObj.num = i
        this.btnObj.index = k
      }
      this.$forceUpdate()
    },
    checkFn(e, i,dwxh) {
      this.$http.post('/organization/getDwCy',{
        query:{
          dwxh:dwxh
        },
        currPageNo:this.currPageNo,
        pageSize:this.pageSize
      }).then(res=>{
        console.log(5455666,res)
        this.pageTotal=res.pageTotal
        this.zdwcyList=res.rows
      })
      if (this.checkObj.num != i) {
        this.btnObj.dis = true
      } else {
        if (!e) {
          this.btnObj.dis = true
        } else {
          this.btnObj.dis = false
        }
      }
      this.checkObj.data = e
      this.checkObj.num = i
      this.$forceUpdate()
    },
    //切换页数
    changePage(dwxh) {
      this.$http.post('/organization/getDwCy',{
        query:{
          dwxh:dwxh
        },
        currPageNo:this.currPageNo,
        pageSize:this.pageSize
      }).then(res=>{
        this.pageTotal=res.pageTotal
        this.zdwcyList=res.rows
        this.$forceUpdate()
      })
    },
    //删选单位
    searchDw() {
      if (this.searchDwqch) {
        let objArr = []
        JSON.parse(sessionStorage.getItem('zdwcy')).forEach((v) => {
          if (v.dwqch.indexOf(this.searchDwqch) != -1) {
            objArr.push(v)
          }
        })
        this.zdwcy = objArr
      } else {
        this.zdwcy=JSON.parse(sessionStorage.getItem('zdwcy'))
      }
    },
  },
}
</script>
<style scoped>
.fabtn{
  position: fixed;
  top: 150px;
  right:12px;
  z-index: 99;
}
.selecttype{
  display: flex;
  width: 100%;
  height: 50px;
  justify-content: space-around;
  align-items: center;
}
.swtich{
  display: inline-block;
}
</style>