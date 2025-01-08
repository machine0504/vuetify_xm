<template>
  <v-container fluid class="wrap">
    <div style="display: flex; height: 5vh; align-items: center">
      <div @click="editFn">
        <v-img v-if="versionType.indexOf('北海')!=-1"
          src="../../assets/fdcLogo.jpg"
          width="30"
          height="30"
          max-height="5vh"
        ></v-img>
        <v-img v-else
          src="../../assets/bdcLogo.png"
          width="30"
          height="30"
          max-height="5vh"
        ></v-img>
      </div>
      <span
        style="display: block; font-size: 18px; color: #000; font-weight: bold"
        >{{ bdcname }}</span
      >
    </div>
    <div
      style="
        display: flex;
        justify-content: center;
        height: 25vh;
        align-items: center;
      "
    >
      <div @click="stopWebsocket">
        <v-img
          :src="staffimage"
          width="150"
          height="200"
          max-height="25vh"
        ></v-img>
      </div>
    </div>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >姓名:</span
        ><input
          type="text"
          v-model="staffname"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >工号:</span
        ><input
          type="text"
          v-model="staffnumber"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >热线:</span
        ><input
          type="text"
          v-model="staffmobile"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <v-row
      style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 10vh;
      "
    >
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >编号:</span
        ><input
          type="text"
          :value="ip"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
      <v-col
        cols="8"
        style="display: flex; justify-content: center; align-items: center"
      >
        <span
          style="
            display: block;
            color: #000;
            font-size: 18px;
            font-weight: bold;
          "
          >端口:</span
        ><input
          type="text"
          :value="show_dk"
          style="
            border: none;
            border-bottom: 2px solid #000;
            color: #000;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            outline: none;
            box-sizing: border-box;
            width: 70%;
          "
          readonly
        />
      </v-col>
    </v-row>
    <div
      style="
        wdith: 100%;
        display: flex;
        justify-content: center;
        height: 30vh;
        align-items: center;
      "
    >
      <v-chip
        class="ma-2"
        color="pink"
        label
        text-color="white"
        large
        @click="lanyaSet"
      >
        <v-icon left> mdi-cards-heart </v-icon>
        很高兴为您服务
      </v-chip>
    </div>
    <v-dialog v-model="dialog" persistent max-width="600px">
      <v-card>
        <v-card-title>
          <span class="headline">设置页面</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  label="单位名称"
                  v-model="bdcname"
                  prepend-icon="mdi-clipboard-check"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工作人员姓名"
                  v-model="staffname"
                  prepend-icon="mdi-account"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="工作人员工号"
                  v-model="staffnumber"
                  prepend-icon="mdi-smart-card-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  label="单位热线"
                  v-model="staffmobile"
                  prepend-icon="mdi-card-account-phone-outline"
                  color="#9575cd"
                  dense
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-file-input
                  accept="image/*"
                  placeholder="请选择一张照片作为头像"
                  prepend-icon="mdi-camera"
                  label="工作人员照片"
                  dense
                  @change="imageFn($event)"
                ></v-file-input>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="dialog = false" x-large>
            关闭
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveFn" x-large>
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="dialog_zjjg"
      width="600px"
	  persistent
    >
      <v-card>
        <v-card-title>
          <span class="text-h5">放弃资金监管-风险提示</span>
        </v-card-title>
        <v-card-text>
          <p style="text-indent:28px">房屋交易、资金监管的常规程序是：买方将足额交易资金存入监管账户→交易双方办理过户登记→转移登记完成→交易保证机构向卖方划付房款。</p>
		  <p style="text-indent:28px">若交易双方不按照常规程序进行过户交易和资金划付，将自行承担以下风险责任：</p>
		  <p style="text-indent:28px">（一）先过户再存入交易资金：若交易双方先办理产权过户再存入交易资金，有可能导致卖方无法收取房款；所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p style="text-indent:28px">（二）买方办理贷款：买方办理贷款的，需办妥产权过户及抵押登记后银行方可发放贷款。卖方自愿先行办理过户，由买方办理贷款抵押手续，若买方不办理贷款或贷款因故无法办理，导致卖方无法收取尾款，由此产生的责任或风险由交易双方自行承担。</p>
		  <p style="text-indent:28px">（三）买方自行付款给卖方再办理过户：买方自行支付房款给卖方后再办理过户，如果特殊原因导致过户无法完成，所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p style="text-indent:28px">（四）签订“阴阳合同”：交易双方若以签订“阴阳合同”的方式，将与实际成交价不符的买卖合同进行网签备案登记，卖方或买方可能会以备案登记的合同价格作为交易价格主张权利，因此可能导致卖方无法收取实际成交价的售房尾款、或卖方要求买方支付高于实际成交价的房款。由此所产生的法律责任和纠纷由交易双方自行承担。</p>
		  <p v-if="versionType.indexOf('连云港')!=-1 || versionType.indexOf('邢台')!=-1" style="text-indent:28px;color: red;">（五）为了您的资金安全，请进行资金监管。主动放弃资金监管，产生的资金纠纷，需要自行承担，并且按要求填写交易资金免监管承诺书。</p>
		</v-card-text>
		<div class="wrap_btn">
			<template>
				<div class="wrap_refuse">
					<template v-if="time>0">
						<v-btn
							color="error"
							@click="btnRefuse"
							disabled
						>
							我已知晓同意{{time}}s
						</v-btn>
					</template>
					<template v-else>
						<v-btn
							color="error"
							@click="btnRefuse"
							dark
						>
							我已知晓同意
						</v-btn>
					</template>
				</div>
				<div class="wrap_agree">
					<v-btn
						color="success"
						@click="btnAgree"
						dark
					>
						选择资金监管
					</v-btn>
				</div>
			</template>
		</div>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      versionType: window.baseConfig.versionType,
      //ipad
      wsserver: null,
      ip: "xxx",
      bdcname: localStorage.getItem("bdcname")
        ? localStorage.getItem("bdcname")
        : "xxx",
      staffname: localStorage.getItem("staffname")
        ? localStorage.getItem("staffname")
        : "xxx",
      staffnumber: localStorage.getItem("staffnumber")
        ? localStorage.getItem("staffnumber")
        : "xxx",
      staffmobile: localStorage.getItem("staffmobile")
        ? localStorage.getItem("staffmobile")
        : "xxx",
      staffimage: localStorage.getItem("staffimage")
        ? localStorage.getItem("staffimage")
        : require("../../assets/avtar.png"),
      dialog: false,
      dialog_zjjg:false,
      time:5,
      //资金监管提示有延迟 需要把参数记录下来
      zjjg_name:'',
      zjjg_conn:'',
      zjjg_uuid:'',
      init_dk:1818,
      edit_dk:1819,
      show_dk:1818
    };
  },
  created() {
    const that = this;
    //启动websocket服务-app
    if (window.cordova) {
      that.wsserver = window.cordova.plugins.wsserver;
      // You can start your WebSocket server here if needed
      that.wsserver.start(
        that.init_dk,
        {
          // WebSocket Server handlers
          onFailure: function (addr, port, reason) {
            console.log(port,reason)
            //替换端口
            that.show_dk=that.edit_dk
            that.wsserver.start(
              that.edit_dk,
              {
                // WebSocket Server handlers
                onFailure: function (addr, port, reason) {
                  that.$confirm(port+':'+reason,[{
                    text:'知道了'
                  }])
                },
                onOpen: function (conn) {
                  console.log('1819',conn)
                },
                onMessage: function (conn, msg) {
                  if (
                    JSON.parse(msg).name == "signature" ||
                    JSON.parse(msg).name == "signbitKycFn"
                  ) {
                    let name = JSON.parse(msg).name;
                    let uuid = JSON.parse(msg).uuid;
                    let grInfo = JSON.parse(msg).grInfo;
                    let hddy = JSON.parse(msg).hddy;
                    let ywbh = JSON.parse(msg).ywbh;
                    that.signature(name, conn, uuid, grInfo, hddy, ywbh);
                  } else if (JSON.parse(msg).name == "bitKycFn") {
                    let hddy = JSON.parse(msg).hddy;
                    let grInfo = JSON.parse(msg).grInfo;
                    let uuid = JSON.parse(msg).uuid;
                    that.bitKycFn(hddy, grInfo, conn, uuid);
                  } else if (
                    JSON.parse(msg).name == "cardOCR" ||
                    JSON.parse(msg).name == "cardbitKycFn" ||
                    JSON.parse(msg).name == "bankcardOCR"
                  ) {
                    let name = JSON.parse(msg).name;
                    let uuid = JSON.parse(msg).uuid;
                    that.cardOCR(name, conn, uuid);
                  } else if (JSON.parse(msg).name == "token") {
                    //存储token信息
                    localStorage.setItem("isToken", JSON.parse(msg).value);
                  } else if (JSON.parse(msg).name == "zf") {
                    let ywbh = JSON.parse(msg).ywbh;
                    let uuid = JSON.parse(msg).uuid;
                    that.gozf(conn, ywbh, uuid);
                  } else if (JSON.parse(msg).name == "ht") {
                    let url = JSON.parse(msg).url;
                    let uuid = JSON.parse(msg).uuid;
                    that.seeHtorSqb(conn, url, uuid);
                  } else if (JSON.parse(msg).name == "pdfshow") {
                    let name = JSON.parse(msg).name;
                    let ywbh = JSON.parse(msg).ywbh;
                    let grInfo = JSON.parse(msg).grInfo;
                    let uuid = JSON.parse(msg).uuid;
                    that.pdfshowAndsignature(conn,name, ywbh,grInfo, uuid);
                  } else if (JSON.parse(msg).name == "pbcarmer") {
                    let name = JSON.parse(msg).name;
                    let uuid = JSON.parse(msg).uuid;
                    that.pbcarmer(name, conn, uuid);
                  } else if (JSON.parse(msg).name == "zjjgNotice") {
                    let name = JSON.parse(msg).name;
                    let uuid = JSON.parse(msg).uuid;
                    that.zjjgNotice(name, conn, uuid);
                  } else if (JSON.parse(msg).name == "pbscan") {
                    let name = JSON.parse(msg).name;
                    let uuid = JSON.parse(msg).uuid;
                    that.pbscan(name, conn, uuid);
                  } else if(JSON.parse(msg).name == "tlys"){
                    let gr = JSON.parse(msg).gr;
                    let uuid = JSON.parse(msg).uuid;
                    that.tlys(conn, gr, uuid);
                  } else if (JSON.parse(msg).name == "heartCheck") {
                    that.wsserver.send(
                      { uuid: conn.uuid },
                      JSON.stringify({ name: "heartOk" })
                    );
                  }
                },
                onClose: function (conn, code, reason, wasClean) {},
                // Other options
                origins: [],
                protocols: ["pad"],
                tcpNoDelay: true,
              },
              function onStart(addr, port) {},
              function onDidNotStart(reason) {}
            );
          },
          onOpen: function (conn) {

          },
          onMessage: function (conn, msg) {
            if (
              JSON.parse(msg).name == "signature" ||
              JSON.parse(msg).name == "signbitKycFn"
            ) {
              let name = JSON.parse(msg).name;
              let uuid = JSON.parse(msg).uuid;
              let grInfo = JSON.parse(msg).grInfo;
              let hddy = JSON.parse(msg).hddy;
              let ywbh = JSON.parse(msg).ywbh;
              that.signature(name, conn, uuid, grInfo, hddy, ywbh);
            } else if (JSON.parse(msg).name == "bitKycFn") {
              let hddy = JSON.parse(msg).hddy;
              let grInfo = JSON.parse(msg).grInfo;
              let uuid = JSON.parse(msg).uuid;
              that.bitKycFn(hddy, grInfo, conn, uuid);
            } else if (
              JSON.parse(msg).name == "cardOCR" ||
              JSON.parse(msg).name == "cardbitKycFn" ||
              JSON.parse(msg).name == "bankcardOCR"
            ) {
              let name = JSON.parse(msg).name;
              let uuid = JSON.parse(msg).uuid;
              that.cardOCR(name, conn, uuid);
            } else if (JSON.parse(msg).name == "token") {
              //存储token信息
              localStorage.setItem("isToken", JSON.parse(msg).value);
            } else if (JSON.parse(msg).name == "zf") {
              let ywbh = JSON.parse(msg).ywbh;
              let uuid = JSON.parse(msg).uuid;
              that.gozf(conn, ywbh, uuid);
            } else if (JSON.parse(msg).name == "ht") {
              let url = JSON.parse(msg).url;
              let uuid = JSON.parse(msg).uuid;
              that.seeHtorSqb(conn, url, uuid);
            } else if (JSON.parse(msg).name == "pdfshow") {
              let name = JSON.parse(msg).name;
              let ywbh = JSON.parse(msg).ywbh;
              let grInfo = JSON.parse(msg).grInfo;
              let uuid = JSON.parse(msg).uuid;
              that.pdfshowAndsignature(conn,name, ywbh,grInfo, uuid);
            } else if (JSON.parse(msg).name == "pbcarmer") {
              let name = JSON.parse(msg).name;
              let uuid = JSON.parse(msg).uuid;
              that.pbcarmer(name, conn, uuid);
            } else if (JSON.parse(msg).name == "zjjgNotice") {
              let name = JSON.parse(msg).name;
              let uuid = JSON.parse(msg).uuid;
              that.zjjgNotice(name, conn, uuid);
            } else if (JSON.parse(msg).name == "pbscan") {
              let name = JSON.parse(msg).name;
              let uuid = JSON.parse(msg).uuid;
              that.pbscan(name, conn, uuid);
            } else if(JSON.parse(msg).name == "tlys"){
              let gr = JSON.parse(msg).gr;
              let uuid = JSON.parse(msg).uuid;
              that.tlys(conn, gr, uuid);
            } else if (JSON.parse(msg).name == "heartCheck") {
              that.wsserver.send(
                { uuid: conn.uuid },
                JSON.stringify({ name: "heartOk" })
              );
            }
          },
          onClose: function (conn, code, reason, wasClean) {},
          // Other options
          origins: [],
          protocols: ["pad"],
          tcpNoDelay: true,
        },
        function onStart(addr, port) {},
        function onDidNotStart(reason) {}
      );
      that.wsserver.getInterfaces(function (result) {
        /*eslint-disable*/
        for (let k in result) {
          if (result.hasOwnProperty(k)) {
            that.ip = result[k].ipv4Addresses;
            // alert("ipv4地址:" + result[k].ipv4Addresses);
          }
        }
      });
    }
  },
  methods: {
    stopWebsocket(){
      // this.wsserver.stop(()=>{
      //   this.$confirm('websocket服务终止成功!',[{
      //     text:'知道了',
      //     onPress:()=>{
      //       this.$router.push('/login')
      //     }
      //   }])
      // },err=>{
      //   console.log('No server running or an error occurred', err);
      // })
    },
    //开启设置界面
    editFn() {
      this.dialog = true;
    },
    //蓝牙设置页面
    lanyaSet() {
      if (window.cordova) {
        window.cordova.plugins.InvsBle.InvsBle("set");
      }
    },
    //保存设置内容
    saveFn() {
      this.dialog = false;
      localStorage.setItem("bdcname", this.bdcname);
      localStorage.setItem("staffname", this.staffname);
      localStorage.setItem("staffnumber", this.staffnumber);
      localStorage.setItem("staffmobile", this.staffmobile);
      localStorage.setItem("staffimage", this.staffimage);
    },
    //选择图片
    imageFn(e) {
      let reader = new FileReader();
      reader.readAsDataURL(e);
      const that = this;
      reader.onload = function () {
        let imgbase64 = this.result;
        let img = new Image();
        img.src = imgbase64;
        img.onload = function () {
          that.$bit.dealImage(imgbase64, 1400, (dataurl) => {
            that.staffimage = "data:image/jpeg;base64," + dataurl;
          });
        };
      };
    },
    pbcarmer(name, conn, uuid) {
        let cordova = window.cordova;
        const that = this;
        if (cordova) {
          navigator.camera.getPicture(takeSuccess, onFail, {
            quality: 50, //像素质量[0,100]
            destinationType: Camera.DestinationType.DATA_URL,
          });
          //成功回调
         function takeSuccess(imageData) {
              that.wsserver.send(
                { uuid: conn.uuid },
                JSON.stringify({
                  name: name,
                  base64: imageData,
                  uuid: uuid,
                })
              );
          }
          //失败回调
          function onFail(message) {
            that.$message.error("拍照失败.014MDX");
          }
        }
    },
    btnRefuse(){
			this.dialog_zjjg=false
      // this.zjjgxz=false
			// this.data.zjjg=this.origin_data_zjjg
			// try{this.data.zjjg.jgxx.cjjg = null}catch(e){}
			// this.$emit('giveup',false)
      this.wsserver.send(
        { uuid: this.zjjg_conn.uuid },
        JSON.stringify({
          name: this.zjjg_name,
          agree: '0',
          uuid: this.zjjg_uuid,
        })
      );
		},
    btnAgree(){
      this.dialog_zjjg=false
			// this.firstval=this.zyzjjg[0].value
			// this.$emit('giveup',false)
      this.wsserver.send(
        { uuid: this.zjjg_conn.uuid },
        JSON.stringify({
          name: this.zjjg_name,
          agree: '1',
          uuid: this.zjjg_uuid,
        })
      );
    },
    zjjgNotice(name, conn, uuid) {
      this.dialog_zjjg=true
      this.zjjg_name=name
      this.zjjg_conn=conn
      this.zjjg_uuid=uuid
      let timer=setInterval(() => {
					if(this.time==0){
						clearInterval(timer)
					}
					this.time=this.time-1
				}, 1000);
    },
    async pbscan(name, conn, uuid) {
        let cordova = window.cordova;
        if (cordova) {
          window.bitPlugins.bitScan().then(url => {})
        }
    },
    async signature(name, conn, uuid, grInfo, hddy, ywbh) {
      if (window.cordova) {
        if (name == "signature") {
          await this.$signature({ name: name }).then(res => {
              this.wsserver.send(
                { uuid: conn.uuid },
                JSON.stringify({
                  name: name,
                  value: {
                    img: res.split(",")[1],
                  },
                  uuid: uuid,
                })
              );
            }).catch(err => {
                this.$message.error(err);
            });
        } else {
          await window.bitPlugins.bitKyc({
              grqch: grInfo.grqch,
              zjhm: grInfo.zjhm,
              options: { sycj: "mdm" },
            }).then(async (res1) => {
              if (res1.msg == "活体核验成功") {
                await this.$bit.bhqzts(hddy,ywbh).then(async zt=>{
                  await this.$signature({hddy:hddy,ywbh:ywbh, name: name }).then(res2 => {
                      try{
                        this.wsserver.send(
                            { uuid: conn.uuid },
                            JSON.stringify({
                              name: name,
                              value: {
                                img: res2.split(",")[1],
                                gr: grInfo,
                                IDCardInfo: grInfo,
                                cameraImage: res1.data.image.image_best,
                              },
                              uuid: uuid,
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
                  { uuid: conn.uuid },
                  JSON.stringify({
                    name: name,
                    value: res1,
                    uuid: uuid,
                  })
                );
              }
            }).catch((err2) => {
              this.$message.error(err2);
            });
        }
      }else{
        this.$confirm('请在移动设备上进行!',[{
          text:'知道了'
        }])
      }
    },
    async bitKycFn(hddy, grInfo, conn, uuid) {
      if (window.cordova) {
        await this.$bit.bitKycFn(hddy, grInfo).then(async (res) => {
          this.wsserver.send(
            { uuid: conn.uuid },
            JSON.stringify({
              name: "bitKycFn",
              value: {
                grInfo: grInfo,
                result: res.msg, //识别结果
              },
              uuid: uuid,
            })
          );
        });
      }
    },
    async cardOCR(name, conn, uuid) {
      if (window.cordova) {
        /*根据张老师0716指示,除铜陵外,其他地方使用平板读卡*/
        if (this.versionType.indexOf("铜陵") != -1&&name=='cardOCR') {//读取身份证信息
          //调用蓝牙读卡设备
          const that = this;
          window.cordova.plugins.InvsBle.InvsBle(
            "duka",
            function (res) {
              that.wsserver.send(
                { uuid: conn.uuid },
                JSON.stringify({
                  name: name,
                  value: {
                    grqch: JSON.parse(res).data.name,
                    zjhm: JSON.parse(res).data.idNo,
                    zjlb: "居民身份证",
                    dz: JSON.parse(res).data.address,
                  },
                  uuid: uuid,
                })
              );
            },
            function (error) {
              // alert("duka失败:" + error);
              that.$message.error(error);
            }
          );
        } else {
          this.$router.push({
            path: `/cardOCR`,
            query: {
              name: name,
              uuid: conn.uuid,
              uuid1: uuid,
            },
          });
        }
      }
    },
    async gozf(conn, ywbh, uuid) {
      if (window.cordova) {
        this.$router.push({
          path: "/goPayOffline",
          query: {
            ywbh: ywbh,
          },
        });
        this.wsserver.send(
          { uuid: conn.uuid },
          JSON.stringify({
            name: "zf",
            value: {
              result: "操作成功",
            },
            uuid: uuid,
          })
        );
      }
    },
    async seeHtorSqb(conn, url, uuid) {
      if (window.cordova) {
        this.$router.push(url);
        this.wsserver.send(
          { uuid: conn.uuid },
          JSON.stringify({
            name: "ht",
            value: {
              result: "操作成功",
            },
            uuid: uuid,
          })
        );
      }
    },
    async pdfshowAndsignature(conn, name,ywbh,grInfo,uuid) {
      //第一步 先跳转到pdf展示界面 ywbh
      this.$router.push({
            path: `/websocket/pdfview`,
            query: {
              name: name,
              uuid: conn.uuid,
              ywbh:ywbh,
              grInfo:grInfo,
              uuid1: uuid,
            },
      });
    },
    async tlys(conn, gr, uuid){
          this.$router.push({
            path: `/tlys`,
            query: {
              uuid: conn.uuid,
              gr:gr,
              uuid1: uuid,
            },
          });
    }
  },
};
</script>
<style scoped>
.wrap {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(#fff1eb, #ace0f9);
  opacity: 0.7;
  overflow: hidden;
}
</style>

