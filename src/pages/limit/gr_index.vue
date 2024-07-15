<template>
  <v-container fluid>
    <v-text-field
      v-model="searchDwqch"
      placeholder="请输入单位名称关键词/支持模糊搜索"
      append-icon="mdi-account-search"
      @click:append="searchDw"
    ></v-text-field>
    <div class="wrap">
      <v-card v-if="xzdwlist.length > 0" style="width: 35%; height: auto">
        <v-list shaped>
          <v-list-item-group>
            <template v-for="(item, i) in xzdwlist">
              <v-list-item
                :key="`item-${i}`"
                :value="item.dwqch"
                active-class="#6595f4"
              >
                <template v-slot:default="{ active }">
                  <v-list-item-content>
                    <v-list-item-title
                      v-text="item.dwqch"
                    ></v-list-item-title>
                  </v-list-item-content>

                  <v-list-item-action>
                    <v-checkbox
                      :input-value="active"
                      color="deep-purple accent-4"
                      @change="
                        checkFn(
                          $event,
                          item.dwqch,
                          item.zjhm,
                          item.dwxh
                        )
                      "
                    ></v-checkbox>
                  </v-list-item-action>
                </template>
              </v-list-item>
            </template>
          </v-list-item-group>
        </v-list>
      </v-card>
      <v-card
        max-height="500"
        style="overflow: auto; width: 50%; position: relative"
        v-if="xzgrlist.length > 0"
      >
        <v-card>
          <v-list shaped>
            <v-list-item-group multiple>
              <template v-for="(item1, k) in xzgrlist">
                <v-list-item
                  :key="`item-${k}`"
                  :value="item1.personName+'|'+item1.personNumber+'|'+item1.phoneNum"
                  active-class="#6595f4"
                >
                  <template v-slot:default="{ active }">
                    <v-list-item-content>
                      <v-list-item-title
                        v-text="item1.personName+'|'+item1.personNumber+'|'+item1.phoneNum"
                      ></v-list-item-title>
                    </v-list-item-content>

                    <v-list-item-action>
                      <v-checkbox
                        :input-value="active"
                        color="deep-purple accent-4"
                        @change="
                          checkGrFn($event, item1.personId)
                        "
                      ></v-checkbox>
                    </v-list-item-action>
                  </template>
                </v-list-item>
              </template>
            </v-list-item-group>
          </v-list>
        </v-card>
        <!-- <template v-if="treeshow">
          <v-treeview
            selectable
            selected-color="primary"
            :items="items"
            hoverable
            rounded
            v-model="itemKey"
            @input="selectData"
            :search="search"
            :filter="filter"
          ></v-treeview>
        </template> -->
      </v-card>
      <!-- <div style="width: 10%" v-if="treeshow">
        <div class="btn_wrap">
          <v-btn
            color="error"
            @click="allSelect"
            style="margin-bottom: 12px"
            >全选</v-btn
          >
          <span
            style="
              display: block;
              color: orange;
              margin-bottom: 12px;
              font-size: 14px;
            "
            >勾选菜单以后请务必点击保存按钮</span
          >
          <v-btn
            color="primary"
            @click="dialog = true"
            style="margin-bottom: 12px"
            >保存</v-btn
          >
          <span
            style="
              display: block;
              color: #ff5252;
              margin-bottom: 12px;
              font-size: 14px;
            "
            >所有人员都保存完毕以后再点击提交按钮</span
          >
          <v-btn color="success" @click="submit">提交</v-btn>
        </div>
      </div> -->
    </div>
    <div class="btn">
      <v-btn v-if="grxhArr.length>0" color="#6595f4" @click="xzFn" class="btnxz">发起限制</v-btn>
    </div>
    <!-- <v-dialog v-model="dialog" max-width="500px" persistent>
      <v-card>
        <v-card-text style="padding: 0px 12px">
          <v-form ref="form_gz" lazy-validation v-model="valid">
            <v-row>
              <v-col cols="12">
                <bit-input
                  label="限制原因"
                  required
                  auto-grow
                  clearable
                  v-model="dqlimitReason"
                  :rules="rules"
                ></bit-input>
              </v-col>
              <v-col cols="12">
                <bit-date
                  required
                  auto-grow
                  date
                  :today="false"
                  label="限制开始时间"
                  clearable
                  v-model="dqlimitStartTime"
                  :rules="rules"
                ></bit-date>
              </v-col>
              <v-col cols="12">
                <bit-date
                  required
                  auto-grow
                  date
                  :today="false"
                  label="限制结束时间"
                  clearable
                  v-model="dqlimitEndTime"
                  :rules="rules"
                ></bit-date>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" text @click="dialog = false"> 取消 </v-btn>
          <v-btn color="success" text @click="saveCheckData"> 确认 </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog> -->
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      //获取单位列表
      treeshow: false,
      xzdwlist: [],
      xzgrlist: [],
      searchDwqch: '',
      allitems: [],
      items: [],
      itemKey: [],
      newarr: [],
      dqindex: 0,
      //搜索功能
      search: null,
      xtmc: ['一体化', '交易', '公共'],
      xtmcVal: '一体化',
      submitData: [],
      dialog: false,
      valid: true,
      rules: [(v) => !!v || '不能为空'],
      //
      dqlimitReason: '',
      dqlimitStartTime: '',
      dqlimitEndTime: '',
      dqgrxh: '',
      dqdwxh: '',
      grxhArr:[]
    }
  },
  created() {

  },
  computed: {
    filter() {
      return (item, search, textKey) => item[textKey].indexOf(search) > -1
    },
  },
  methods: {
    async checkFn(e, dwqch, dwzjhm, dwxh) {
      if (e) {
        this.dqdwxh = dwxh
        this.$http
          .post('/limit/person', {
            unitName: dwqch,
            unitNumber: dwzjhm,
          })
          .then((res) => {
            console.log(res)
            this.xzgrlist = res.persons
          })
      }
    },
    checkGrFn(e, grxh) {
      if(e){
        this.grxhArr.push({
          grxh:grxh
        })
        console.log(this.grxhArr)
      }else{
        console.log(grxh)
        if(this.grxhArr.length>0){
          this.grxhArr.forEach((v,i)=>{
            if(v.grxh==grxh){
              this.grxhArr.splice(i, 1)
            }
          })
          console.log(this.grxhArr)
        }
      }
    },
    searchDw() {
      // this.$http
      //   .get(`/limit/units?queryParams=${this.searchDwqch}`)
      //   .then((res) => {
      //     console.log(res)
      //     this.xzdwlist = res
      //   })
            this.$http.post('/organization/getExaminedDwList', {
        dwqch: this.searchDwqch,
        // dwlb: this.dwVal
      }).then(res => {
        console.log(res)
        this.xzdwlist = res
        //单位列表去重
        let hash = {};
        this.xzdwlist = this.xzdwlist.reduce((preVal, curVal) => {
          hash[curVal.dwxh] ? '' : (hash[curVal.dwxh] = true && preVal.push(curVal));
          return preVal;
        }, []);
        // this.isLoading = false
        // this.states = res
      })
    },
    xzFn(){
      this.$http.post('/limit/start/limitDw',{
        ywxh:this.$route.query.ywxh,
        optUserId:JSON.parse(localStorage.getItem('_userinfo')).grxh,
        grs:this.grxhArr,
        type:'gr'
      }).then(res=>{
        this.$api.submitData({ hdxh: this.$route.query.ywxh, ywbh: res, yijian: '同意' }).then(res1=>{
              //刷新es
              this.$http.post('/bms/search/exsitYwbhsListToEs',{
                ywbhs:[res]
              }).then(res2=>{
                this.$confirm('提交成功!',[{
                  text:'知道了',
                  onPress:()=>{
                    this.$router.push('/index')
                  }
                }])
              })
          })
      })
    },
    //选中数据
    selectData(e) {
      let newarr = []
      this.items.forEach((item) => {
        if (e.includes(item.id)) {
          newarr.push(item.ywdyxh)
        }
      })
      this.newarr = [...new Set(newarr)]
    },
            //全选
    allSelect() {
      this.$confirm('确认全部选中?', [
        {
          text: '否',
        },
        {
          text: '是',
          onPress: () => {
            let allArr = []
            this.items.forEach((item) => {
              allArr.push(item.ywdyxh)
            })
            this.newarr = [...new Set(allArr)]
            this.$confirm('全选成功,请点击右边保存按钮!',[{
              text:'知道了'
            }])
          },
        },
      ])
    },
    saveCheckData() {
      this.dialog = false
      let addArr = false
      if (this.$refs.form_gz.validate()) {
        if (this.submitData.length > 0) {
          this.submitData.forEach((v, i) => {
            if (v.limitedPeriodIds[0] == this.dqgrxh) {
              addArr = true
            }
          })
          if (!addArr) {
            this.submitData.push({
              typeId: '800330',
              applyId: '800340',
              type:'个人',
              limitReason: this.dqlimitReason,
              limitStartTime: this.dqlimitStartTime,
              limitEndTime: this.dqlimitEndTime,
              limitedUnitIds: [this.dqdwxh],
              limitedPeriodIds: [this.dqgrxh],
              limitedBusinessNames: this.newarr,
            })
            this.$message.success('保存成功!')
          }
        } else {
          this.submitData.push({
            typeId: '800330',
            applyId: '800340',
            type:'个人',
            limitReason: this.dqlimitReason,
            limitStartTime: this.dqlimitStartTime,
            limitEndTime: this.dqlimitEndTime,
            limitedUnitIds: [this.dqdwxh],
            limitedPeriodIds: [this.dqgrxh],
            limitedBusinessNames: this.newarr,
          })
          this.$message.success('保存成功!')
        }
      }
    },
    submit() {
      if (this.submitData.length < 1) {
        this.$confirm('请先添加数据后,再提交!', [
          {
            text: '知道了',
          },
        ])
      } else {
        this.$http.post('/limit/start/freeze', this.submitData).then((res) => {
          if (res) {
            this.$api.submitData({ hdxh: '800340', ywbh: res, yijian: '同意' }).then(res1=>{
              this.$confirm('提交成功!',[{
                text:'知道了',
                onPress:()=>{
                  this.$router.push('/index')
                }
              }])
            })
          }
        })
      }
    },
  },
}
</script>
<style scoped>
.wrap {
  display: flex;
  justify-content: space-around;
}
.content {
  display: flex;
  justify-content: center;
  align-items: center;
}
.btn_wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}
.btn{
  width: 100%;
  padding: 16px 0;
}
.btnxz{
  width: 60%;
  margin-left: 20%;
  color:#fff;
}
/* .fab_btn {
  position: fixed;
  right: 85px;
  bottom: 70px;
  z-index: 999;
} */
</style>