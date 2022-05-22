<template>
  <v-container fluid>
    <v-card elevation="12">
      <v-toolbar color="primary" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>权限管理</v-toolbar-title>
      </v-toolbar>
      <v-treeview
        selectable
        selected-color="red"
        :items="items"
        @input="selectData"
        hoverable
        rounded
        v-model="itemKey"
      ></v-treeview>
      <!-- <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="success" @click="saveData">保存</v-btn>
      </v-card-actions> -->
    </v-card>
    <v-btn color="success" fab class="fab_btn" @click="saveData" small>
      保存
    </v-btn>
    <v-btn color="error" fab class="fab_btn_all" @click="allSelect" small>
      全选
    </v-btn>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    items: [],
    newarr: [],
    itemKey: [],
    //
    size_item: [],
  }),
  async created() {
    //如果dwxh存在 则表明是父级单位对子单位进行授权
    if (this.$route.query.dwxh) {
      await this.$http
        .post('/qx/menus/getMenus4fjdwsq', {
          dwxh: this.$route.query.dwxh,
          xtmc: '',
        })
        .then((res) => {
          this.items = res
          this.items.forEach((value) => {
            value.id = value.ywdyxh
            value.name = value.hdmc
            delete value.ywdyxh
            delete value.hdmc
            value.children.forEach((val) => {
              val.id = val.ywdyxh
              val.name = val.hdmc
              delete val.ywdyxh
              delete val.hdmc
            })
          })
        })
      await this.$http
        .post('/qx/management/getMenusByGrxh', {
          grxh: this.$route.query.grxh,
          xtmc: '',
        })
        .then((res) => {
          res = res.filter((item) => {
            let list = this.items.map((v) => v.id)
            return !list.includes(item)
          })
          this.itemKey = [...new Set(res)]
        })
    } else {
      //获取用户所有菜单
      await this.$http
        .post('/qx/management/menus/tree', {
          xtmc: this.$xtmc,
        })
        .then((res) => {
          this.items = res
          this.items.forEach((value) => {
            value.id = value.ywdyxh
            value.name = value.hdmc
            delete value.ywdyxh
            delete value.hdmc
            value.children.forEach((val) => {
              val.id = val.ywdyxh
              val.name = val.hdmc
              delete val.ywdyxh
              delete val.hdmc
            })
          })
        })
      //获取当前用户权限
      await this.$http
        .post('/qx/getGrantMenuIDsByGrxh', {
          xtmc: this.$xtmc,
          grxh: this.$route.query.grxh,
        })
        .then((res) => {
          res = res.filter((item) => {
            let list = this.items.map((v) => v.id)
            return !list.includes(item)
          })
          this.itemKey = [...new Set(res)]
        })
    }
  },
  methods: {
    selectData(e) {
      let newarr = []
      this.items.forEach((item) => {
        item.children.forEach((val) => {
          if (e.includes(val.id)) {
            newarr.push(item.id)
          }
        })
      })
      this.newarr = newarr.concat(e)
      this.newarr = [...new Set(this.newarr)]
    },
    //保存用户数据
    saveData() {
      if (this.$route.query.dwxh) {
        this.$http
          .post('/qx/management/grant/grantMenusForZdwcy', {
            grxh: this.$route.query.grxh,
            xtmc: '',
            ywdyxhs: this.newarr,
          })
          .then((res) => {
            this.$message.success('授权成功')
            this.$router.replace('/user/myunit')
          })
      } else {
        //单位管理员
        this.$http
          .post('/qx/grant2user', {
            targetUserIds: [this.$route.query.grxh],
            authList: this.newarr,
            xtmc: this.$xtmc,
          })
          .then((res) => {
            this.$message.success('授权成功')
            this.$router.replace('/user/myunit')
          })
      }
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
            this.items.forEach((v) => {
              allArr.push(v.id)
              v.children.forEach((m) => {
                allArr.push(m.id)
              })
            })
            allArr = [...new Set(allArr)]
            if (this.$route.query.dwxh) {
              this.$http
                .post('/qx/management/grant/grantMenusForZdwcy', {
                  grxh: this.$route.query.grxh,
                  xtmc: '',
                  ywdyxhs: allArr,
                })
                .then((res) => {
                  this.$message.success('授权成功')
                  this.$router.replace('/user/myunit')
                })
            } else {
              this.$http
                .post('/qx/grant2user', {
                  targetUserIds: [this.$route.query.grxh],
                  authList: allArr,
                  xtmc: this.$xtmc,
                })
                .then((res) => {
                  this.$message.success('授权成功')
                  this.$router.replace('/user/myunit')
                })
            }
          },
        },
      ])
    },
  },
}
</script>
<style scoped>
.fab_btn {
  position: fixed;
  top: 160px;
  right: 100px;
}
.fab_btn_all {
  position: fixed;
  top: 160px;
  right: 50px;
}
</style>