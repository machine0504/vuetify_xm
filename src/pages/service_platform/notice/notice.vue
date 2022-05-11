<template>
  <div class="flex">
    <v-col cols="12" sm="12" md="8" lg="6">
      <h1 class="title">{{this.form.ycsjmc}}</h1>
      <p class="time">发布时间：{{timeCheck(this.form.cjsj)}}</p>
      <div class="box" v-html="form.ycsjz"></div>
      <div class="flex-r">
        <span class="txt ml" @click="print">|打印本页</span>
        <span class="txt ml" @click="close">|关闭窗口</span>
      </div>
    </v-col>
  </div>
</template>
<script>
export default {

  name: "Editor",
  data() {
    return {
      form: {},
      ywbh: '',
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
    };
  },
  mounted() {
    if (this.$route.query.ywbh) {
      this.getDetail()
    }
  },
  methods: {
    //获取公告详情
    getDetail() {
      this.$http.post('http://2794970ge4.51vip.biz:32104/ii-ui/web/getgsgg', {
        ywbh: this.$route.query.ywbh,
      }).then(res => {
        if (res.code == 200) {
          this.form = res.data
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
    print() {
      window.print();
    },
    close() {
      console.log(window.close)
      window.close()
    }
  }
};
</script>
<style scoped>
.flex {
  display: flex;
  justify-content: center;
}
.title {
  text-align: center;
  margin-top: 50px;
}
.time {
  text-align: center;
  margin-top: 20px;
  color: #ff3300;
  font-size: 12px;
}
.box {
  width: 80%;
  margin: auto;
  margin-top: 50px;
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
  margin-top: 100px;
  font-size: 12px;
}
.ml {
  margin-left: 5px;
}
</style>