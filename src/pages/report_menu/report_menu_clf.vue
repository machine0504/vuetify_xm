<template>
  <div class="table">
    <div class="ymtable">
      <div class="box">
        <div class="flex">
          <bit-select noDefault label="监管银行" v-model="yh" :items="yhList" item-text="dickey" item-value="dickey" clearable></bit-select>
          <el-date-picker v-model="time" value-format="yyyy-MM-dd HH:mm:ss" type="datetimerange" style="margin-top:10px;" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间">
          </el-date-picker>
          <bit-input label="坐落" v-model="fwzl"></bit-input>
          <bit-input label="出卖方" v-model="zmf"></bit-input>
          <bit-input label="买受方" v-model="msf"></bit-input>
          <bit-input label="托管协议编号" v-model="ywbh"></bit-input>
        </div>
        <div class="flex">

        </div>
      </div>
      <el-table ref="lpbTable" :data="list" border style="width:100%;margin-top: 10px">
        <el-table-column label="报表名称" prop="name" align="center"></el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template slot-scope="scope">
            <input type="button" @click="output(scope.row.param)" value="查询" />
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import bitSelect from '../../components/ui/bit-select/bit-select.vue'

export default {
  components: { bitSelect },
  data() {
    return {
      list: [
        {
          name: "托管资金汇总表",
          param: "52160"
        },
        {
          name: "托管资金明细表",
          param: "52163"
        },

        {
          name: "托管子账号明细表（无余额）",
          param: "52154"
        },
        {
          name: "托管子账号明细表（有余额）",
          param: "52159"
        },
        {
          name: "存量房托管资金查询表",
          param: "52166"
        },
      ],
      versionType: window.baseConfig.versionType,
      link: `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=`,
      // link: `http://gznftz.natappfree.cc/ii-ui/export/downloadTableFile?parameter=`,
      yhList: [
        { dickey: '建设银行' }, { dickey: '大丰农商行' }, { dickey: '江苏银行' }, { dickey: '中国银行' }, { dickey: '交通银行' }, { dickey: '光大银行' }, { dickey: '上海银行' }, { dickey: '苏州银行' }, { dickey: '长江银行' }, { dickey: '射阳农商行' }, { dickey: '盐城农商行' }, { dickey: '浦发银行' }, { dickey: '滨海农商行' }, { dickey: '民生银行' }
      ],
      yh: '',
      time: '',
      fwzl: '',
      zmf: '',
      msf: '',
      ywbh: ''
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
    if (this.versionType.indexOf('北海') != -1) {
      this.list = this.list.concat([{
        name: "北海市房地产交易中心存量房交易进出帐明细表",
        param: "52182"
      }, {
        name: "北海市房地产交易中心存量房资金监管业务查询清单",
        param: "52183"
      }, {
        name: "北海市房地产交易中心存量房交易监管资金审批单",
        param: "52184"
      },
      {
        name: "北海市房地产交易中心存量房交易监管退款资金划转清单",
        param: "52185"
      }])
    }
  },
  methods: {
    output(param) {
      if (!param) {
        this.$message.error("功能开发中!")
        return
      }
      if (param == 52166) {
        if (!this.fwzl && !this.zmf && !this.msf && !this.ywbh) {
          this.$message.error("存量房托管资金查询表必须输入坐落、出卖方、买受方、托管协议编号其中之一!")
          return
        }
      }
      let a = document.createElement("a")
      let str = this.link + param
      if (this.time) {
        str += `_kssj:${this.time[0]}`
      } else {
        str += `_kssj:1970-01-01 00:00:00`
      }
      if (this.time) {
        str += `_jssj:${this.time[1]}`
      } else {
        str += `_jssj:${this.$bit.bitDateFormat(new Date()).slice(0, 10)} 00:00:00`
      }
      if (this.yh) {
        if (param == 52160 || param == 52163) {
          str += `_dwqc:${this.yh}`
        } else {
          str += `_jdyh:${this.yh}`
        }
      } else {
        str += `_jdyh:`
      }
      if (this.fwzl) {
        str += `_fwzl:${this.fwzl}`
      } else {
        str += `_fwzl:`
      }
      if (this.msf) {
        str += `_msf:${this.msf}`
      } else {
        str += `_msf:`
      }
      if (this.zmf) {
        str += `_zmf:${this.zmf}`
      } else {
        str += `_zmf:`
      }
      if (this.ywbh) {
        str += `_ywbh:${this.ywbh}`
      } else {
        str += `_ywbh:`
      }
      a.setAttribute("href", str)
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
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
.box {
  width: 100%;
}
.flex {
  display: flex;
  width: 100%;
  justify-content: space-between;
  flex-wrap: wrap;
}
</style>