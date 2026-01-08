<!-- [Element-UI] 使用了 el-time-picker 组件 -->
<template>
  <div class="page-list pa-4">
    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="add()" v-if="grInfo.dqdwlb.indexOf('住建') == -1&&grInfo.dqdwlb.indexOf('资规') == -1">
      新增预约
    </v-btn>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" no-data-text="未查询到任何数据" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.wt="{ item }">
            <span>{{item.wt? item.wt.length>20? item.wt.slice(0,60)+'...':item.wt:''}}</span>
          </template>
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="add(item)" v-if="grInfo.dqdwlb.indexOf('住建') !== -1||grInfo.dqdwlb.indexOf('资规') !== -1">
              查看详情
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="add(item)" v-if="grInfo.dqdwlb.indexOf('住建') == -1&&grInfo.dqdwlb.indexOf('资规') == -1">
              修改预约信息
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="error" @click="del(item)" v-if="grInfo.dqdwlb.indexOf('住建') == -1&&grInfo.dqdwlb.indexOf('资规') == -1">
              取消预约
            </v-btn>
          </template>
        </v-data-table>
      </div>
    </template>
    <v-dialog v-model="dialog" min-width="500" min-height="75%" persistent transition="dialog-bottom-transition" hide-overlay>
      <v-card>
        <v-card-title>
          <span class="headline">预约信息</span>
        </v-card-title>
        <v-card-text class="pa-1 pb-3 pt-1">
          <v-form ref="form" lazy-validation>
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12">
                <bit-select auto-grow :items='llywmcArr' :disabled="!canEdit()" :rules="formRules.NOEmpty" item-text="key" item-value="value" label="业务类型" v-model="currentAppointment.ywlx"></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12">
                <bit-input auto-grow label="预约人" :disabled="!canEdit()" v-model="currentAppointment.yyrxm" :rules="formRules.NOEmpty"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12">
                <bit-input auto-grow label="身份证号" :disabled="!canEdit()" v-model="currentAppointment.yyrsfzhm" :rules="formRules.NOEmpty"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12">
                <bit-input auto-grow label="联系电话" :disabled="!canEdit()" v-model="currentAppointment.yyrdhhm" :rules="formRules.NOEmpty"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12">
                <bit-input auto-grow label="办事大厅" :disabled="!canEdit()" v-model="currentAppointment.yydt" :rules="formRules.NOEmpty"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12">
                <bit-date label="预约日期" :disabled="!canEdit()" v-model="currentAppointment.yygzr" :rules="formRules.NOEmpty"></bit-date>
              </v-col>
              <v-col class="pa-0 px-2" cols="12">
                <span class="lable" style="font-size:16px;">预约时间:</span>
                <el-time-picker :disabled="!canEdit()" v-model="currentAppointment.yysjd" value-format="HH:mm" format="HH:mm" is-range :rules="formRules.NOEmpty" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间">
                </el-time-picker>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="cancel" v-if="!canEdit()">
            关闭
          </v-btn>
          <v-btn color="primary" @click="cancel" v-if="canEdit()">
            取消
          </v-btn>
          <v-btn color="primary" @click="save" v-if="canEdit()">
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  name: 'index',
  data() {
    return {
      formRules: formRules,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      listData: [],
      llywmcArr: [],
      dialog: false,
      currentAppointment: {},
    };
  },
  async mounted() {
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      await this.getYwlx()
      await this.listTypeFn();
      await this.getList()
    },
    listTypeFn() {
      this.headers = [
        { text: '业务类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywlx' },
        { text: '预约日期', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'yygzr', },
        { text: '预约时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'yysjd' },
        { text: '办事大厅', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'yydt' },
        { text: '状态', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zt' },
        { text: '号码', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hm' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/yyxx/findYyxxList", {}).then(async res => {
        this.listData = res;
        await this.$loading.hide();
      })
    },
    async getYwlx() {
      this.$http.get('/bms/search/getLlywmcMap').then(res => {
        let keyobj = JSON.parse(res)
        for (let i in keyobj) {
          let obj = {
            key: i,
            value: keyobj[i]
          }
          this.llywmcArr.push(obj)
        }
      })
    },
    add(item) {
      if (item) {
        this.currentAppointment = {
          ...item,
          yysjd: item.yysjd.split('-'),
        }
      } else {
        this.currentAppointment = {
          ywlx: '',
          yyrxm: this.grInfo.grqch,
          yyrsfzhm: this.grInfo.zjhm,
          yyrdhhm: this.grInfo.lxdh,
          yygzr: '',
          yysjd: '',
          yydt: '',
        }
      }
      this.dialog = true
    },
    del(item) {
      this.$confirm("确定要取消预约?", [
        { text: "取消", onPress: () => { }, },
        {
          text: "确定",
          onPress: () => {
            this.$http.post('/yyxx/deleteYyxxInfo', {
              ywbh: item.ywbh
            }).then(res => {
              this.$message.success(`取消成功！`);
              this.getList()
            })
          },
        },
      ]);
    },
    cancel() {
      this.currentAppointment = {}
      this.dialog = false
    },
    save() {
      if (!this.currentAppointment.yysjd) {
        this.$message.error('请选择预约时间段！')
      }
      if (this.$refs.form.validate()) {
        this.$http.post('/yyxx/saveYyxxInfo', {
          ...this.currentAppointment,
          yysjd: this.currentAppointment.yysjd.join('-'),
        }).then(async res => {
          this.$message.success(`预约成功`);
          this.currentAppointment = {}
          this.dialog = false
          this.getList()
        })
      }
    },
    canEdit() {
      if (this.grInfo.dqdwlb.indexOf('住建') == -1 && this.grInfo.dqdwlb.indexOf('资规') == -1) {
        return true
      } else {
        return false
      }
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
.lable {
  letter-spacing: 1px;
  padding-top: 5px;
  padding-right: 8px;
  padding-left: 4px;
  position: relative;
  min-width: 80px;
  text-align: justify;
  text-align-last: justify;
  color: #777778;
}
</style>
