<template>
  <div class="page-list pa-4">
    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="openDialog()" v-if="hdxh==802020">
      新增
    </v-btn>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" no-data-text="未查询到任何数据" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="tijiao(item)" v-if="item.businessStatus[0].hdmc=='申请'">
              提交
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="shenhe(item)" v-if="item.businessStatus[0].hdmc=='受理'">
              审核
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="banjie(item)" v-if="item.businessStatus[0].hdmc=='审核'&&item.businessStatus[0].zt==0">
              办结
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" disabled color="primary" v-if="item.businessStatus[0].hdmc=='审核'&&item.businessStatus[0].zt==1">
              已办结
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="openDialog(item)" v-if="item.businessStatus[0].hdmc=='申请'">
              修改
            </v-btn>
          </template>
        </v-data-table>
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="500" class="bit-app-update">
      <v-card>
        <v-card-title>
        </v-card-title>
        <v-container>
          <v-form ref="form" lazy-validation v-model="valid">
            <v-row>
              <v-col cols="12" sm="12" md="12" lg="12">
                <bit-input label="单位全称" :rules="validateRules.nameRules" v-model="currentItem.dwqch"></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="12" lg="12">
                <bit-input label="证件号码" :rules="validateRules.nameRules" v-model="currentItem.zjhm" :autoGrow="true"></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="12" lg="12">
                <bit-input label="资质证件全称" :rules="validateRules.nameRules" v-model="currentItem.zzzjqc"></bit-input>
              </v-col>
              <!-- <v-col cols="12" sm="12" md="12" lg="12">
                <bit-input label="合同号" :rules="validateRules.nameRules" v-model="currentItem.hth"></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="12" lg="12">
                <bit-input label="合同价款" :rules="validateRules.nameRules" v-model="currentItem.htjk" :autoGrow="true"></bit-input>
              </v-col> -->
              <v-col cols="12" sm="12" class="py-0">
                <v-autocomplete class='select_auto' label='总行名称' v-model="currentItem.zhmc" :items="zhmc" dense chips :value='zhmctext' :readonly="currentItem.zhmc!=''&&currentItem.zhmc!=null&&currentItem.zhmc!=undefined" clearable no-data-text='搜索不到相关数据'></v-autocomplete>
              </v-col>
              <v-col cols="12" sm="12" class="py-0">
                <v-autocomplete class='select_auto' label='开户行所在地:' v-model="currentItem.csmc" :items="csmd" dense chips :readonly="currentItem.csmc!=''&&currentItem.csmc!=null&&currentItem.csmc!=undefined" clearable no-data-text='搜索不到相关数据'></v-autocomplete>
              </v-col>
              <v-col cols="12" sm="12" md="12" lg="12">
                <v-autocomplete class='select_auto' label='开户银行:' :rules="validateRules.NOEmpty" v-model="currentItem.khyh" :items="bankArr" dense :readonly="currentItem.khyh!=''&&currentItem.khyh!=null&&currentItem.khyh!=undefined" clearable chips no-data-text='搜索不到相关数据'></v-autocomplete>
              </v-col>
              <v-col cols="12" sm="12" md="12" lg="12">
                <bit-input label="联行号" disabled v-model="currentItem.lhh"></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="12" lg="12">
                <bit-input label="银行账户" :rules="validateRules.NOEmpty" v-model="currentItem.yhzh"></bit-input>
              </v-col>
            </v-row>
          </v-form>
        </v-container>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="save">
            保存
          </v-btn>
          <v-btn color="primary" @click="cancel">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import validateRules from '@/common/validate-rules'
import jsPDF from 'jspdf';
export default {
  name: 'list',
  data() {
    return {
      //校验规则
      validateRules: {
        ...validateRules
      },
      hdxh: '',
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      csmd: [],
      zhmc: [],
      zhmcArr: [],
      zhmctext: '',
      bankArr: [],
      lhhArr: [],
      listData: [],
      dialog: false,
      valid: true,
      currentItem: {},
    };
  },
  watch: {
    'currentItem.zhmc': {
      deep: true,
      handler() {
        this.searchFn()
      }
    },
    'currentItem.csmc': {
      deep: true,
      handler() {
        this.searchFn()
      }
    },
    'currentItem.khyh': {
      deep: true,
      handler() {
        if (this.bankArr.length > 0) {
          this.currentItem.lhh = ''
          this.bankArr.forEach((item, index) => {
            if (item == this.currentItem.khyh) {
              this.currentItem.lhh = this.lhhArr[index]
            }
          })
        }
      }
    }
  },
  async mounted() {
    try {
      let csdmArr = JSON.parse(localStorage.getItem('tempSelectList')).csdm;
      this.zhmcArr = JSON.parse(localStorage.getItem('tempSelectList')).hbdm;
      csdmArr.forEach(item => {
        this.csmd.push(item.dicvalue)
      })
      this.zhmcArr.forEach(item => {
        this.zhmc.push(item.dickey)
      })
    } catch (e) {

    }
    this.hdxh = this.$route.query.ywxh
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      await this.listTypeFn();
      await this.getList()
    },
    listTypeFn() {
      this.headers = [
        { text: '单位序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dwxh' },
        { text: '单位全称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dwqch', },
        { text: '证件号码', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zjhm', },
        { text: '证件全称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zzzjqc', },
        { text: '开户银行', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'khyh' },
        { text: '联行号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'lhh' },
        { text: '银行账户', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'yhzh' },
        // { text: '合同号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hth' },
        // { text: '合同价款', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'htjk' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getList() {
      await this.$loading.show();
      let str = ''
      if (this.hdxh == 802020) {
        str = `/v2/business/query/fundSupervision/directory/${this.grInfo.dwinfo.dwqch}`
      } else {
        str = `/v2/business/query/fundSupervision/directory`
      }
      this.$http.get(str).then(async res => {
        console.log(res)
        this.listData = res.data ? res.data.filter(item => {
          if (item.sm) {
            item.csmc = item.sm.csmc
            item.lhh = item.sm.lhh
            item.zhmc = item.sm.zhmc
          }
          return item.businessStatus[0].ywmcxh == this.hdxh
        }) : []
        await this.$loading.hide();
      })
    },
    searchFn() {
      this.bankArr = []
      this.lhhArr = []
      if (this.currentItem.csmc == '' || this.currentItem.csmc == undefined) {
        return false
      }
      if ((this.currentItem.zhmc == '' || this.currentItem.zhmc == undefined)) {
        this.$message.error('总行名称不能为空!')
        return false
      }
      try {
        this.zhmcArr.forEach(item => {
          if (item.dickey == this.currentItem.zhmc) {
            this.currentItem.hbdm = item.dicvalue
          }
        })
        this.$loading.show()
        //先临时使用 /pay/getLhhInfo 后面改成 /clfzjjg/getLhhInfo
        this.$http.post('/pay/getLhhInfo', {
          zhmc: this.currentItem.zhmc,
          csmc: this.currentItem.csmc,
          hbdm: this.currentItem.hbdm,
        }).then(res => {
          if (res.length < 1) {
            this.$message.error('未搜索到支行数据!')
            return false
          }
          // this.bankArrObj = res
          this.bankArr = res.map(item => item.yhmc)
          this.bankArr.push('必特思维银行')
          this.lhhArr = res.map(item => item.lhh)
        })
      } catch (e) {
        this.bankArr.push('测试银行')
      }
    },
    openDialog(item) {
      if (item) {
        this.isAdd = false
        this.currentItem = JSON.parse(JSON.stringify(item))
      } else {
        this.isAdd = true
        this.currentItem = {}
      }
      this.dialog = true
    },
    cancel() {
      this.currentItem = {}
      this.dialog = false
    },
    save() {
      if (this.$refs.form.validate()) {
        let url = this.isAdd ? '/v2/business/create/fundSupervision/directory' : '/v2/business/update/fundSupervision/directory'
        let postData = this.isAdd ? {
          "dwqch": this.currentItem.dwqch,
          "zjhm": this.currentItem.zjhm,
          "zzzjqc": this.currentItem.zzzjqc,
          "khyh": this.currentItem.khyh,
          "yhzh": this.currentItem.yhzh,
          "sm": {
            zhmc: this.currentItem.zhmc,
            csmc: this.currentItem.csmc,
            lhh: this.currentItem.lhh,
          }
        } : {
            "dwqch": this.currentItem.dwqch,
            "zjhm": this.currentItem.zjhm,
            "zzzjqc": this.currentItem.zzzjqc,
            "khyh": this.currentItem.khyh,
            "yhzh": this.currentItem.yhzh,
            "ywbh": this.currentItem.ywbh,
            "dwxh": this.currentItem.dwxh,
            "sm": {
              zhmc: '',
              csmc: '',
              lhh: '',
            }
          }
        this.$http.post(url, postData).then(async res => {
          this.$message.success(`保存成功`);
          this.currentItem = ''
          this.dialog = false
          this.getList()
        })
      }
    },
    tijiao(item) {
      this.$confirm("提交后不可修改，是否继续?", [{
        text: "取消",
        onPress: () => {
        }
      },
      {
        text: "确认",
        onPress: () => {
          this.$loading.show();
          this.$api.submitData({ hdxh: 802020, ywbh: item.ywbh, yijian: "同意" }).then(res => {
            this.$message.success('提交成功')
            this.$loading.hide()
            this.getList()
          })
        }
      }
      ]);
    },
    shenhe(item) {
      this.$confirm("是否确认审核?", [{
        text: "取消",
        onPress: () => {
        }
      },
      {
        text: "确认",
        onPress: () => {
          this.$loading.show();
          this.$api.submitData({ hdxh: 802030, ywbh: item.ywbh, yijian: "同意" }).then(res => {
            this.$message.success('审核成功')
            this.$loading.hide()
            this.getList()
          })
        }
      }
      ]);
    },
    banjie(item) {
      this.$confirm("是否确认办结?", [{
        text: "取消",
        onPress: () => {
        }
      },
      {
        text: "确认",
        onPress: () => {
          this.$loading.show();
          this.$api.submitData({ hdxh: 802040, ywbh: item.ywbh, yijian: "同意" }).then(res => {
            this.$message.success('办结成功')
            this.$loading.hide()
            this.getList()
          })
        }
      }
      ]);
    },
  }
}
</script>

<style lang="scss" scoped>
.code-div-1 {
  outline: 1px solid transparent;
  width: 50px;
  height: 50px;
  position: fixed;
  top: calc(50% - 115px);
  right: 16px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}
.code-div-2 {
  outline: 1px solid #ccc;
  width: 250px;
  height: 280px;
  position: fixed;
  top: calc(50% - 115px);
  right: 16px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}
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
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.idcard-wrap {
  width: 80%;
  max-width: 400px;
  height: auto;
  background-color: #ffffff;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.idcard-wrap .message {
  display: flex;
  align-items: center;
}
.idcard-wrap .message .title {
  margin-left: 10px;
  height: 40px;
  line-height: 40px;
  font-size: 18px;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
}
.idcard-wrap .message .btn {
  color: #2196f3;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  margin-left: 5px;
  height: 40px;
  line-height: 40px;
  outline: none;
}
.closegpy {
  background: #f44336;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  height: 24px;
  width: 100px;
  line-height: 24px;
  outline: none;
  border-radius: 5px;
  margin-left: 50px;
}
.opengpy {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  height: 24px;
  width: 100px;
  line-height: 24px;
  outline: none;
  border-radius: 5px;
  margin-left: 50px;
}
.upload {
  margin: 10px 0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
.upload .delete {
  cursor: pointer;
  position: absolute;
  top: 15px;
  left: calc(50% + 50px);
  z-index: 2;
}
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
.file-wrap {
  display: flex;
  /* justify-content: space-around; */
  flex-direction: column;
  align-items: center;
  width: 40%;
  max-width: 300px;
  height: auto;
  background-color: #bdbdbd;
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.file {
  position: relative;
  display: inline-block;
  background: #ffffff;
  /* border: 1px solid #99d3f5; */
  border-radius: 6px;
  padding: 4px 12px;
  overflow: hidden;
  color: #000;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
  line-height: 20px;
  margin: 10px 0;
}
.file input {
  position: absolute;
  font-size: 100px;
  right: 0;
  top: 0;
  opacity: 0;
  cursor: pointer;
}
.submit {
  display: flex;
  width: 100%;
  height: 60px;
  justify-content: center;
  align-items: center;
}
.submit .btn {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 16px;
  text-align: center;
  height: 30px;
  width: 80px;
  line-height: 30px;
  outline: none;
  border-radius: 5px;
}
</style>
