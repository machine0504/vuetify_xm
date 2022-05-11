<template>
  <div class="flex">
    <v-col cols="12" sm="12" md="8" lg="6" v-if="!isLoad">
      <div class="box">
        <p style="text-align:center;font-weight:bold">公示公告</p>
        <div class="item" v-for="(item,index) in listData" :key="'item' + index">
          <span class="txt" @click="toDetail(item.ywbh)">{{item.ycsjmc||'-'}}</span><span>[ {{timeCheck(item.cjsj)}} ]</span>
        </div>
        <div class="flex-r">
          <p>共有<font color="#FF2D00">[{{total}}]</font>条信息 分<font color="#FF2D00">{{pageTotal}}</font>页 <font color="#FF2D00">30</font>条/页 当前第<font color="#FF2D00">{{currpageno}}</font>页 </p>
          <span class="txt ml" @click="first">首页</span>
          <span class="txt ml" @click="prev">上页</span>
          <span class="txt ml" @click="next">下页</span>
          <span class="txt ml" @click="last">尾页</span>
        </div>
      </div>
    </v-col>
  </div>
</template>
<script>

export default {
  name: "Editor",
  data() {
    return {
      isLoad: true,
      listData: [],
      currpageno: 1,
      total: 0,
      pageTotal: 0,
    }
  },

  mounted() {
    this.getNoticeList()
  },
  methods: {
    //获取公告列表
    getNoticeList() {
      this.$loading.show()
      this.isLoad = true
      this.$http.post('http://2794970ge4.51vip.biz:32104/ii-ui/web/getgsgg', {
        pagesize: 30,
        currpageno: this.currpageno
      }).then(res => {
        if (res.code == 200) {
          console.log(res)
          this.listData = res.data.rows.rows
          this.total = res.data.rows.total
          this.pageTotal = res.data.rows.pageTotal
          this.isLoad = false
          this.$loading.hide()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    timeCheck(time) {
      var date = new Date(time).toJSON();
      var newDate = new Date(+new Date(date) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
      return newDate
    },
    toDetail(ywbh) {
      window.open(this.$router.resolve({
        path: '/notice?ywbh=' + ywbh
      }).href, '_blank')
    },
    first() {
      if (this.currpageno == 1) {
        return
      }
      this.currpageno = 1
      this.getNoticeList()
    },
    prev() {
      if (this.currpageno == 1) {
        return
      }
      this.currpageno--
      this.getNoticeList()
    },
    next() {
      if (this.currpageno == this.pageTotal) {
        return
      }
      this.currpageno++
      this.getNoticeList()
    },
    last() {
      if (this.currpageno == this.pageTotal) {
        return
      }
      this.currpageno = this.pageTotal
      this.getNoticeList()
    }
  },
};
</script>
<style scoped>
.flex {
  display: flex;
  justify-content: center;
}
.box {
  margin: auto;
  width: 100%;
  padding-top: 50px;
}
.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 5px;
  font-size: 12px;
}
.txt {
  cursor: pointer;
}
.txt:hover {
  color: red;
  text-decoration: underline;
}
.flex-r {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
  font-size: 12px;
}
.ml {
  margin-left: 5px;
}
</style>