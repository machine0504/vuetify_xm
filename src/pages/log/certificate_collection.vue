<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-input class="search-input bdcdyh" label="文件名称" placeholder="请输入文件名称" v-model="wjmc"></bit-input>
        <bit-select class="search-input type" label="收发类别" clearable noDefault v-model="sfbz" item-text="key" item-value="value" :items="sfbzArr"></bit-select>
        <v-select class="search-input type" label="收缴部门" multiple clearable noDefault v-model="sjbm" item-text="key" item-value="value" :items="sjbmArr"></v-select>
        <bit-input class="search-input bdcdyh" label="介质类别" placeholder="请输入介质类别" v-model="jzlb"></bit-input>
        <bit-input class="search-input bdcdyh" label="说明" placeholder="请输入说明" v-model="shm"></bit-input>
      </div>
      <div class="r">
        <bit-input class="search-input bdcdyh" label="模板名称" placeholder="请输入模板名称" v-model="mbmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="证件路径" placeholder="请输入证件路径" v-model="zjlj"></bit-input>
        <bit-input class="search-input bdcdyh" label="理论业务名称" placeholder="理论业务名称" v-model="llywmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="实际业务名称" placeholder="实际业务名称" v-model="sjywmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="活动名称" placeholder="活动名称" v-model="hdmc"></bit-input>
        <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="getList">
          查询
        </v-btn>
        <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="add">
          新建
        </v-btn>
      </div>
    </div>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.btns="{ item }">
            <v-btn class="ml-1 l0" color="primary" @click="edit(item)">
              修改
            </v-btn>
            <v-btn class="ml-1 l0" color="primary" @click="del(item)">
              删除
            </v-btn>
          </template>
        </v-data-table>
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="50%">
      <v-card>
        <v-card-text>
          <v-form ref="form">
            <bit-select :rules="formRules.NOEmpty" label="活动名称" clearable noDefault v-model="currentItem.ywmcxh" item-text="hdmc" item-value="ywdyxh" :items="ywListData" @change="hdmcChange"></bit-select>
            <bit-input disabled :rules="formRules.NOEmpty" auto-grow label="理论业务名称" v-model="currentItem.llywmc"></bit-input>
            <bit-input disabled :rules="formRules.NOEmpty" auto-grow label="实际业务名称" v-model="currentItem.sjywmc"></bit-input>
            <bit-input :rules="formRules.NOEmpty" auto-grow label="文件名称" v-model="currentItem.wjmc"></bit-input>
            <bit-select :rules="formRules.NOEmpty" label="收发类别" clearable noDefault v-model="currentItem.sfbz" item-text="key" item-value="value" :items="sfbzArr"></bit-select>
            <v-select :rules="formRules.NOEmpty" multiple label="收缴部门" clearable noDefault v-model="currentItem.sjbm" item-text="key" item-value="value" :items="sjbmArr"></v-select>
            <bit-input :rules="formRules.NOEmpty" auto-grow label="介质类别" v-model="currentItem.jzlb"></bit-input>
            <bit-input label="文件展示顺序号" v-model.number="currentItem.wjzssxh"></bit-input>
            <bit-input auto-grow label="说明" v-model="currentItem.shm"></bit-input>
            <bit-input :rules="formRules.NOEmpty" auto-grow label="模板名称" v-model="currentItem.mbmc"></bit-input>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red lighten-4" @click="()=>{dialog = false,currentItem = {},type='' }" rounded>取消</v-btn>
          <v-btn v-if="type=='edit'" color="blue lighten-4" rounded @click="saveEdit">
            保存
          </v-btn>
          <v-btn v-if="type=='add'" color="blue lighten-4" rounded @click="saveAdd">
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
  name: 'list',
  data() {
    return {
      formRules: formRules,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      ywListData: [],
      listData: [],
      wjmc: '',
      sfbz: '',
      sfbzArr: [{
        key: '收缴',
        value: '收缴'
      }, {
        key: '发放',
        value: '发放'
      }],
      jzlb: '',
      shm: '',
      mbmc: '',
      zjlj: '',
      llywmc: '',
      sjywmc: '',
      hdmc: '',
      sjbm: [],
      sjbmArr: [{
        key: '维修资金',
        value: '维修资金'
      }, {
        key: '住建',
        value: '住建'
      }, {
        key: '资规',
        value: '资规'
      }, {
        key: '税务',
        value: '税务'
      }],
      dialog: false,
      currentItem: {},
      type: '',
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
      this.listTypeFn();
      this.getYw();
      this.getList();
    },
    listTypeFn() {
      this.headers = [
        { text: '文件名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wjmc' },
        { text: '收发类别', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sfbz' },
        { text: '收缴部门', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjbm' },
        { text: '介质类别', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'jzlb' },
        { text: '说明', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'shm' },
        { text: '模板名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'mbmc' },
        { text: '理论业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'llywmc' },
        { text: '实际业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
      ]
    },
    async getYw() {
      this.$http.post("/ywdy/getYwLc", {}).then(async res => {
        this.ywListData = res
      })
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/dzzz/getDzzzdyList", {
        wjmc: this.wjmc,
        sfbz: this.sfbz,
        sjbm: this.sjbm.join(','),
        jzlb: this.jzlb,
        shm: this.shm,
        mbmc: this.mbmc,
        zjlj: this.zjlj,
        llywmc: this.llywmc,
        sjywmc: this.sjywmc,
        hdmc: this.hdmc,
      }).then(async res => {
        this.listData = res
        await this.$loading.hide();
      })
    },
    hdmcChange() {
      if (this.currentItem.ywmcxh) {
        let selectedObj = this.ywListData.filter(item => item.ywdyxh == this.currentItem.ywmcxh)[0]
        this.currentItem.hdmc = selectedObj.hdmc
        this.currentItem.sjywmc = selectedObj.sjywmc
        this.currentItem.llywmc = selectedObj.llywmc
      }
    },
    add() {
      this.type = 'add'
      this.currentItem = {}
      this.dialog = true
    },
    saveAdd() {
      if (!this.$refs.form.validate()) {
        return
      }
      this.$http.post("/dzzz/saveDzzzdy", {
        ...this.currentItem,
        sjbm: this.currentItem.sjbm.join(',')
      }).then(async res => {
        this.$message.success("保存成功")
        this.dialog = false
        this.currentItem = {}
        this.getList()
      })
    },
    edit(item) {
      this.type = 'edit'
      this.currentItem = {
        ...item,
        sjbm: item.sjbm.split(',')
      }
      this.dialog = true
    },
    saveEdit() {
      if (!this.$refs.form.validate()) {
        return
      }
      this.$http.post("/dzzz/updateDzzzdy", {
        ...this.currentItem,
        sjbm: this.currentItem.sjbm.join(',')
      }).then(async res => {
        this.$message.success("修改成功")
        this.dialog = false
        this.currentItem = {}
        this.getList()
      })
    },
    del(item) {
      this.$confirm("删除后无法恢复，是否确认删除？", [
        {
          text: "取消",
          onPress: () => {

          },
        },
        {
          text: "确认",
          onPress: () => {
            this.$http.post("/dzzz/deleteDzzzdy", {
              wjxh: item.wjxh,
            }).then(async res => {
              this.$message.success("删除成功")
              this.getList()
            })
          },
        }
      ])
    },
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
