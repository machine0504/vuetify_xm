<template>
  <div>
    <template v-if="dialog">
      <v-row justify="center">
        <v-dialog v-model="dialog" persistent max-width="390">
          <v-card>
            <v-card-text>
              <bit-select
                label="查询用途"
                :items="items"
                item-text="text"
                item-value="value"
                v-model="cxyt"
              ></bit-select>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="primary" dark @click="bdcSelect"> 确定 </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </template>
  </div>
</template>
<script>
/*eslint-disable*/
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
export default {
  data() {
    return {
      dialog: true,
      items: [
        { text: "契税缴纳", value: "契税缴纳" },
        { text: "学生入学", value: "学生入学" },
        { text: "社会保障", value: "社会保障" },
        { text: "住房保障", value: "住房保障" },
        { text: "贷款", value: "贷款" },
        { text: "户口迁移", value: "户口迁移" },
        { text: "公积金", value: "公积金" },
        { text: "其他", value: "其他" },
      ],
      cxyt: "",
      cxqx:"市本级",
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
	  xzqhdm:"",
    };
  },
  async mounted() {
    if (this.$route.query) {
      if (this.$route.query.xzqhdm) {
        this.xzqhdm = this.$route.query.xzqhdm;
      }
    }
  },
  methods: {
    async bdcSelect() {
      if(localStorage.getItem('panduandfq')){
        if(JSON.parse(localStorage.getItem('panduandfq'))){
          this.cxqx='大丰区'
        }else{
          this.cxqx='市本级'
        }
      }else{
        this.cxqx='市本级'
      }
	  if(this.xzqhdm!=""){
		 this.cxqx = this.xzqhdm;
	  }
      await this.$http.post('/export/grfwxxcx',{
        grqch:this.grInfo.grqch,
        zjhm:this.grInfo.zjhm,
        cxyt:this.cxyt,
        cxqx:this.cxqx
      }).then(res=>{
        this.$router.replace(`/pdf-view?pdfUrl=${encodeURIComponent(window.baseConfig.baseUrl + '/file/downloadpdf?id='+res.wjxh)}`)
      })
    },
  },
};
</script>
<style lang="scss" scoped>
.wrap {
  padding: 12px;
}
.head {
  width: 100%;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px 0;
}
.cont {
  font-weight: bold;
  font-size: 16px;
}
.scan {
  display: flex;
  justify-content: flex-end;
}
.img {
  width: 80px;
  height: 80px;
}
.tab {
  width: 100%;
  height: auto;
  border: 1px solid #000;
  margin-top: 16px;
}
.head_item {
  display: flex;
  width: 100%;
  height: auto;
}
.head_item div {
  text-align: center;
  height: 24px;
  line-height: 24px;
}
.head1_item {
  text-align: center;
  height: 24px;
  line-height: 24px;
  border-bottom: 1px solid #000;
}
.head2_item {
  display: flex;
  width: 100%;
  height: auto;
}
.head2_item div {
  text-align: center;
  height: 24px;
  line-height: 24px;
}
.head3_item {
  display: flex;
  width: 100%;
  height: auto;
}
.head3_item div {
  text-align: center;
  height: 24px;
  line-height: 24px;
}
.head4_item {
  text-align: center;
  height: 24px;
  line-height: 24px;
  border-bottom: 1px solid #000;
}
.head5_item {
  padding: 16px;
}
</style>