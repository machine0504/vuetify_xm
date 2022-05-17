<template>
  <v-container fluid>
    <div class="add_group">
      <v-btn color="success" small @click="addDialog = true">新增分组</v-btn>
    </div>
    <v-card class="mx-auto" v-if="groupList.length > 0">
      <v-card-title class="text-h2">分组名称+展示顺序号</v-card-title>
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
              color="orange"
              style="margin-right: 16px"
              @click="editGroup(item.fzmc, item.zssxh, item.xh)"
            >
              修改
            </v-chip>
            <v-chip
              small
              text-color="white"
              color="error"
              @click="deleteGroup(item.xh)"
              style="margin-right: 16px"
            >
              删除
            </v-chip>
            <v-chip
              small
              text-color="white"
              color="#6595f4"
              @click="selectMenu"
            >
              选择菜单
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
      editDialog:false,
      valid: true,
      fzmc: '',
      fzzssxh: '',
      rules: [(v) => !!v || '不能为空'],
    }
  },
  created() {
    /*获取分组列表*/
    this.$http.post('/ywdyfz/getList', {}).then((res) => {
      console.log(res)
      this.groupList = res
    })
  },
  methods: {
    /*添加分组*/
    addGroup() {
      if (this.$refs.form.validate()) {
        this.$http
          .post('/ywdyfz/add', {
            fzmc: this.fzmc,
            zssxh: this.fzzssxh,
          })
          .then((res) => {
            this.addDialog = false
            console.log(res)
          })
      }
    },
    /*修改分组*/
    editGroup(fzmc, zssxh, xh) {
      this.$http
        .post('/ywdyfz/update', {
          fzmc: fzmc,
          zssxh: zssxh,
          xh: xh,
        })
        .then((res) => {
          console.log(res)
        })
    },
    /*删除分组*/
    deleteGroup(xh) {
      this.$http
        .post('/ywdyfz/delete', {
          xh: xh,
        })
        .then((res) => {
          console.log(res)
        })
    },
    /*跳转设置菜单界面*/
    selectMenu() {},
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