<template>
  <div id="pdfView2" v-if="allurl">
    <div class="pdflist" v-if="signshow">
        <div class="pdfitem" v-if="allpdfwj.length>0">
            <v-chip v-for="(item,index) in allpdfwj" :key="index"
            class="ma-2 pdfchip"
            :color="dqindex==index?'primary':'defalut'"
            label
            @click="swtichPdf(item.lj,index)"
            >
            <v-icon start icon="mdi-account-circle-outline"></v-icon>
            {{item.mc}}
            </v-chip>
            <v-btn class="mx-2" fab dark color="success" @click="signature">
                <v-icon dark>mdi-pencil</v-icon>
            </v-btn>
        </div>
    </div>
    <div ref="pdfdiv" :id="`demo_${uuid}`"></div>
  </div>
</template>
<script>
import Pdfh5 from 'pdfh5'
import axios from 'axios'
export default {
  data() {
    return {
      uuid: this.$bit.uuid(),
      pdfh5: null,
      allurl: '',
      allpdfwj:[],
      dqpdflj:'',
      dqindex:0,
      config :{responseType: 'arraybuffer'},
      wsserver: null,
      signshow:true
    }
  },
  created(){
    if (window.cordova) {
      this.wsserver = window.cordova.plugins.wsserver;
    }
  },
  mounted() {
    this.inintPdf()
  },
  methods: {
    async signature(){
      if (window.cordova) {
        this.signshow=false
          await window.bitPlugins.bitKyc({
              ywbh: this.$route.query.ywbh,
              grqch:this.$route.query.grInfo.grqch,
              zjhm: this.$route.query.grInfo.zjhm,
              options: { sycj: "mdm" },
            }).then(async (res1) => {
              if (res1.msg == "活体核验成功") {
                await this.$bit.bhqzts().then(async zt=>{
                  await this.$signature({ name: this.$route.query.name }).then(res2 => {
                      try{
                        this.$router.replace("/websocket");
                        this.wsserver.send(
                            { uuid: this.$route.query.uuid },
                            JSON.stringify({
                              name: this.$route.query.name,
                              value: {
                                img: res2.split(",")[1],
                                gr: this.$route.query.grInfo,
                                IDCardInfo: this.$route.query.grInfo,
                                cameraImage: res1.data.image.image_best,
                              },
                              uuid: this.$route.query.uuid1,
                            })
                        );
                      }catch(error){
                        this.$message.error('格式转换错误');
                        this.$message.error(error);
                      }
                    }).catch(err1 => {
                      this.$message.error(err1);
                    });
                })
              } else {
                this.wsserver.send(
                  { uuid: this.$route.query.uuid },
                  JSON.stringify({
                    name: this.$route.query.name,
                    value: res1,
                    uuid: this.$route.query.uuid1,
                  })
                );
              }
            }).catch((err2) => {
              this.$message.error(err2);
            });
      }
    },
    swtichPdf(lj,index){
        //展示默认取第一个
        this.dqpdflj=lj
        this.dqindex=index
        this.allurl = encodeURIComponent(window.baseConfig.baseUrl + this.dqpdflj)
        this.allurl = decodeURIComponent(this.allurl)
        axios.get(this.allurl, this.config).then((res) => {
            this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
                data: res.data,
                cMapUrl: 'font_family',
            })
                console.log(this.pdfh5)
            })
    },
    inintPdf() {
      this.$http
        .post('/v1/business/queryPdfForWorkflow', {
          ywbh: this.$route.query.ywbh,
        })
        .then((res) => {
          //找出询问笔录/买卖合同/申请表
          let dqarr=[]
          res.forEach((v) => {
            if (v.jd == '申请') {
              dqarr = v.wj
            }
          })
          //只要申请表/买卖合同/询问笔录
          dqarr.forEach(m=>{
            if(m.mc.indexOf('买卖合同')!=-1||m.mc.indexOf('申请表')!=-1||m.mc.indexOf('询问笔录')!=-1){
                this.allpdfwj.push(m)
            }
          })
          if (this.allpdfwj.length > 0) {
            //展示默认取第一个
            this.dqpdflj=this.allpdfwj[0].lj
            this.allurl = encodeURIComponent(
              window.baseConfig.baseUrl + this.dqpdflj
            )
            this.allurl = decodeURIComponent(this.allurl)
            //this.allurl = `${this.allurl}&token=${token}`
            console.log(this.allurl)
            console.log('合同预览123', this.allurl)
            axios.get(this.allurl, this.config).then((res) => {
              this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
                data: res.data,
                cMapUrl: 'font_family',
              })
              console.log(this.pdfh5)
            })
          } else {
            this.$message.error('pdf路径不存在!')
            let timer = setTimeout(() => {
              clearTimeout(timer)
              this.$bit.router.back()
            }, 1500)
          }
        })
    },
  },
}
</script>

<style lang="scss" scoped>
@import './pdfh5.css';
.pdflist{
  position: fixed;
  top: 65px;
  right: 15px;
  z-index: 10;
  .pdfitem{
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }
}
.btnBack {
  position: fixed;
  top: 65px;
  right: 50px;
  z-index: 10;
}
.pdfjs .viewerContainer {
  height: auto !important;
  overflow: visible;
}
</style>
