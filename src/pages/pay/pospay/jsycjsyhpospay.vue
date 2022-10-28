<template>
  <!--江苏盐城建设银行POS机支付组件-->
  <div  v-if="visible">
    <v-container id="content">
      <!--<v-btn
        class="ma-2"
        color="#64b5f6"
        dark
        ripple
        large
        min-width="250"
        @click="sendData"
    >
      发送数据
    </v-btn>-->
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
                disabled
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
                  v-model="posdata.RetCode"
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
                  v-model="posdata.RetCodeDesc"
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
                  label="凭证号"
                  color="#9575cd"
                  v-model="posdata.Posser"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="批次号"
                  color="#9575cd"
                  v-model="posdata.BatchSer"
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
                  v-model="posdata.CardNo"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="参考号"
                  color="#9575cd"
                  v-model="posdata.RefNo"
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
                  label="终端号"
                  color="#9575cd"
                  v-model="posdata.TermId"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="商户号"
                  color="#9575cd"
                  v-model="posdata.MchntId"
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
                  label="交易金额（分）"
                  color="#9575cd"
                  v-model="posdata.Tramt"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="发卡行代码"
                  color="#9575cd"
                  v-model="posdata.IssBankId"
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
                  label="主机日期"
                  color="#9575cd"
                  v-model="posdata.HostDate"
                  rows="1"
              ></v-textarea>
            </v-col>

            <v-col cols="12" sm="6">
              <v-textarea
                  disabled
                  dense
                  auto-grow
                  label="主机时间"
                  color="#9575cd"
                  v-model="posdata.HostTime"
                  rows="1"
              ></v-textarea>
            </v-col>
          </v-row>

        </div>


        <v-row v-if='shenbao' justify="center" align="center">
          <v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              @click="goTaxDeclaration"
          >
            税款申报
          </v-btn>

        </v-row>
        <v-row v-else justify="center" align="center">
          <v-btn
              class="ma-2"
              color="#64b5f6"
              dark
              ripple
              large
              min-width="250"
              :disabled="sendSaleBtn"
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
              @click="toSuccessPaid"
              v-if="successPay == true"
          >
            刷卡成功通知政融
          </v-btn>
	  <v-btn
		      class="ma-2"
		      color="#64b5f6"
		      dark
		      ripple
		      large
		      min-width="250"
		      @click="rePrint"
		      v-if="successPay == true"
		  >
		    重打印
		  </v-btn>
        </v-row>
      </v-form>
    </v-container>
  </div>
</template>

<script>
import xmlLoad from "@/pages/pay/pospay/xmlLoad";
export default {
  name: "jsycjsyhpospay",
  props: ['ywbh2','visible'],
  data() {
    return {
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


      //是否已经支付成功
      successPay:false,
      //POS机调用返回
      posdata:{},

      //支付按钮是否可以使用
      sendSaleBtn:false,

      shenbao:false,
    }
  },
  watch: {
    visible(val){
      console.log('---------->val', val);
      if(val){
        this.setValue()
      }
    }
  },
  methods: {
    //添加税款申报方法
    goTaxDeclaration() {
        this.$loading.show()
        this.$router.push({path:'/ycsksb',query:{ywbh:this.$route.query.ywbh,ywxh:this.$route.query.ywxh,pos:true}})
        return false
      
    },
    //发送xml数据
    sendData() {
      let data = `<?xml version="1.0" encoding="GBK"?>
                    <singlee>
                      <TransId>01</TransId>
                      <Tramt>000000000100</Tramt>
                      <CardType>H</CardType>
                      <TranSerial>20190201123443</TranSerial>
                    </singlee>`;

      /*this.$http.post('http://127.0.0.1:4523/mock/361518/sfzj/taxDeclaration',data).then(res=>{
        console.log('jsycjsyhpospay----->',res);
      })*/


      this.ajax("POST",'http://127.0.0.1:4523/mock2/361518/4823578',data,(res)=>{
        console.log('jsycjsyhpospay----->',res);
        let jsondata = xmlLoad.xmlObj2json(res);
        console.log(jsondata);


      })

    },
    //组件初始化设置值
    async setValue(){
      this.ywbh = this.ywbh2;
      console.log('this.ywbh2--------->',this.ywbh2);

      if(!this.isEmpty(this.ywbh)){
        console.log('this.ywbh2--------->',this.ywbh2);
        await this.getNeedPayMeng(this.ywbh,()=>{
          this.getOrderNo()
        })
        
      }else {
        this.$message.error("业务编号为空")
      }
    },
    //生成订单号
    async getOrderNo(){
      if(this.djje==null||this.djje==undefined||this.djje==0||this.djje==''){
        return
      }
      let param = {
        ywbh:this.ywbh,
        beanType:"jsYcJsyhPay",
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
    async creditCardSuccess(num){ //num 调用次数
      let param = {
        ywbh:this.ywbh,
        beanType:"jsYcJsyhEncryptPay",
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

    //查询需要支付的钱
    async getNeedPayMeng(ywbh,callback){
      await  this.$http.post("/sfzj/list", {
        ywbh: ywbh,
      }).then((res) => {
        for (let i = 0; res.shui.length > i; i++){
          if (res.shui[i].sfzzt == '-1' && res.shui[i].sm == '税务系统'){
            this.shenbao = true
          }
        }
        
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
        if(callback&&!this.shenbao){
          callback()
        }

      })

    },
    //刷卡缴费
    async send_sale(){

      //刷卡支付时在POS机返回前将按钮设置未不可用
      this.sendSaleBtn=true;

      let amount = this.djje;//待交金额
      let trantp = "01";//交易指令 银行卡消费交易为1
      let merord = this.ddh;//政融订单号(merord)  政融平台下单交易返回的订单号定长30位


      //处理金额
      amount = this.fnHandleNumber(amount);
      console.log(`send_sale() ---->  待支付金额：${amount}。支付订单号：${merord}`);

      //判断传递给POS机的数据是否符合要求
      if(this.isEmpty(amount) || this.isEmpty(trantp) || this.isEmpty(merord)||amount<=0){
        this.$message.error(`待支付金额为${amount} ; 交易指令为：${trantp} ; 订单号为：${merord} 。三个参数中至少有一个出现问题，请刷新页面尝试几次，多次出现联系工程师处理。`);
        return;
      }


      let data = `<?xml version="1.0" encoding="GBK"?>
                    <singlee>
                      <TransId>01</TransId>
                      <Tramt>${amount}</Tramt>
                      <CardType>${trantp}</CardType>
                      <TranSerial>${merord}</TranSerial>
                    </singlee>`;

      if(data.indexOf('<TranSerial></TranSerial>') != -1){
        this.$message.error('错误订单号为空。三个参数中至少有一个出现问题，请刷新页面尝试几次，多次出现联系工程师处理。');
        return;
      }

      this.ajax("POST",'http://127.0.0.1:9000',data,(res)=>{
        console.log('jsycjsyhpospay----->',res);
        let jsondata = xmlLoad.xmlObj2json(res);
        console.log(jsondata);
        console.log(jsondata.singlee);
        console.log(jsondata.singlee.RetCodeDesc);
        console.log(jsondata.RetCodeDesc);
        let singlee = jsondata.singlee
        this.posdata = singlee



        let ycsjz = `传递给POS机的数据是：[[${data}]]。POS机返回的数据是：[[${this.xml2String(res)}]]。`;


        if(singlee.RetCodeDesc=="交易成功"){//刷卡缴费成功

          //region 支付日志相关参数

          let payItems_temp = [];
          this.dzflist.forEach(v=>{
            payItems_temp.push(v.sfzjxh)
          })

          let ztparam = {
            ywbh:this.ywbh,
            beanType:"jsYcJsyhPay",
            jylsh:this.ddh,
            payItems:payItems_temp
          }

          let zrparam = {
            ywbh:this.ywbh,
            jylsh:this.ddh,
            payItems:payItems_temp,
            amount:this.djje,
            beanType:"jsYcJsyhPay",
            posdata:this.posdata
          }

          ycsjz = ycsjz + `刷卡成功将sfzjsl表的相关状态为5，表示刷卡成功，调用接口的参数为：[[${JSON.stringify(ztparam)}]]。通知政融刷卡成功的参数为：[[${JSON.stringify(zrparam)}]]。`;
          //endregion


          console.log('银行卡消费交易成功');
          this.successPay = true;
          this.$message.success(singlee.RetCodeDesc);
          this.creditCardSuccess(3);

        }else {//交易失败
          this.$message.error(singlee.RetCodeDesc)

        }

        //记录POS机相关参数作为日志
        let logdata = {
          ywbh:this.ywbh,//业务编号
          ycsjlb:'pos_zf_log_data',//预存数据类别
          ycsjmc:'pos支付日志数据',//预存数据名称
          ycsjz:ycsjz,//预存数据值   ****
        }

        this.updateOrSaveOneLog({logdata:logdata});
        setTimeout(()=>{this.sendSaleBtn=false;},1000)

      });

    },

    //刷卡成功通知政融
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
        beanType:"jsYcJsyhPay",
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
    //重打印
    async rePrint(){
      let posord = this.ddh;//pos流水号
      let trantp = "01";//交易指令 银行卡消费交易为1
      let merord = this.ddh;//政融订单号(merord)  政融平台下单交易返回的订单号定长30位
      

      
      //判断传递给POS机的数据是否符合要求
      if( this.isEmpty(merord)){
        this.$message.error(` 订单号为空，请联系管理人员。`);
        return;
      }
      
      
      let data = `<?xml version="1.0" encoding="GBK"?>
                    <singlee>
                      <TransId>12</TransId>
                      <OriPosser>${posord}</OriPosser>
                      <CardType>${trantp}</CardType>
                      <TranSerial>${merord}</TranSerial>
                    </singlee>`;
      
      if(data.indexOf('<TranSerial></TranSerial>') != -1){
        this.$message.error('错误订单号为空。三个参数中至少有一个出现问题，请刷新页面尝试几次，多次出现联系工程师处理。');
        return;
      }
      
      this.ajax("POST",'http://127.0.0.1:9000',data,(res)=>{
        console.log('重打印结果----->',res);
        })
      
    },
    //我自己封装的ajax post请求
    //method : 请求类型POST、GET  url：为连接地址，如果method为GET那么参数在url中
    ajax(method,url, data, successCallBack, failCallBack) {
      let promise = new Promise((resolve, reject) => {
        //发生ajax请求post
        //1、创建xmlHttp实例对象
        let xmlHttp = null;
        if (window.XMLHttpRequest) {  //支持其它浏览器

          //region  针对FireFox，Mozillar，Opera，Safari，IE7，IE8
          xmlHttp = new XMLHttpRequest();
          //针对某些特定版本的mozillar浏览器的BUG进行修正
          if (xmlHttp.overrideMimeType) {
            xmlHttp.overrideMimeType("text/xml");
          }
          //endregion
        } else if (window.ActiveXObject) {
          //region 针对IE6，IE5.5，IE5
          //两个可以用于创建XMLHTTPRequest对象的控件名称，保存在一个js的数组中
          //排在前面的版本较新
          var activexName = ["MSXML2.XMLHTTP", "Microsoft.XMLHTTP"];
          for (var i = 0; i < activexName.length; i++) {
            try {
              //取出一个控件名进行创建，如果创建成功就终止循环
              //如果创建失败，回抛出异常，然后可以继续循环，继续尝试创建
              xmlHttp = new window.ActiveXObject(activexName[i]);
              break;
            } catch (e) {
            }
          }
          //endregion

        }
        //2、绑定监听 readyState
        xmlHttp.onreadystatechange = function () {
          // xmlHttp.readyState === 4 表示数据接收完毕
          if (xmlHttp.readyState === 4) {
            if (xmlHttp.status == 200) { //请求成功
              /*resolve(xmlHttp.responseText);*/
              resolve(xmlHttp.responseXML);
            } else {
              reject('没有获得数据');
            }
          }
        }
        //3、open 设置请求的方式和url,true表示异步请求，默认为true。现在不推荐使用Ajax发同步请求
        xmlHttp.open('POST', url, true);
        //4、设置请求头
        xmlHttp.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
        //5、发送请求
        xmlHttp.send(data);
      });

      promise.then((data) => {
        successCallBack(data);
      }, (error) => {
        failCallBack(data);
      });

    },
    //将支付相关的数据记录到 ycsj（预存数据表），记录日志
    async updateOrSaveOneLog(logdata){
      await this.$http.post("/pay/updateOrSaveOneLog",logdata).then(res=>{
        //应该都会成功，不用处理数据
      });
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
    //返回上级页面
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
      this.successPay=false;
      this.posdata={};
      this.sendSaleBtn=false;

      this.$emit('returnPage');
    },
    //判断是否为空
    isEmpty(val){
      if(val == null || val == '' || val == undefined){
        return true
      }
      return false
    },
    xml2String(xmlObject) {
      //所有浏览器统一用这种方式处理(因为高版本的浏览器都支持)
      return (new XMLSerializer()).serializeToString(xmlObject);
    },

  }
}
</script>

<style scoped>

</style>