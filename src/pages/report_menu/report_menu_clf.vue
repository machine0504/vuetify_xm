<template>
  <div class="page-container">
    <v-card class="filters-card" outlined>
      <div class="card-header">
        <div class="title">报表查询</div>
        <div class="subtitle">请选择筛选条件后，在下方报表列表点击“查询”</div>
      </div>
      <v-row dense class="filters-grid">
        <v-col cols="12" sm="6" md="8" lg="6">
          <v-select v-model="yh" :items="yhItems" label="监管银行" clearable dense outlined :menu-props="{ offsetY: true }"></v-select>
        </v-col>
        <v-col cols="12" sm="12" md="16" lg="12">
          <v-menu v-model="dateMenu" :close-on-content-click="false" transition="scale-transition" offset-y>
            <template v-slot:activator="{ on, attrs }">
              <v-text-field v-bind="attrs" v-on="on" label="时间范围" :value="rangeLabel" placeholder="开始时间 至 结束时间" readonly clearable dense outlined @click:clear="clearRange"></v-text-field>
            </template>
            <v-card>
              <v-card-text>
                <v-row dense>
                  <v-col cols="12" class="mb-2">
                    <v-btn small text @click="shortcut('today')">今天</v-btn>
                    <v-btn small text @click="shortcut('7')">近7天</v-btn>
                    <v-btn small text @click="shortcut('month')">本月</v-btn>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-date-picker v-model="tempStartDate" :max="tempEndDate" scrollable locale="zh-cn" first-day-of-week="1"></v-date-picker>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-date-picker v-model="tempEndDate" :min="tempStartDate" scrollable locale="zh-cn" first-day-of-week="1"></v-date-picker>
                  </v-col>
                </v-row>
              </v-card-text>
              <v-card-actions class="justify-end">
                <v-btn text @click="cancelDate">取消</v-btn>
                <v-btn color="primary" text @click="confirmDate">确定</v-btn>
              </v-card-actions>
            </v-card>
          </v-menu>
        </v-col>
        <v-col cols="12" sm="6" md="8" lg="6">
          <v-text-field label="坐落" v-model="fwzl" clearable dense></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" md="8" lg="6">
          <v-text-field label="卖出方" v-model="zmf" clearable dense></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" md="8" lg="6">
          <v-text-field label="买受方" v-model="msf" clearable dense></v-text-field>
        </v-col>
        <v-col cols="12" sm="6" md="8" lg="6">
          <v-text-field label="托管协议编号" v-model="ywbh" clearable dense></v-text-field>
        </v-col>
      </v-row>
    </v-card>

    <v-card class="table-card" outlined>
      <v-data-table :headers="headers" :items="list" class="elevation-0" dense>
        <template v-slot:[`item.actions`]="{ item }">
          <v-btn small color="primary" @click="output(item.param)">查询</v-btn>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script>
export default {
  // 移除 Element 组件注册
  components: {},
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
      headers: [
        { text: '报表名称', value: 'name' },
        { text: '操作', value: 'actions', sortable: false }
      ],
      versionType: window.baseConfig.versionType,
      link: `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=`,
      yhList: [
        { dickey: '建设银行' }, { dickey: '大丰农商行' }, { dickey: '江苏银行' }, { dickey: '中国银行' }, { dickey: '交通银行' }, { dickey: '光大银行' }, { dickey: '上海银行' }, { dickey: '苏州银行' }, { dickey: '长江银行' }, { dickey: '射阳农商行' }, { dickey: '盐城农商行' }, { dickey: '浦发银行' }, { dickey: '滨海农商行' }, { dickey: '民生银行' }
      ],
      yhItems: ['建设银行','大丰农商行','江苏银行','中国银行','交通银行','光大银行','上海银行','苏州银行','长江银行','射阳农商行','盐城农商行','浦发银行','滨海农商行','民生银行'],
      yh: '',
      // 改为使用字符串数组 [start, end]，与 output 方法保持一致
      time: null,
      // 日期弹层与临时日期选择值（Vuetify 返回 yyyy-MM-dd 字符串）
      dateMenu: false,
      tempStartDate: null,
      tempEndDate: null,
      fwzl: '',
      zmf: '',
      msf: '',
      ywbh: ''
    }
  },
  computed: {
    // 文本框显示的范围标签
    rangeLabel() {
      if (Array.isArray(this.time) && this.time.length === 2) {
        const [start, end] = this.time
        return `${start.slice(0, 10)} 至 ${end.slice(0, 10)}`
      }
      return ''
    }
  },
  mounted() {
    if (this.versionType.indexOf('北海') != -1) {
      this.list = this.list.concat([
        {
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
        }
      ])
    }
  },
  methods: {
    // 日期快捷选择
    shortcut(type) {
      const today = new Date()
      const format = (d) => {
        const y = d.getFullYear()
        const m = `${d.getMonth() + 1}`.padStart(2, '0')
        const day = `${d.getDate()}`.padStart(2, '0')
        return `${y}-${m}-${day}`
      }
      if (type === 'today') {
        const s = format(new Date())
        const e = s
        this.tempStartDate = s
        this.tempEndDate = e
        this.confirmDate()
      }
      if (type === '7') {
        const end = new Date()
        const start = new Date()
        start.setDate(start.getDate() - 6)
        this.tempStartDate = format(start)
        this.tempEndDate = format(end)
        this.confirmDate()
      }
      if (type === 'month') {
        const now = new Date()
        const start = new Date(now.getFullYear(), now.getMonth(), 1)
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
        this.tempStartDate = format(start)
        this.tempEndDate = format(end)
        this.confirmDate()
      }
    },
    // 清空范围
    clearRange() {
      this.time = null
      this.tempStartDate = null
      this.tempEndDate = null
    },
    // 取消弹层
    cancelDate() {
      this.dateMenu = false
    },
    // 确认选择，将日期转为后端需要的时间戳字符串
    confirmDate() {
      if (!this.tempStartDate || !this.tempEndDate) return
      const startStr = `${this.tempStartDate} 00:00:00`
      const endStr = `${this.tempEndDate} 23:59:59`
      this.time = [startStr, endStr]
      this.dateMenu = false
    },
    output(param) {
      if (!param) {
        this.$message && this.$message.error("功能开发中!")
        return
      }
      if (param == 52166) {
        if (!this.fwzl && !this.zmf && !this.msf && !this.ywbh) {
          this.$message && this.$message.error("存量房托管资金查询表必须输入坐落、出卖方、买受方、托管协议编号其中之一!")
          return
        }
      }
      let a = document.createElement("a")
      let str = this.link + param
      if (this.time && this.time[0]) {
        str += `_kssj:${this.time[0]}`
      } else {
        str += `_kssj:1970-01-01 00:00:00`
      }
      if (this.time && this.time[1]) {
        str += `_jssj:${this.time[1]}`
      } else {
        const nowDate = new Date()
        const y = nowDate.getFullYear()
        const m = `${nowDate.getMonth() + 1}`.padStart(2, '0')
        const d = `${nowDate.getDate()}`.padStart(2, '0')
        str += `_jssj:${y}-${m}-${d} 00:00:00`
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
.page-container {
  padding: 16px;
  background: #f5f7fa;
}

.filters-card,
.table-card {
  border-radius: 8px;
  margin-bottom: 16px;
}

.card-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 12px;
}
.card-header .title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}
.card-header .subtitle {
  font-size: 13px;
  color: #909399;
}

/* 适配 Vuetify 栅格 */
.filters-grid .v-col {
  margin-bottom: 12px;
}

/* Vuetify 表格圆角 */
.v-data-table {
  border-radius: 8px;
  overflow: hidden;
}
.filters-card {
  padding: 12px;
}
</style>