<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-input class="search-input bdcdyh" label="理论业务名称" placeholder="请输入理论业务名称" v-model="llywmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="实际业务名称" placeholder="请输入实际业务名称" v-model="sjywmc"></bit-input>
        <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="getList">
          查询
        </v-btn>
      </div>
    </div>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-treeview :items="listData" hoverable rounded>
          <template v-slot:prepend="{ item }">
            <v-icon v-if="item.fjywdyxh" color="#1876d3">
              mdi-brightness-1
            </v-icon>
          </template>
          <template v-slot:append="{ item }">
            <v-icon v-if="item.fjywdyxh" @click="edit(item)" color="#1876d3">
              mdi-pencil
            </v-icon>
            <!-- <v-icon v-if="item.fjywdyxh" @click="edit(item)" color="#1876d3" style="margin-left:20px;">
              mdi-delete
            </v-icon> -->
          </template>
        </v-treeview>
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="90%">
      <v-card>
        <v-card-title>
          修改定义
        </v-card-title>
        <v-card-text>
          <bit-input auto-grow label="活动名称" v-model="currentItem.hdmc"></bit-input>
          <bit-input auto-grow label="业务办理时长" v-model="currentItem.ywblsc"></bit-input>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red lighten-4" @click="()=>{dialog = false,currentItem = {} }" rounded>取消</v-btn>
          <v-btn color="blue lighten-4" rounded @click="saveEdit">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: 'list',
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      listData: [],
      llywmc: '',
      sjywmc: '',
      dialog: '',
      currentItem: {},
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
      this.getList()
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/ywdy/getYwLc", {
        llywmc: this.llywmc,
        sjywmc: this.sjywmc,
      }).then(async res => {
        res.forEach(item => {
          item.name = item.hdmc
          item.children = item.zjds.sort((a, b) => {
            if (a.fjywdyxh != b.fjywdyxh) {
              return a.fjywdyxh - b.fjywdyxh
            } else {
              return a.ywdyxh - b.ywdyxh
            }
          }).map((item, index) => {
            item.name = (index + 1) + '.' + item.hdmc
            return item
          })
        })
        this.listData = res
        await this.$loading.hide();
      })
    },
    edit(item) {
      this.currentItem.ywdyxh = item.ywdyxh
      this.currentItem.hdmc = item.hdmc
      this.currentItem.ywblsc = item.ywblsc
      this.dialog = true
    },
    saveEdit() {
      this.$http.post("/ywdy/updateYwdy", {
        ywdyxh: this.currentItem.ywdyxh,
        hdmc: this.currentItem.hdmc,
        ywblsc: this.currentItem.ywblsc,
      }).then(async res => {
        this.$message.success("修改成功")
        this.dialog = false
        this.currentItem = {}
        this.init()
      })
    }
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
