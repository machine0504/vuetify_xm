<template>
  <div>
    <template v-if="!dialog">
      <!-- <div ref='pdfdiv' :id="`demo_${uuid}`"></div> -->
      <!-- <iframe :src="pdfurltest" width="100%" height="100%"></iframe> -->
      <!-- <v-btn
        class="mx-2"
        fab
        dark
        color="primary"
        style="position: fixed; top: 70px; right: 100px"
        @click="download"
      >
        <v-icon> mdi-download </v-icon>
      </v-btn>
      <div class="wrap" ref="mine" id="pdfdemo">
        <div class="head">
          <div class="cont">盐城市不动产登记（房屋）信息查询结果</div>
        </div>
        <div class="foot">
          <div class="tab">
            <div class="head_item">
              <div
                style="
                  width: 20%;
                  font-weight: bold;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                申请人
              </div>
              <div
                style="
                  width: 35%;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                {{ grInfo.grqch }}
              </div>
              <div
                style="
                  width: 15%;
                  font-weight: bold;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                身份证号码
              </div>
              <div style="width: 30%; border-bottom: 1px solid #000">
                {{ grInfo.zjhm }}
              </div>
            </div>
            <div class="head1_item">
              截至{{ year }}年{{ month }}月{{
                day - 1
              }}日,在不动产登记机构的住房情况如下:
            </div>
            <div class="head2_item">
              <div
                style="
                  width: 5%;
                  font-weight: bold;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                序号
              </div>
              <div
                style="
                  width: 15%;
                  font-weight: bold;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                权利人
              </div>
              <div
                style="
                  width: 35%;
                  font-weight: bold;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                房屋坐落
              </div>
              <div
                style="
                  width: 7.5%;
                  font-weight: bold;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                建筑面积
              </div>
              <div
                style="
                  width: 7.5%;
                  font-weight: bold;
                  border-right: 1px solid #000;
                  border-bottom: 1px solid #000;
                "
              >
                用途
              </div>
              <div
                style="
                  width: 30%;
                  font-weight: bold;
                  border-bottom: 1px solid #000;
                "
              >
                不动产权证号
              </div>
            </div>
            <template v-if="sqrData.length > 0">
              <div
                class="head3_item"
                v-for="(item, index) in sqrData"
                :key="index"
              >
                <div
                  style="
                    width: 5%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  {{ index + 1 }}
                </div>
                <div
                  style="
                    width: 15%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  {{ item.grqch }}
                </div>
                <div
                  style="
                    width: 35%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  {{ item.zl }}
                </div>
                <div
                  style="
                    width: 7.5%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  {{ item.jzmj }}
                </div>
                <div
                  style="
                    width: 7.5%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  {{ item.ghyt }}
                </div>
                <div style="width: 30%; border-bottom: 1px solid #000">
                  {{ item.bdcqzh }}
                </div>
              </div>
            </template>
            <template v-else>
              <div class="head3_item">
                <div
                  style="
                    width: 5%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  01
                </div>
                <div
                  style="
                    width: 15%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  /
                </div>
                <div
                  style="
                    width: 35%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  /
                </div>
                <div
                  style="
                    width: 7.5%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  /
                </div>
                <div
                  style="
                    width: 7.5%;
                    border-right: 1px solid #000;
                    border-bottom: 1px solid #000;
                  "
                >
                  /
                </div>
                <div style="width: 30%; border-bottom: 1px solid #000">/</div>
              </div>
            </template>
            <div class="head4_item">
              此查询结果仅供<span style="font-size: 16px; font-weight: bold">{{
                cxmd
              }}</span
              >参考
            </div>
            <div class="head5_item">
              <div>免责声明:</div>
              <div>
                1.本次查询范围为市区主城区范围(含亭湖区、盐都区、盐城经济技术开发区、盐南高新区),查询结果数据来源为盐城市区不动产登记系统;
              </div>
              <div>
                2.查询结果不含无身份证号或者已出售、已注销的房屋登记信息,请申请人核实查询结果,如信息有误请及时在APP上反馈错误信息或至盐城市不动产登记中心现场复核,如电子查询结果与纸质档案不一致的,以纸质档案为准;
              </div>
              <div>
                3.请妥善保管查询结果证明,如涉及国家秘密、个人隐私或商业秘密,查询人负保管责任;因保管不善、信息泄露或不正当使用产生的一切法律责任,均由查询人自行承担。
              </div>
              <div
                class="sj"
                style="
                  display: flex;
                  justify-content: flex-end;
                  margin-top: 16px;
                "
              >
                <span style="display: block"
                  >{{ year }}年{{ month }}月{{ day }}日{{ hour }}时{{ min }}分{{
                    s
                  }}秒</span
                >
              </div>
            </div>
          </div>
        </div>
      </div> -->
    </template>
    <template v-if="dialog">
      <v-row justify="center">
        <v-dialog v-model="dialog" persistent max-width="390">
          <v-card>
            <v-card-text>
              <bit-select
                label="有房无房查询目的"
                :items="items"
                item-text="text"
                item-value="value"
                v-model="cxmd"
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
import Pdfh5 from 'pdfh5';
import axios from 'axios';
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
      cxmd: "",
      year: "",
      month: "",
      day: "",
      hour: "",
      min: "",
      s: "",
      sqrData: [],
      pageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0, //总数
      },
      searchData: {
        grqch: "",
        zjhm: "",
        zl: "",
      },
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      uuid:this.$bit.uuid()
    };
  },
  async created() {
    var date = new Date();
    this.year = date.getFullYear();
    this.month = date.getMonth() + 1;
    this.day = date.getDate();
    this.hour = date.getHours();
    this.min = date.getMinutes();
    this.s = date.getSeconds();
    let size = Math.ceil(window.innerHeight / 50) + 2;
    this.pageData.pageSize = size > 5 ? size : 5;
    this.searchData.grqch = this.grInfo.grqch;
    this.searchData.zjhm = this.grInfo.zjhm;
  },
  methods: {
    async bdcSelect() {
      await this.$http.post('/export/grfwxxcx',{
        grqch:this.grInfo.grqch,
        zjhm:this.grInfo.zjhm,
        cxyt:'契税缴纳'
      }).then(res=>{
        this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/file/downloadpdf?id=${res.wjxh}`) })
        // this.dialog=false
        // axios.get(res.zjlj, {responseType: 'arraybuffer'}).then(res1 => {
        //         this.$loading.hide()
        //         this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
        //         data: res1.data
        //     });
        // })
        // let viewerUrl = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
        // let pdfUrl = res.zjlj
        // this.pdfurltest = viewerUrl + '?file=' + window.encodeURIComponent(pdfUrl)
      })
      // await this.$http
      //   .post(
      //     "/v2/business/bdc/house/list",
      //     { ...this.searchData, ...this.pageData }
      //   )
      //   .then(async (res) => {
      //     this.sqrData = res;
      //     this.dialog = false;
      //   });
    },
    //预览PDF
    seePDF(item, wjxh) {
      this.$bit.router.push("/pdf-view", {
        pdfUrl: encodeURIComponent(
          window.baseConfig.baseUrl + `/file/download?id=${wjxh}`
        ),
        downloadurl: encodeURIComponent(
         item.zjlj
        )
      });
    },
    download() {
      html2canvas(this.$refs.mine, {
        dpi: 300,
        useCORS: true, //（图片跨域相关）
        allowTaint: false, //允许跨域（图片跨域相关）
        x: 0, //页面在横向方向上的滚动距离  横向上没有超过 所以设置为0
        y: window.pageYOffset, //页面在垂直方向上的滚动距离 设置了以后 超过一屏幕的内容也可以截取
        windowWidth: document.body.scrollWidth, //获取在x轴上滚动条中内容
        windowHeight: document.body.scrollHeight, //获取在y轴上滚动条中内容
      }).then((canvas) => {
        let contentWidth = canvas.width;
        let contentHeight = canvas.height;
        let pageHeight = (contentWidth / 592.28) * 841.89;
        let leftHeight = contentHeight;
        let position = 0;
        let imgWidth = 595.28;
        let imgHeight = (592.28 / contentWidth) * contentHeight;
        let pageData = canvas.toDataURL("image/jpeg", 1.0);
        let pdf = new jsPDF("", "pt", "a4");
        if (leftHeight < pageHeight) {
          pdf.addImage(pageData, "JPEG", 0, 0, imgWidth, imgHeight);
        } else {
          while (leftHeight < 0) {
            pdf.addImage(pageData, "JPEG", 0, position, imgWidth, imgHeight);
            leftHeight = pageHeight;
            position -= 841.89;
            if (leftHeight > 0) {
              pdf.addPage();
            }
          }
        }
        pdf.save(`有房无房证明(${this.grInfo.grqch})下载.pdf`);
      });
    },
  },
};
</script>
<style lang="scss" scoped>
@import './pdfh5.css';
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