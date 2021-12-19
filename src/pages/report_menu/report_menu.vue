<template>
  <div class="table">
    <div class="ymtable">
      <!-- <div class="flex">
        <bit-select noDefault label="区划" v-model="qx" :items="qxList" item-text="dickey" item-value="dickey" clearable></bit-select>
        <bit-date label="开始时间" v-model="startTime" clearable :today="false"></bit-date>
        <bit-date label="结束时间" v-model="endTime" clearable :today="false"></bit-date>
      </div> -->
     <el-table ref="lpbTable" :data="list" border style="width:100%;margin-top: 10px">
        <el-table-column label="序号" prop="xh" width="50" align="center"></el-table-column>
        <el-table-column label="报表名称" prop="name" align="center"></el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template slot-scope="scope">
            <input type="button" @click="output(scope.row.path)" value="查询" />
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import { province } from '../../apis/ctt-xzqh'
// import bitSelect from '../../components/ui/bit-select/bit-select.vue'

export default {
  // components: { bitSelect },
  data() {
    return {
      list: [
        {
          xh: 1,
          name: "监管协议下全部楼栋信息",
          path: "1.监管协议下楼栋信息",
          param: "52133"
        },
        // {
        // 	name: "楼栋信息",
        // 	path: "2.楼栋信息",
        // 	param: "1240"
        // },
        // {
        //   name: "楼栋具体入账信息",
        //   path: "3.楼栋具体入账信息",
        //   param: "52135"
        // },
        // {
        //   name: "预售资金记账记录",
        //   path: "4.预售资金记账记录",
        //   param: "52140"
        // },
        // {
        //   name: "重点监管资金拨付列表",
        //   path: "5.重点监管资金拨付列表",
        //   param: "1230"
        // },
        // {
        //   name: "非重点监管资金拨付列表",
        //   path: "6.非重点监管资金拨付列表",
        //   param: "1220"
        // },
        {
          xh: 2,
          name: "商品房预售许可列表",
          path: "7.商品房预售许可列表",
          param: "1210"
        },
        {
          xh: 3,
          name: "商品房合同管理列表",
          path: "8.商品房合同管理列表",
          param: "52131"
        },
        {
          xh: 4,
          name: "单位汇总",
          path: "单位汇总",
          param: ""
        },
        {
          xh: 5,
          name: "项目汇总",
          path: "项目汇总",
          param: ""
        },
        {
          xh: 6,
          name: "业务统计",
          path: "业务统计",
          param: ""
        },
        {
          xh: 7,
          name: "住建部报表",
          path: "住建部报表",
          param: ""
        },
        {
          xh: 8,
          name: "任意查询",
          path: "任意查询",
          param: ""
        }
      ],
      // link: "http://yancheng.bit-service.com:8082/ii-ui/export/downloadTableFile?parameter=",
      link: `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=`,
      qxList: [],
      qx: '',
      startTime: "",
      endTime: "",
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo'))
    }
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`开始时间不能晚于结束时间!`, [{ text: '知道了' }]);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`结束时间不能早于开始时间!`, [{ text: '知道了' }]);
          })
        }
      }
    }
  },
  mounted() {
    this.qxList = JSON.parse(localStorage.getItem('allXZQH'))[9].shiList[8].qxList
  },
  methods: {
    output(param) {
      if (!param) {
        this.$message.error("功能开发中!")
        return
      }
      let a = document.createElement("a")
	  let start;
	  if(window.baseConfig.lb.indexOf('测试')!=-1){
		  start='http://yancheng.bit-service.com:8081/pentaho7/api/repos/%3Ahome%3Aadmin%3Atest%3A'
		  //start = `${window.baseConfig.baseUrl.replace("ii-ui", "pentaho7/api/repos/%3Ahome%3Aadmin%3A")}`
	  }else{
		  start='http://yancheng.bit-service.com:8081/pentaho7/api/repos/%3Ahome%3Aadmin%3Aprod%3A'
		  //start = `${window.baseConfig.baseUrl.replace("ii-ui", "pentaho7/api/repos/%3Ahome%3Aadmin%3A")}`
	  }
 
      let end = '.prpt/viewer?userid=admin&password=bitservice';
      let str;
      let pentaho;
      let xzqh;
      let userXzqh = this.grInfo.dwinfo.xzqhxh;
      if (userXzqh) {
        if (userXzqh == '320900') {
          xzqh = null
        } else if (userXzqh == '320902') {
          xzqh = "亭湖区"
        } else if (userXzqh == '320903') {
          xzqh = "盐都区"
        } else if (userXzqh == '320904') {
          xzqh = "大丰区"
        } else if (userXzqh == '320913') {
          xzqh = "开发区"
        } else if (userXzqh == '320921') {
          xzqh = "响水县"
        } else if (userXzqh == '320922') {
          xzqh = "滨海县"
        } else if (userXzqh == '320923') {
          xzqh = "阜宁县"
        } else if (userXzqh == '320924') {
          xzqh = "射阳县"
        } else if (userXzqh == '320925') {
          xzqh = "建湖县"
        } else if (userXzqh == '320981') {
          xzqh = "东台市"
        } else if (userXzqh == '320982') {
          xzqh = "盐南新区"
        }
      }
      if (this.startTime) {
        str += `_KSSJ:${this.startTime}`
      } else {
        str += `_KSSJ:1970-01-01`
      }
      if (this.endTime) {
        str += `_JSSJ:${this.endTime}`
      } else {
        str += `_JSSJ:${this.$bit.bitDateFormat(new Date()).slice(0, 10)}`
      }
      if (this.qx) {
        str += `_XZQH:${this.qx}`
      } else {
        str += `_XZQH:`
      }
      pentaho = start + param + end + "&qxmc=" + xzqh + "&sjly=盐城-一体化"
      // a.setAttribute("href", pentaho)
      // document.body.appendChild(a)
      // a.click()
      // document.body.removeChild(a)
      window.open(pentaho, '_blank');
    }
  }
}
</script>

<style scoped>
.page {
  position: relative;
}
.content {
  background-color: beige;
  left: 40%;
  position: fixed;
  top: 30%;
  width: 500px;
  height: 450px;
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
  width: 80%;
}
.table.ymtable table tr td a {
  color: #369;
  text-decoration: none;
}
.table .ymtable {
  padding: 20px;
}

.table .ymtable table {
  width: 80%;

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
  display: flex;
  justify-content: center;
  margin: 50px auto;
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
.flex {
  display: flex;
  width: 80%;
  justify-content: space-between;
}
</style>