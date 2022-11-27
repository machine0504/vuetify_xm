<template>
  <div class='hz-content'>
    <div class='hz-secondarya'>
      <v-card class='hz-card'>
        <div class='search'>
          <bit-input class="hz-input" style="margin-left:20px;width:250px !important" label="用户名称" v-model="grqch"></bit-input>
          <bit-input class="hz-input" style="margin-left:20px;width:300px !important" label="证件号码" v-model="zjhm"></bit-input>
          <bit-input class="hz-input" style="margin-left:20px;width:320px !important" label="单位全称" v-model="dwqch"></bit-input>
          <span style="display: flex;justify-content: center;align-items: center;">
            <button class='primary-btn' @click="getList()">查询</button>
            <button class='exit-btn' @click="reset">重置</button>
          </span>
        </div>
        <div class='table-box'></div>
        <v-data-table :headers="headers" :items="listData" style="margin-top:20px" class="elevation-1" disable-pagination hide-default-footer>
          <template v-slot:item.btns="{ item }">
            <v-btn class="ml-1 l0" color="primary" @click="edit(item)">
              修改手机号
            </v-btn>
          </template>
        </v-data-table>
        <bit-pagenation :total="tablePageData.total" :pageSize="tablePageData.pageSize" :currentPage="tablePageData.currPageNo" @sizeChange="handleSizeChange" @currentPageChange="handleCurrentPageChange"></bit-pagenation>
      </v-card>
      <v-dialog v-model="dialog" max-width="50%">
        <v-card style="padding-top:30px;">
          <v-card-text>
            <v-form ref="form">
              <bit-input auto-grow :rules="mobileRules" label="请输入新的手机号" v-model="newLxdh"></bit-input>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <button class='exit-btn' @click="()=>{dialog = false,currentItem = {}}" rounded>取消</button>
            <button class='primary-btn' rounded @click="saveEdit">
              保存
            </button>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </div>
</template>

<script>
export default {
  name: 'hztable',
  mounted() {
    this.getList()
  },
  data() {
    return {
      headers: [{ text: '用户名称', align: 'center', value: 'grqch' },
      { text: '证件号码', align: 'center', value: 'zjhm' },
      { text: '证件类型', align: 'center', value: 'zjlb' },
      { text: '单位全称', align: 'center', value: 'dwqch' },
      { text: '联系电话', align: 'center', value: 'lxdh' },
      { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }],
      listData: [],
      grqch: '',
      zjhm: '',
      dwqch: '',
      dialog: false,
      currentItem: '',
      mobileRules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      newLxdh: '',
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 10, //每页显示多少
        total: 0 //总数
      },
    }
  },
  methods: {
    getList() {
      this.$http.post('/v1/user/findUsers', {
        grqch: this.grqch,
        zjhm: this.zjhm,
        dwqch: this.dwqch,
        currPageNo: this.tablePageData.currPageNo,
        pageSize: this.tablePageData.pageSize,
      }).then(res => {
        this.tablePageData.total = res.total
        this.listData = res.rows
      })
    },
    reset() {
      this.grqch = ''
      this.zjhm = ''
      this.dwqch = ''
      this.tablePageData = {
        currPageNo: 1,
        pageSize: 10,
        total: 0
      },
        this.getList()
    },
    edit(item) {
      this.currentItem = item
      this.newLxdh = item.lxdh
      this.dialog = true
    },
    saveEdit() {
      if (this.$refs.form.validate()) {
        this.$http.post('/v1/user/updateUserMobile', {
          ...this.currentItem,
          lxdh: this.newLxdh
        }).then(res => {
          this.$message.success('修改成功')
          this.dialog = false
          this.getList()
        })
      }
    },
    handleSizeChange(val) {
      this.tablePageData.pageSize = val
      this.tablePageData.currPageNo = 1
      this.getList()
    },
    handleCurrentPageChange(val) {
      this.tablePageData.currPageNo = val
      this.getList()
    },
  },
}
</script>

<style lang="scss" scoped>
.hz-content {
  background: #252e4f;
  width: 100%;
  height: 100%;
  padding-right: 10px;

  box-sizing: border-box;
}
.hz-secondarya {
  width: 100%;
  height: 100%;
  background: #f0f0f0;
  border-radius: 10px 10px 0 0;
  box-sizing: border-box;
  padding: 20px;
}
.hz-card {
  width: 100%;
  padding-top: 10px;
}
.search {
  height: 50px;
  width: 100%;
  padding-left: 40px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.hz-input {
  height: 40px !important;
  width: 300px !important;
  padding: 0px;
  margin: 0px;
  float: left;
  ::v-deep.v-input__control {
    height: 40px !important;
  }
  ::v-deep.v-text-field__details {
    display: none;
  }
  ::v-deep.v-input__slot {
    margin: 0px;
    height: 38px;
    border: 1px solid #cccccc;
    border-radius: 8px;
  }
  ::v-deep.v-input__slot::before {
    display: none;
  }
  ::v-deep.v-text-field__slot::after {
    display: none;
  }
  ::v-deep.v-text-field__slot {
    height: 38px;
  }
}
::v-deep.v-input input {
  max-height: 38px;
  padding-left: 20px;
}
.primary-btn {
  width: 70px;
  height: 38px;
  background: #3c79fa;
  border-radius: 8px 8px 8px 8px;
  font-size: 16px;
  font-family: Microsoft YaHei-Regular, Microsoft YaHei;
  font-weight: 400;
  color: #ffffff;
  margin-left: 20px;
}
.exit-btn {
  width: 70px;
  height: 38px;
  background: #06c170;
  border-radius: 8px 8px 8px 8px;
  font-size: 16px;
  font-family: Microsoft YaHei-Regular, Microsoft YaHei;
  font-weight: 400;
  color: #ffffff;
  margin-left: 20px;
}
</style>