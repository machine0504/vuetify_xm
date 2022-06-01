<template>
  <v-container fluid>
    <div class="add_group">
      <v-btn color="success" small @click="addDialog = true">新增分组</v-btn>
    </div>
    <v-card class="mx-auto" v-if="groupList.length > 0">
      <v-card-title class="text-h2"
        >菜单分组名称+菜单分组展示顺序号</v-card-title
      >
      <v-list flat>
        <v-list-item-group v-model="model" color="#6595f4">
          <v-list-item v-for="(item, i) in groupList" :key="i">
            <v-list-item-icon>
              <v-icon>mdi-folder</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="item.fzmc"></v-list-item-title>
            </v-list-item-content>
            <v-list-item-content>
              <v-list-item-title v-text="item.zssxh"></v-list-item-title>
            </v-list-item-content>
            <v-chip
              small
              text-color="white"
              color="success"
              style="margin-right: 16px"
              @click="editMenu(item.xh)"
            >
              修改菜单
            </v-chip>
            <v-chip
              small
              text-color="white"
              color="primary"
              @click="selectMenu(item.xh)"
              style="margin-right: 16px"
            >
              添加菜单
            </v-chip>
            <v-chip
              small
              text-color="white"
              color="orange"
              style="margin-right: 16px"
              @click="openEditDialog(item.fzmc, item.zssxh, item.xh)"
            >
              修改分组
            </v-chip>
            <v-chip
              small
              text-color="white"
              color="error"
              @click="deleteGroup(item.xh)"
              style="margin-right: 16px"
            >
              删除分组
            </v-chip>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-card>
    <v-dialog
      v-model="addDialog"
      transition="dialog-bottom-transition"
      max-width="600"
    >
      <v-card>
        <v-card-text>
          <v-form v-model="valid" lazy-validation ref="form">
            <v-row>
              <v-col cols="12">
                <v-text-field
                  prepend-icon="mdi-folder"
                  placeholder="请输入分组名称"
                  v-model="fzmc"
                  :rules="rules"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  prepend-icon="mdi-format-list-numbered"
                  placeholder="请输入分组展示顺序号"
                  v-model="fzzssxh"
                  :rules="rules"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn @click="addGroup" small color="success">确认</v-btn>
          <v-btn @click="addDialog = false" small color="error">取消</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="editDialog"
      transition="dialog-bottom-transition"
      max-width="600"
    >
      <v-card>
        <v-card-text>
          <v-form v-model="valid" lazy-validation ref="form">
            <v-row>
              <v-col cols="12">
                <v-text-field
                  prepend-icon="mdi-folder"
                  placeholder="请编辑分组名称"
                  v-model="fzmc"
                  :rules="rules"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  prepend-icon="mdi-format-list-numbered"
                  placeholder="请编辑分组展示顺序号"
                  v-model="fzzssxh"
                  :rules="rules"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn @click="editGroup" small color="success">确认</v-btn>
          <v-btn @click="editDialog = false" small color="error">取消</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      /*分组列表*/
      groupList: [],
      model: 0,
      addDialog: false,
      editDialog: false,
      valid: true,
      fzmc: '',
      fzzssxh: '',
      fzxh: '',
      rules: [(v) => !!v || '不能为空'],
    }
  },
  created() {
    this.getGroupList()
  },
  methods: {
    /*获取分组列表*/
    async getGroupList() {
      await this.$http.post('/ywdyfz/getList', {}).then((res) => {
        console.log(res)
        this.groupList = this.arraySort(res,'zssxh')       
      })
    },
    /*自定义排序方法*/
    arraySort(array,key) {
      return array.sort((a,b)=>{
        var x=a[key]
        var y=b[key]
        return ((x<y)?-1:((x>y)?1:0))
      })
    },
    /*打开编辑对话框*/
    openEditDialog(fzmc, zssxh, xh) {
      this.editDialog = true
      this.fzmc = fzmc
      this.fzzssxh = zssxh
      this.fzxh = xh
    },
    /*添加分组*/
    async addGroup() {
      if (this.$refs.form.validate()) {
        await this.$http
          .post('/ywdyfz/add', {
            fzmc: this.fzmc,
            zssxh: this.fzzssxh,
          })
          .then(async (res) => {
            this.addDialog = false
            await this.getGroupList()
          })
      }
    },
    /*修改分组*/
    async editGroup() {
      await this.$http
        .post('/ywdyfz/update', {
          fzmc: this.fzmc,
          zssxh: this.fzzssxh,
          xh: this.fzxh,
        })
        .then(async (res) => {
          this.fzmc = ''
          this.fzzssxh = ''
          this.fzxh = ''
          this.editDialog = false
          await this.getGroupList()
        })
    },
    /*删除分组*/
    async deleteGroup(xh) {
      await this.$http
        .post('/ywdyfz/delete', {
          xh: xh,
        })
        .then(async (res) => {
          await this.getGroupList()
        })
    },
    /*跳转设置菜单界面*/
    selectMenu(hdfzxh) {
      this.$router.push(`/user/selectmenu?hdfzxh=${hdfzxh}`)
    },
    /*跳转定义菜单界面*/
    editMenu(hdfzxh) {
      this.$router.push(`/user/editMenu?hdfzxh=${hdfzxh}`)
    },
  },
}
</script>
<style scoped>
.add_group {
  padding: 12px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  height: auto;
}
</style>