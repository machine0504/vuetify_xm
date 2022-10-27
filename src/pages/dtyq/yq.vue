<template>
  <div class="table">
    <v-dialog v-model="flag" max-width="90%">
      <v-card>
      <v-card-text style='padding-top:20px'>
          <v-form ref="submit_form" >
              <v-textarea rows="1" auto-grow v-model="editDetail.yqbt"   label="请输入页签标题" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="editDetail.yqms"  label="请输入页签描述" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="editDetail.mhgs"  label="请输入页签每行个数" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="editDetail.yqsx"   label="请输入页签显示顺序" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="editDetail.suym"   label="请输入页签所属页面" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="editDetail.sm"   label="请输入说明" ></v-textarea>
          </v-form>
      </v-card-text>
      <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn  class='huituianniu' rounded @click="flag=false">取消</v-btn>
          <v-btn style='margin-left:30px'  class='tijiaoanniu' rounded @click="editYq()">
            确定
          </v-btn>
      </v-card-actions>
      </v-card>
    </v-dialog>
   
    <div class="add">
      <table>
        <thead>
          <tr>
            <th>页签标题</th>
            <th>页签描述</th>
            <th>页签每行个数</th>
            <th>页签显示顺序</th>
            <th>所属页面</th>
            <th>说明</th>
            <th>操作</th>
            <th>所属页面</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <input type="text" v-model="yqbt">
            </td>
            <td>
              <input type="text" v-model="yqms">
            </td>
            <td>
              <input type="text" v-model="mhgs">
            </td>
            <td>
              <input type="text" v-model="yqsx">
            </td>
            <td>
              <input type="text" v-model="suym">
            </td>
            <td>
              <input type="text" v-model="sm">
            </td>
            <td>
              <input type="button" @click="add()" value="新增" />
            </td>
            <td>
              <input type="number" v-model.number="ssym">
            </td>
            <td>
              <input type="button" value="查询" @click="getAll()" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ymtable">
      <table>
        <thead>
          <tr>
            <th>页签序号</th>
            <th>页签标题</th>
            <th>页签描述</th>
            <th>页签每行个数</th>
            <th>页签顺序</th>
            <th>所属页面</th>
            <th>说明</th>
            <th>注销记录</th>
            <th>被注销记录</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(yq,index) in lists" :key="index">
            <td v-text="yq.yqxh" @click="jinru(yq.yqxh)"></td>
            <td v-text="yq.yqbt"></td>
            <td v-text="yq.yqms"></td>
            <td v-text="yq.mhgs"></td>
            <td v-text="yq.yqsx"></td>
            <td v-text="yq.suym"></td>
            <td v-text="yq.sm"></td>
            <td v-text="yq.zxjl"></td>
            <td v-text="yq.bzxjl"></td>
            <td>
              <input type="button" @click="updateYq(yq)" value="编辑" />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <input type="button" @click="deleteYq(yq.yqxh)" value="删除" />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <input type="button" @click="copyYq(yq)" value="复制" />
            </td>
          </tr>
        </tbody>
      </table>
      <div class="page">
        <input type="button" value="上页" @click="prePage()">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <input type="button" value="下页" @click="nextPage()">
      </div>

    </div>

  </div>
</template>

<script>

export default {
  data() {
    return {
      lists: [],
      yqbt: '',
      yqms: '',
      mhgs: null,
      yqsx: null,
      suym: null,
      sm: '',
      currentPage: 1,
      pageSize: 10,
      pageTotal: 1,
      ssym: "",
      flag: false,
      editDetail: {}
    }
  },
  watch: {
    ssym() {
      this.pageTotal = 1
    }
  },
  mounted() {
    if(this.$route.query.query){
       this.ssym = this.$route.query.query
    }
    this.getAll()
    
  },
  create() {

  },
  methods: {
    jinru(yq){
                this.$router.push({
                    path:"/dtyq/fzxx",
                    query:{
                        query:yq
                    }
                })
            },
    getAll() {
      // 查询数据库
      let data = {
        currentPage: this.currentPage,
        pageSize: this.pageSize,
        ssym: this.ssym ? this.ssym : null
      }
      // 查询数据库
      this.$http.post("/dtyq/yq/all", data).then((res) => {
        // 拿到数据
        if (res != null) {
          // 拿到集合
          this.lists = res.rows;
          this.pageTotal = res.pageTotal;
        }
      })
    },
    add() {
      let param = {
        yqbt: this.yqbt,
        yqms: this.yqms,
        mhgs: this.mhgs,
        yqsx: this.yqsx,
        suym: this.suym,
        sm: this.sm
      };
      // 将数据置为空
      this.yqbt = "";
      this.yqms = "";
      this.mhgs = null;
      this.yqsx = null;
      this.suym = null;
      this.sm = "";
      this.$http.post("/dtyq/yq/save", param).then((res) => {
        if (res != null) {
          this.pageTotal = res.pageTotal;
          alert("保存成功");
          // 将数据放入集合
          this.getAll();
        }
      });
    },
    copyYq(yq) {
      this.$http.post("/dtyq/yq/copy", yq).then((res) => {
        if (res != null) {
          // 重新请求
          this.getAll();
          alert(res.msg)
        }
      });
    },
    deleteYq(yqxh) {
      this.$http.delete("/dtyq/yq/delete/" + yqxh).then((res) => {
        if (res != null) {
          // 重新请求
          this.getAll();
          alert(res.msg)
        }
      });
    },
    updateYq(yq) {
      this.editDetail = {
        yqxh: yq.yqxh,
        yqms: yq.yqms,
        yqsx: yq.yqsx,
        yqbt: yq.yqbt,
        sm: yq.sm,
        suym: yq.suym,
        mhgs: yq.mhgs
      };
      console.log(this.editDetail)
      // 显示弹框
      this.flag = true;

    },
    editYq() {
      // 关闭
      this.flag = false;
      this.$http.post("/dtyq/yq/update", this.editDetail)
        .then((res) => {
          if (res != null) {
            alert("编辑成功")
            // 重置编辑
            this.editDetail = {};
            // 再次请求
            this.getAll();
          }
        });
    },
    nextPage() {
      let data = {
        currentPage: this.currentPage += 1,
        pageSize: this.pageSize,
        ssym: this.ssym ? this.ssym : null
      }
      if (this.currentPage > this.pageTotal) {
        this.currentPage = this.pageTotal;
      }
      if (data.currentPage > this.pageTotal) {
        data.currentPage = this.pageTotal;
      }
      this.$http.post("/dtyq/yq/all", data).then((res) => {
        console.log(res)
        // 拿到数据
        if (res !== null) {
          // 拿到集合
          this.lists = res.rows;
          console.log(this.lists)
        }
      });
    },
    prePage() {
      let data = {
        currentPage: this.currentPage -= 1,
        pageSize: this.pageSize,
        ssym: this.ssym ? this.ssym : null
      }
      if (this.currentPage === 0) {
        this.currentPage = 1;
      }
      if (data.currentPage === 0) {
        data.currentPage = 1;
      }
      this.$http.post("/dtyq/yq/all", data).then((res) => {
        console.log(res)
        // 拿到数据
        if (res !== null) {
          // 拿到集合
          this.lists = res.rows;
          console.log(this.lists)
        }
      });
    }
  }
}
</script>

<style scoped>
.content {
  background-color: beige;
  left: 40%;
  position: fixed;
  background-position: center;
  top: 30%;
  width: 500px;
  height: 500px;
  z-index: 25;
}
.content input[type="button"] {
  width: 70px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}

.content p {
  margin-right: 20px;
}

.content input {
  width: 150px;

  padding: 5px 10px;

  font-size: 14px;

  border-radius: 4px;

  outline: none;

  border: 1px solid #aaa;
}
.add {
  text-align: center;
}

.ymtable {
  text-align: center;
}
.table.ymtable table tr td a {
  color: #369;

  text-decoration: none;
}
.table .ymtable {
  padding: 20px;
}

.table .ymtable table {
  width: 100%;

  border: 1px solid #ccc;

  border-collapse: collapse;
}

.table .ymtable table tr td,
.table .ymtable table tr th {
  padding: 10px;

  border: 1px solid #ccc;

  text-align: center;

  font-size: 14px;

  line-height: 14px;
}

.table .ymtable table tr td a {
  color: #369;

  text-decoration: none;
}

.table .ymtable table .firstCol {
  width: 50px;
}
.table {
  width: 100%;

  margin: 50px auto;

  border: 1px solid #ccc;

  border-radius: 5px;
}

.table .add {
  border-bottom: 1px solid #ccc;

  padding: 20px;
}

.table .add label {
  margin-right: 20px;
}

.table .add input {
  width: 150px;

  padding: 5px 10px;

  font-size: 14px;

  border-radius: 4px;

  outline: none;

  border: 1px solid #aaa;
}

.table .add input[type="button"] {
  width: 70px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}

.table .add .xz {
  margin-left: 50px;
}
.table .ymtable input[type="button"] {
  width: 70px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}
.ymtable.page input[type="button"] {
  width: 80px;

  background-color: rgb(50, 120, 180);

  padding: 5px 20px;

  letter-spacing: 5px;

  color: #eee;
}
</style>