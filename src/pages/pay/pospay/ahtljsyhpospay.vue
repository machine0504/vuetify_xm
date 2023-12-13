<template>
  <!--安徽铜陵建设银行POS机支付子组件-->
  <div v-if="visible">
    <v-container id="content">
      <!--<v-row>
        <v-col cols="12" sm="12">
          <v-textarea
              dense
              auto-grow
              label="连接ip和端口号"
              color="#9575cd"
              v-model="wsUri"
              rows="1"
          ></v-textarea>
        </v-col>
      </v-row>-->
      <!--显示连接情况-->
      <v-alert :type="connectMsgType">{{connectMsg}}</v-alert>

      <v-row justify="center" align="center">
        <!--<v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="createWebsocket"
        >
          连接pos机
        </v-btn>

        <v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="send_sale"
        >
          刷卡缴费
        </v-btn>-->

        <!--<v-btn
            class="ma-2"
            color="#64b5f6"
            dark
            ripple
            large
            min-width="250"
            @click="closeWebSocket"
        >
          关闭连接
        </v-btn>-->

      </v-row>

      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-textarea
                disabled
                dense
                auto-grow
                label="业务编号"
                color="#9575cd"
                v-model="ywbh"
                :rules="ywbh_rules"
                rows="1"
            ></v-textarea>
          </v-col>

          <v-col cols="12" sm="6">
            <v-textarea
                :disabled="pagetype!='补登'"
                dense
                auto-grow
                label="订单号"
                color="#9575cd"
                v-model="ddh"
                :rules="ddh_rules"
                rows="1"
            ></v-textarea>
          </v-col>
        </v-row>




        <v-row>
          <v-col cols="12" sm="12">
            <v-textarea
                disabled
                dense
                auto-grow
                label="待交款"
                color="#9575cd"
                v-model="djje"
                rows="1"
            >
              <span slot="append">元</span>
            </v-textarea>
          </v-col>
        </v-row>

        <v-alert
            border="right"
            color="blue-grey"
            dark
        >
          交款总金额：{{jkzje}}元。已缴:{{yjje}}元,<span style="color: #ff0051;font-size: 22px">现需缴纳:{{djje}}元。</span>
        </v-alert>

        <div v-if="successPay">
          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="返回码"
                  color="#9575cd"
                  v-model="posdata.rspcde"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="返回信息"
                  color="#9575cd"
                  v-model="posdata.rspmes"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="商户编号"
                  color="#9575cd"
                  v-model="posdata.mercid"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="终端编号"
                  color="#9575cd"
                  v-model="posdata.termid"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="商户名称中文"
                  color="#9575cd"
                  v-model="posdata.merccn"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="发卡行标识码"
                  color="#9575cd"
                  v-model="posdata.issuer"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="卡号"
                  color="#9575cd"
                  v-model="posdata.cardno"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="操作员号"
                  color="#9575cd"
                  v-model="posdata.operid"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="卡号"
                  color="#9575cd"
                  v-model="posdata.cardno"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="交易批次号"
                  color="#9575cd"
                  v-model="posdata.termbn"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="交易凭证号"
                  color="#9575cd"
                  v-model="posdata.termtn"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="交易日期"
                  color="#9575cd"
                  v-model="posdata.trdttm"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="授权号"
                  color="#9575cd"
                  v-model="posdata.authno"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="交易系统检索号"
                  color="#9575cd"
                  v-model="posdata.refeno"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>


          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="交易金额"
                  color="#9575cd"
                  v-model="posdata.amount"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="收银流水号"
                  color="#9575cd"
                  v-model="posdata.cashtn"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="交易名称"
                  color="#9575cd"
                  v-model="posdata.trannm"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="撤销用一维码"
                  color="#9575cd"
                  v-model="posdata.ylywm"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

        </div>

        <!--<v-row>
          <v-col cols="12" sm="12">
            <v-textarea
                dense
                auto-grow
                label="问题原因"
                color="#9575cd"
                v-model="wtyy"
                :rules="wtrules"
                prepend-icon="mdi-comment-question"
                rows="1"
            ></v-textarea>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" sm="12">
            <v-select
                dense
                :items="['重要紧急', '重要不急', '不重要紧急', '不重要不紧急']"
                color="#9575cd"
                label="重要度"
                v-model="zyd"
                :rules="zydrules"
                prepend-icon="mdi-alert-box-outline"
            ></v-select>
          </v-col>
        </v-row>-->
        <div style="color:orange;text-align:center">建行POS支付</div>
        <v-row justify="center" align="center">
          <v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="createWebsocket"
          >
            连接pos机
          </v-btn>

          <v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="send_login"
          >
            签到测试
          </v-btn>

          <v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="send_sale"
              v-if="successPay == false"
          >
            刷卡缴费
          </v-btn>

          <v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="fnBuDeng"
          >
            银行卡补登
          </v-btn>




          <!--<v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="getOrderNo"
              v-if="successPay == false"
          >
            生成订单号
          </v-btn>-->



          <!--<v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="fnPaySucessInput"
          >
            缴费成功补录
          </v-btn>-->

          <v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="toSuccessPaid"
              v-if="successPay == true"
          >
            刷卡成功通知政融
          </v-btn>

        </v-row>
      <div style="color:orange;text-align:center">一卡(码)清缴</div>
       <div style="display:flex;justify-content:center;">
          <img :src="yikaqingImgUrl" alt="" style="width:200px;height:200px;display:block">
       </div>
      </v-form>
    </v-container>
  </div>
</template>

<script>

export default {
  name: "ahtljsyhpospay",
  props:['ywbh2','visible','pagetype'],
  data(){
    return{
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      versionType: window.baseConfig.versionType,
      valid: true, //form表单校验结果
      ywbh:'',//业务编号
      ddh:'',//订单号
      yjje:'0',//已交金额
      djje:'0',//待交金额
      jkzje:'0',//交款总金额
      ywbh_rules: [(v) => !!v || "业务编号不能为空"],
      ddh_rules: [(v) => !!v || "订单号不能为空"],
      dzflist:[],//待支付的列表
      yzflist:[],//已支付的列表



      /*websoket 相关参数开始*/
      wsUri:"ws://127.0.0.1:30002",
      echo_websocket:null,//websocket对象
      connectMsgType:'info',
      connectMsg:'连接中',
      /*websoket 相关参数结束*/

      //是否已经支付成功
      successPay:false,
      //POS机调用返回
      posdata:{},
      yikaqingImgUrl:''

    };
  },
  watch:{
    visible(val){
      console.log('---------->val', val);
      if(val){
        this.setValue()
      }
    }
  },
  methods:{
    //组件初始化设置值
    async setValue(){
      this.ywbh = this.ywbh2;

      console.log('this.ywbh2--------->',this.ywbh2);

      this.websocket_init();
      if(!this.isEmpty(this.ywbh)){

        await this.taxDeclaration()

        console.log('完成税务申报');

        if('补登'!=this.pagetype){
          await this.getNeedPayMeng(this.ywbh)
          console.log('------->',this.pagetype);
          await this.getOrderNo()
        }else {
          await this.getNeedPayMeng2(this.ywbh)
        }
        //铜陵生成一卡清二维码
        await this.$http.post('/pay/createPosOrder',{
          ywbh:this.ywbh,
          beanType:'ahTlYkqPay',
          payItems:'',
          amount:this.djje
        }).then(res=>{
          console.log(res)
          if(res){
            if(res.payUrl){
              this.yikaqingImgUrl=res.payUrl
            }else{
              this.$confirm('未返回支付地址(payurl)!',[{
                text:'知道了'
              }])
            }
          }
        })
      }else {
        this.$message.error("业务编号为空")
      }
    },
    //税务申报
    async taxDeclaration(){
      let that = this
      let param = {
        ywbh:this.ywbh
      }
      await this.$http.post('/sfzj/taxDeclaration',param).then((res)=>{
        if(res != '操作成功' && res != '已完成税款申报'){
          that.$message.error("税务申报失败");
          that.returnPage();
        }
      })

    },
    //将连接情况输出到屏幕  type : success  info  warning error
    writeToScreen(msg,type){
      this.connectMsg = msg;
      this.connectMsgType = type;
    },
    //websocket初始化
    websocket_init() {
      // this.writeToScreen("正在连接到pos机 " + this.wsUri,'info');
      this.writeToScreen("正在连接到pos机 ",'info');
      this.createWebsocket();

    },
    //创建websocket服务
    createWebsocket() {
      const that = this
      this.echo_websocket = new WebSocket(this.wsUri);
      this.echo_websocket.onopen = function (evt) {
        // that.writeToScreen('成功连接到pos机：'+that.wsUri,'success');
        that.writeToScreen('成功连接到pos机','success');
        console.log("web socket 连接成功");

        //doSend(textID.value);
      };

      this.echo_websocket.onmessage = function (evt) {
        that.writeToScreen('Received message: '+ evt.data,'info');
        console.log("web socket Received message:"+ evt.data);
        //echo_websocket.close();
        //处理POS机返回
        let posdata=JSON.parse(evt.data);
        console.log(typeof (posdata));
        console.log(posdata);
        console.log(posdata.trantp);
        if(posdata.trantp =='51'){ //签到测试返回
          console.log('aaaa');
          that.$message.info(posdata.rspmes)
        }

        if(posdata.trantp=='01'||posdata.trantp=='64'){//01银行卡消费交易   64银行卡补登
          that.posdata = posdata;
          console.log('银行卡消费交易');

          if(that.posdata.rspcde == '00'){//银行卡消费交易成功
            console.log('银行卡消费交易成功');
            that.successPay=true;
            that.$message.success(posdata.rspmes)
            that.creditCardSuccess(3)

          }else {//刷卡支付失败
            //输出交易失败的原因
            that.$message.error(posdata.rspmes)

          }


        }


      };

      this.echo_websocket.onerror = function (evt) {

        that.writeToScreen(evt.data,"error");

        this.echo_websocket.close();
        console.log("web socket error:"+ evt.data);

      };

      this.echo_websocket.onclose = function () {
        that.writeToScreen('连接已关闭');
        console.log("web socket 连接已关闭");
        setTimeout(that.createWebsocket(),400);

      };
      /*this.writeToScreen("","info")*/

    },
    //判断是否为空
    isEmpty(val){
      if(val == null || val == ''){
        return true
      }
      return false
    },

    //关闭连接
    closeWebSocket() {
      this.echo_websocket.close();
    },

    //通过websocket发送数据
    doSend(message) {
      let res = this.echo_websocket.send(message);
      console.log("WebSocket send Message:"+message);
      console.log(res);
    },
    //签到测试
    send_login() {
      var sendData = "{ \"trantp\" : \"51\" }";
      if (this.echo_websocket != null && this.echo_websocket.readyState == 1) {
        this.doSend(sendData);
        //writeToScreen("send data: " + sendData);

      } else {
        this.writeToScreen("POS机未连接，请先连接POS机","error");
        //重新连接后，跟着马上发送数据会失败！（我猜测是异步执行的关系）
        //得等到  连接成功事件收到后 再发送。
      }

    },
    //刷卡
    send_sale() {
      let amount = this.djje;//待交金额
      let trantp = "01";//交易指令 银行卡消费交易为1
      let merord = this.ddh;//政融订单号(merord)  政融平台下单交易返回的订单号定长30位

      //处理金额
      amount = this.fnHandleNumber(amount)
      let sendData = {
        "amount":amount,
        "trantp":trantp,
        "merord":merord
      }
      // let sendData = "{ \"amount\": \"000000000001\",\"trantp\" : \"01\",\"merord\":\"105000073946436200601113301005\"}"
      console.log(sendData);
      if (this.echo_websocket != null && this.echo_websocket.readyState == 1) {
        this.doSend(JSON.stringify(sendData));
        //	writeToScreen("send data: " + sendData);

      } else {

        this.writeToScreen("POS机未连接，请先连接POS机",'error');
        //重新连接后，跟着马上发送数据会失败！（我猜测是异步执行的关系）

        //得等到  连接成功事件收到后 再发送。

      }

    },
    //银行卡补登
    fnBuDeng(){
      let data = {
        trantp:'64',
        merord:this.ddh //订单号
      }
      console.log('补登参数：',data);
      this.doSend(JSON.stringify(data));

    }
    ,
    fnPaySucessInput(){

    },
    //处理交易的支付金额
    fnHandleNumber(amount){
      console.log('用户需要支付的金额：'+amount);
      let temp = amount;
      temp=temp*100;
      temp=temp.toFixed(0);
      //需要补充的0的个数
      let num_0 = 12-String(temp).length;
      let res = "0".repeat(num_0)+''+temp;
      console.log('处理成pos机可识别的金额：'+res);
      return res;
    },
    //查询需要支付的钱
    async getNeedPayMeng(ywbh){
      await  this.$http.post("/sfzj/list", {
        ywbh: ywbh,
      }).then((res) => {
        console.log('getNeedPayMeng --------->',res);
        this.jkzje = res.zfzje;
        let wxzj = res.wxzj;//维修资金
        let ldgh = res.ldgh;//联动过户
        let shui = res.shui;//税费
        let fksfk = res.fksfk;//房款首付款
        let dzfk = 0;
        if(wxzj.length>0){
          wxzj.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(ldgh.length>0){
          ldgh.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(shui.length>0){
          shui.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(fksfk.length>0){
          fksfk.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        console.log('this.dzflist --- >',this.dzflist);
        console.log('this.yzflist ---->',this.yzflist);

        this.djje = dzfk;
        this.jkzje=this.jkzje.toFixed(2);
        this.yjje = parseFloat(this.jkzje) - parseFloat(this.djje);
        this.yjje = parseFloat(this.yjje).toFixed(2);


      })

    },

    //查询需要支付的钱，用于补登
    async getNeedPayMeng2(ywbh){
      await  this.$http.post("/sfzj/list", {
        ywbh: ywbh,
      }).then((res) => {
        console.log('getNeedPayMeng --------->',res);
        this.jkzje = res.zfzje;
        let wxzj = res.wxzj;//维修资金
        let ldgh = res.ldgh;//联动过户
        let shui = res.shui;//税费
        let fksfk = res.fksfk;//房款首付款
        let dzfk = 0;
        if(wxzj.length>0){
          wxzj.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1||v.sfzzt==5){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(ldgh.length>0){
          ldgh.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1||v.sfzzt==5){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(shui.length>0){
          shui.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1||v.sfzzt==5){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        if(fksfk.length>0){
          fksfk.forEach(v=>{
            if(v.sfzzt==0||v.sfzzt==-1||v.sfzzt==5){//表示待支付
              dzfk = parseFloat(dzfk)+parseFloat(v.xzhbqfs);
              dzfk = parseFloat(dzfk).toFixed(2);
              this.dzflist.push(v)
            }

            if (v.sfzzt==1){
              this.yzflist.push(v)
            }
          })
        }

        console.log('this.dzflist --- >',this.dzflist);
        console.log('this.yzflist ---->',this.yzflist);

        this.djje = dzfk;
        this.jkzje=this.jkzje.toFixed(2);
        this.yjje = parseFloat(this.jkzje) - parseFloat(this.djje);
        this.yjje = parseFloat(this.yjje).toFixed(2);


      })

    },
    //生成订单号
    async getOrderNo(){
      if(this.djje==null||this.djje==undefined||this.djje==0||this.djje==''){
        return
      }
      let param = {
        ywbh:this.ywbh,
        beanType:"ahTlJsyhPay",
        payItems:[],
        amount:this.djje
      }
      this.dzflist.forEach(v=>{
        console.log('v---->',v);
        param.payItems.push(v.sfzjxh)
      })

      console.log('获取订单号的参数------->',param);

      this.$http.post("/pay/createPosOrder",param).then(res=>{
        this.ddh = res.payOrderNo;
      })


    },
    //刷卡成功通知状态为5
    async creditCardSuccess(num){ //调用次数
      let param = {
        ywbh:this.ywbh,
        beanType:"ahTlJsyhPay",
        jylsh:this.ddh,
        payItems:[]
      }
      this.dzflist.forEach(v=>{
        console.log('v---->',v);
        param.payItems.push(v.sfzjxh)
      })

      console.log('creditCardSuccess获取订单号的参数------->',param);

      await this.$http.post("/pay/creditCardSuccess",param).then(res=>{
        console.log('creditCardSuccess--------->',res);
        if(res=="操作失败"){
          if(parseInt(num)>0){
            setTimeout(this.creditCardSuccess(parseInt(num)-1),500)//500毫秒再次执行
          }else {
            this.$message.error("刷卡错误，请联系运维人员。")
          }

        }

      })

    },
    //刷卡支付成功通知政融
    async toSuccessPaid(){

      let payItems=[]
      this.dzflist.forEach(x=>{
        payItems.push(x.sfzjxh)
      })

      let param = {
        ywbh:this.ywbh,
        jylsh:this.ddh,
        payItems:payItems,
        amount:this.djje,
        beanType:"ahTlJsyhPay",
        posdata:this.posdata
      }
      let that = this


      await this.$http.post("/pay/savePosSucessData",param).then(res=>{
        console.log('通知政融接口返回数据',res);
        if(res == '通知政融成功'){
          that.$message.success(res);
          /*this.$router.go(-1)*/
          this.returnPage();

        }
      })
    },
    returnPage(){
      this.grInfo='';
      this.versionType=window.baseConfig.versionType;
      this.valid = true;
      this.ywbh='';
      this.ddh='';
      this.yjje='';
      this.djje='';
      this.jkzje='';
      this.dzflist=[];
      this.yzflist=[];

      this.echo_websocket=null;
      this.connectMsgType='info';
      this.connectMsg='连接中';
      this.successPay=false;
      this.posdata={};

      this.$emit('returnPage');
    }

  }
}
</script>

<style scoped>

</style>