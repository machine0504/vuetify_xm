<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="12" md="6" lg="3">
        <bit-date label="开始时间" v-model="startTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="3">
        <bit-date label="结束时间" v-model="endTime" :today="false"></bit-date>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="3">
        <v-select item-text="dickey" item-value="dicvalue" v-model="qx" :items="qxList" label="请选择区县"></v-select>
      </v-col>
      <v-col cols="12" sm="12" md="6" lg="3">
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getList">
          查询
        </v-btn>
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="exportRes">
          导出结果
        </v-btn>
      </v-col>
      <v-col cols="12" sm="12" md="12" lg="12">
        <v-data-table class="bit-table" :headers="headers" :items="ywData" :mobile-breakpoint="959" no-data-text="未查询到任何数据" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
        </v-data-table>
        <bit-pagenation :total="tablePageData.total" :pageSize="tablePageData.pageSize" :currentPage="tablePageData.currPageNo" @sizeChange="handleSizeChange" @currentPageChange="handleCurrentPageChange"></bit-pagenation>
      </v-col>
    </v-row>
  </v-container>

</template>
<script>
import echarts from 'echarts'
export default {
  name: '',
  data() {
    return {
      headers: [
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh', },
        { text: '登记费金额', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'jyje', },
        { text: '入账时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj', },
        { text: '入账区域', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'qxmc', },
        { text: '房屋坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl', },
      ],
      qxList: [],
      qx: '',
      startTime: '',
      endTime: '',
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        total: 0 //总数
      },
      ywData: []
    }
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$message.error(`开始时间不能晚于结束时间!`);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$message.error(`结束时间不能早于开始时间!`);
          })
        }
      }
    }
  },
  mounted() {
    document.documentElement.scrollTop = document.body.scrollTop = 0
    this.getQxList()
  },
  methods: {
    getQxList() {
      this.qxList = JSON.parse(localStorage.getItem("allXZQH"))[11].shiList[6].qxList.map(item => {
        item = {
          dickey: item.dickey,
          dicvalue: item.dickey
        }
        return item
      })
      this.qxList.unshift({
        dickey: "市本级",
        dicvalue: ''
      })
    },
    getList() {
      this.$http.post('/bms/tjreport/queryPageSfzjDjf', {
        "currPageNo": this.tablePageData.currPageNo,
        "pageSize": this.tablePageData.pageSize,
        "beginTime": this.startTime,
        "endTime": this.endTime,
        "qxmc": this.qx,
      }).then(async res => {
        this.tablePageData.total = res.total
        this.ywData = res.rows.map(item => {
          item.cjsj = new Date(+new Date(item.cjsj) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
          return item
        })
      })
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
    exportRes() {
      if (this.ywData.length == 0) {
        this.$message.error('没有数据可以导出！')
        return
      }
      this.$http.post('bms/tjreport/exportSfzjDjf', {
        "currPageNo": this.tablePageData.currPageNo,
        "pageSize": this.tablePageData.pageSize,
        "beginTime": this.startTime,
        "endTime": this.endTime,
        "qxmc": this.qx,
      }).then(async res => {
        let blob = this.dataURLtoBlob(res.file, 'xlsx')
        let downloadElement = document.createElement('a');
        let href = blob;
        if (typeof blob == 'string') {
          downloadElement.target = '_blank';
        } else {
          href = window.URL.createObjectURL(blob); //创建下载的链接
        }
        downloadElement.href = href;
        downloadElement.download = res.fileuuid; //下载后文件名
        document.body.appendChild(downloadElement);
        downloadElement.click(); //触发点击下载
        document.body.removeChild(downloadElement); //下载完成移除元素
        if (typeof blob != 'string') {
          window.URL.revokeObjectURL(href); //释放掉blob对象
        }
      })
    },
    dataURLtoBlob(dataurl, name) {
      var mime = name.substring(name.lastIndexOf('.') + 1)
      var bstr = atob(dataurl), n = bstr.length, u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new Blob([u8arr], { type: mime });
    },
  },

}
</script>
<style scoped>
.flex {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}
.mychart {
  width: 100%;
  height: 400px;
  position: relative;
}
.text {
  text-align: center;
}
.btn {
  position: absolute;
  right: 20%;
  top: 0;
}
.head {
  text-align: center;
  height: 50px;
  line-height: 50px;
  border: 1px solid rgba(0, 0, 0, 0.6);
}
.content {
  width: 400px;
  padding: 10px 20px;
  border: 1px solid rgba(0, 0, 0, 0.6);
}
</style>
