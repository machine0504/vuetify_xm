<template>
  <div class="table">
    <v-dialog v-model="isShow" max-width="90%">
      <v-card>
      <v-card-text style='padding-top:20px'>
          <v-form ref="submit_form" >
              <v-textarea rows="1" auto-grow v-model="ziduanData.zdzwmc"   label="字段中文名称" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="ziduanData.zdywmc"  label="字段英文名称" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="ziduanData.zdsx" label="字段顺序" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="ziduanData.ssfz"   label="所属分组" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="ziduanData.xslx"   label="显示类型" ></v-textarea>
              <v-textarea rows="1" auto-grow v-model="ziduanData.sm"   label="说明" ></v-textarea>
          </v-form>
      </v-card-text>
      <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn  class='huituianniu' rounded @click="isShow=false">取消</v-btn>
          <v-btn style='margin-left:30px'  class='tijiaoanniu' rounded @click="updateZd()">
            确定
          </v-btn>
      </v-card-actions>
      </v-card>
    </v-dialog>
   
    
    <!-- 新增区域 -->
    <div class="insert">
      <table>
        <thead>
          <tr>
            <th>字段中文名称</th>
            <th>字段英文名称</th>
            <th>字段顺序</th>
            <th>所属分组</th>
            <th>显示类型</th>
            <th>说明</th>
            <th>操作</th>
            <th>所属分组</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <input type="text" v-model="zdzwmc">
            </td>
            <td>
              <input type="text" v-model="zdywmc">
            </td>
            <td>
              <input type="text" v-model="zdsx">
            </td>
            <td>
              <input type="text" v-model="ssfz">
            </td>
            <td>
              <input type="text" v-model="xslx">
            </td>
            <td>
              <input type="text" v-model="sm">
            </td>
            <td>
              <input type="button" @click="insert()" value="新增" />
            </td>
            <td>
              <input type="number" v-model.number="ssfz_search">
            </td>
            <td>
              <input type="button" value="查询" @click="getAll()" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- 显示区域 -->
    <div class="zdtable">
      <table>
        <thead>
          <tr>
            <th>字段序号</th>
            <th>字段中文名称</th>
            <th>字段英文名称</th>
            <th>字段顺序</th>
            <th>所属分组</th>
            <th>显示类型</th>
            <th>说明</th>
            <th>注销记录</th>
            <th>被注销记录</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(zd,index) in this.listData" :key="index">
            <td v-text="zd.zdxh"></td>
            <td v-text="zd.zdzwmc"></td>
            <td v-text="zd.zdywmc"></td>
            <td v-text="zd.zdsx"></td>
            <td v-text="zd.ssfz"></td>
            <td v-text="zd.xslx"></td>
            <td v-text="zd.sm"></td>
            <td v-text="zd.zxjl"></td>
            <td v-text="zd.bzxjl"></td>
            <td>
              <input type="button" @click="editZd(zd)" value="编辑" />
              <input type="button" @click="deleteZd(zd.zdxh)" value="删除" />
              <input type="button" @click="copyZd(zd)" value="复制" />
            </td>
          </tr>
        </tbody>
      </table>
      <!-- 分页按钮 -->
      <div class="page">
        <input type="button" value="上页" @click="prePage()">
        <input type="button" value="下页" @click="nextPage()">
      </div>
    </div>
  </div>

</template>

<script>
export default {
  data() {
    return {
      zdzwmc: "",
      zdywmc: "",
      zdsx: null,
      ssfz: null,
      xslx: "",
      sm: "",
      //接口返回参数
      listData: [],
      isShow: false,
      currentPage: 1,
      pageSize: 10,
      pageTotal: 1,
      ssfz_search: "",
      ziduanData: {}
    };
  },
  watch: {
    ssfz_search() {
      this.pageTotal = 1
    }
  },
  mounted() {
     if(this.$route.query.query){
     this.ssfz_search = this.$route.query.query
    }
    this.getAll()
  },
  create() { },
  methods: {
    getAll() {
      // 查询分页参数
      let data = {
        currentPage: this.currentPage,
        pageSize: this.pageSize,
        ssfz: this.ssfz_search ? this.ssfz_search : null
      }
      let jsonParam = JSON.stringify(data);
      console.log(jsonParam)
      this.$http.post("/dtyq/ziduan/all", data).then((res) => {
        console.log(res);
        if (res !== null) {
          // 拿到数据
          this.listData = res.rows;
          this.pageTotal = res.pageTotal;
         
        }
      });
    },
    insert() {
      let ziduan = {
        zdzwmc: this.zdzwmc,
        zdywmc: this.zdywmc,
        zdsx: this.zdsx,
        ssfz: this.ssfz,
        xslx: this.xslx,
        sm: this.sm
      };
      // 将数据置为空
      this.zdzwmc = "";
      this.zdywmc = "";
      this.zdsx = null;
      this.ssfz = null;
      this.xslx = "";
      this.sm = "";
      this.$http.post("/dtyq/ziduan/save", ziduan).then((res) => {
        console.log(res)
        if (res !== null) {
          console.log(res + "==========");
          alert("字段数据保存成功");
          // 刷新listData集合
          this.getAll();
        }
      });
    },
    copyZd(zd) {
      this.$http.post("/dtyq/ziduan/copy", zd).then((res) => {
        if (res != null) {
          // 重新请求
          this.getAll();
          alert(res.msg)
        }
      });
    },
    updateZd() {
      // 更新字段
      this.isShow = false;
      this.$http.post("/dtyq/ziduan/update", this.ziduanData)
        .then((res) => {
          if (res != null) {
            alert("更新成功");
            // 刷新listData集合
            this.getAll();
          }
        });
      // 重置字段编辑内容
      this.ziduanData = {};
    },
    deleteZd(zdxh) {
      this.$http.delete("/dtyq/ziduan/delete/" + zdxh).then((res) => {
        if (res !== null) {
          console.log(res)
          alert(res.msg);
          // 刷新listData集合
          this.getAll();
        }
      });
    },
    editZd(zd) {
      console.log(zd);
      this.ziduanData = {
        zdxh: zd.zdxh,
        zdzwmc: zd.zdzwmc,
        zdywmc: zd.zdywmc,
        zdsx: zd.zdsx,
        ssfz: zd.ssfz,
        xslx: zd.xslx,
        sm: zd.sm
      };
      // 显示编辑&更新框
      this.isShow = true;
    },
    nextPage() {
      let data = {
        currentPage: this.currentPage += 1,
        pageSize: this.pageSize,
        ssfz: this.ssfz_search ? this.ssfz_search : null
      }
      if (this.currentPage > this.pageTotal) {
        this.currentPage = this.pageTotal;
      }
      if (data.currentPage > this.pageTotal) {
        data.currentPage = this.pageTotal;
      }
      this.$http.post("/dtyq/ziduan/all", data).then((res) => {
        console.log(res);
        if (res !== null) {
          // 拿到数据
          this.listData = res.rows;
          console.log(this.listData);
        }
      });
    },
    prePage() {
      let data = {
        currentPage: this.currentPage -= 1,
        pageSize: this.pageSize,
        ssfz: this.ssfz_search ? this.ssfz_search : null
      }
      if (this.currentPage === 0) {
        this.currentPage = 1;
      }
      if (data.currentPage === 0) {
        data.currentPage = 1;
      }
      this.$http.post("/dtyq/ziduan/all", data).then((res) => {
        console.log(res);
        if (res !== null) {
          // 拿到数据
          this.listData = res.rows;
          console.log(this.listData);
        }
      });
    }
  }
}

</script>

<style scoped>
.page {
  position: relative;
}
.content {
  background-color: #fff;
  left: 100px;
  position: fixed;
  top: 30%;
  width: 1000px;
  height: 300px;
  z-index: 25;
  border: 1px solid #000;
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
  width: 700px;
  padding: 5px 10px;
  font-size: 14px;
  border-radius: 4px;
  outline: none;
  border: 1px solid #aaa;
}

.insert {
  text-align: center;
}

.zdtable {
  text-align: center;
}

.table.zdtable table tr td a {
  color: #369;
  text-decoration: none;
}

.table .zdtable {
  padding: 20px;
}

.table .zdtable table {
  width: 100%;
  border: 1px solid #ccc;
  border-collapse: collapse;
}

.table .zdtable table tr td,
.table .zdtable table tr th {
  padding: 10px;
  border: 1px solid #ccc;
  text-align: center;
  font-size: 14px;
  line-height: 14px;
}

.table .zdtable table tr td a {
  color: #369;
  text-decoration: none;
}

.table .zdtable table .firstCol {
  width: 50px;
}

.table {
  width: 100%;
  margin: 50px auto;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.table .insert {
  border-bottom: 1px solid #ccc;
  padding: 5px;
}

.table .insert label {
  margin-right: 20px;
}

.table .insert input {
  width: 100px;
  padding: 5px 5px;
  font-size: 14px;
  border-radius: 4px;
  outline: none;
  border: 2px solid #aaa;
}

.table .insert input[type="button"] {
  width: 70px;
  background-color: rgb(50, 120, 180);
  letter-spacing: 5px;
  color: #eee;
}

.table .insert .xz {
  margin-left: 50px;
}

.table .zdtable input[type="button"] {
  width: 70px;
  background-color: rgb(50, 120, 180);
  padding: 5px 20px;
  letter-spacing: 5px;
  color: #eee;
}

.zdtable.page input[type="button"] {
  width: 80px;
  background-color: rgb(50, 120, 180);
  padding: 5px 20px;
  letter-spacing: 5px;
  color: #eee;
}
</style>