<template>
    <div class='content' id="pdfDom">
      <div class='table'>
          <div class='title'>不动产登记簿查询记录</div>

          <div class='info-first'>
            <div class='first-left'>不动产基本信息</div>
            <div class='first-right'>查询编号:{{searchId}}</div>
          </div>
          <div class='content-first'>
            <div class='item'>
               <div class='item-box-one'>土地坐落</div>
               <div class='item-box-twot' >{{houseData.yd_f.zl!=''&&houseData.yd_f.zl?houseData.yd_f.zl:'/'}}</div>
            </div>
            <div class='item-two'>
              <div class='item-box-one'>不动产单元号</div>
              <div class='item-box-two' >
              <span v-if="houseData.yd_f.zhlist[0].hlist[0].hdjdydm!=''">
                {{houseData.yd_f.zhlist[0].hlist[0].hdjdydm!=''&&houseData.yd_f.zhlist[0].hlist[0].hdjdydm?houseData.yd_f.zhlist[0].hlist[0].hdjdydm:'/'}}
                </span>
              <span v-else>/</span>
              </div>
              <div class='item-box-one' >不动产类型</div>
              <div class='item-box-three'>
                {{houseData.businessinfo.bdclx!=''&&houseData.businessinfo.bdclx!=null?houseData.businessinfo.bdclx:'/'}}  
              </div>
            </div>
            <div class='item-three'>
              <div class='item-box-one'>不动产面积</div>
              <div class='item-box-two'>
                {{houseData.yd_f.zhlist[0].hlist[0].jzmj!=''&&houseData.yd_f.zhlist[0].hlist[0].jzmj?houseData.yd_f.zhlist[0].hlist[0].jzmj:'/'}}
               m<sup>2</sup></div>
              <div class='item-box-one'>不动产用途</div>
              <div class='item-box-three'>
                {{houseData.yd_f.zhlist[0].hlist[0].ghyt&&houseData.yd_f.zhlist[0].hlist[0].ghyt!=''?houseData.yd_f.zhlist[0].hlist[0].ghyt:'/'}}
              </div>
            </div>
            <div class='item-three-two'>
              <div class='item-box-one'>权利类型</div>
              <div class='item-box-two'>
                {{houseData.yd_ql.syq[0].qllx&&houseData.yd_ql.syq[0].qllx!=''?houseData.yd_ql.syq[0].qllx:'/'}}
              </div>
              <div class='item-box-one'>权利性质</div>
              <div class='item-box-two' style='line-height:40px;border-right:0px'>
                {{houseData.yd_ql.syq[0].qlxz&&houseData.yd_ql.syq[0].qlxz!=''?houseData.yd_ql.syq[0].qlxz:'/'}}
              </div>
            </div>
            <div class='item' style='border-top:0px'>
               <div class='item-box-one'>土地使用期限</div>

               <div class='item-box-twot'>{{houseData.yd_ql.syq[0].qlqsrq}}至{{houseData.yd_ql.syq[0].qljsrq}}</div>
            </div>
          </div>

          <div class='info-second' style='margin-top:30px'>
            <div class='info-first'>
            <div class='first-left'>权利信息</div>
            </div>
            <div class='item-box-four'>
               <div class='item-four-one'>权证号</div>
                <div class='item-four-one'>权利人</div>
                <div class='item-four-one'>共有方式</div>
                <div class='item-four-two'>共有比例</div>
                <div class='item-four-one' style='border-right:0px'>登簿日期</div>
            </div>
            <div class='item-box-five ' v-for='item in houseData.yd_ql.syq' :key='item.grqch'>
                <div class='item-four-one'>{{item.djywzmzshm!=''&&item.djywzmzshm?item.djywzmzshm:'/'}}</div>
                <div class='item-four-one'>{{item.grqch!=''&&item.grqch?item.grqch:'/'}}</div>
                <div class='item-four-one'>{{item.gyqk!=''&&item.gyqk?item.gyqk:'/'}}</div>
                <div class='item-four-two '>{{item.gyfe!=''&&item.gyfe?item.gyfe:'/'}}</div>
                <div class='item-four-one' style='border-right:0px'>
                {{houseData.businessinfo.fdcq_djsj!=''&&houseData.businessinfo.fdcq_djsj!=null?houseData.businessinfo.fdcq_djsj:'/'}}
                </div>
            </div>
             <div class='item-box-four'  style='border-top:0px'>
               <div class='item-four-one'>附记</div>
                <div class='item-box-twot'>/</div>
            </div>
          </div>

          <div class='info-third' style='margin-top:30px'>
            <div class='info-first'>
              <div class='first-left'>他项权利信息</div>
            </div>
            <div class='item-box-six'>
              <div class='item-six-one'><span  class='font-style'>不动产权证明号</span></div>
              <div class='item-six-one'><span  class='font-style'>他项权人</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>抵押面积<br></span></div>
              <div class='item-six-one width-two'><span  class='font-style'>抵押类型</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>申请类型</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>被担保主债权数额/最高债权数额(元)</span></div>
              <div class='item-six-one width-two'><span  class='font-style'>债务履行期限/债权确定时间</span></div>
              <div class='item-six-one width-two' style='border-right:0px'><span  class='font-style'>登簿时间</span></div>
            </div>
            <div class='item-box-six' style='border-top:0px' v-for='item in  taquanArr' :key='item.grqch'>
              <div class='item-six-one'><span>{{item.djywzmzshm!=''&&item.djywzmzshm?item.djywzmzshm:'/'}}</span></div>
              <div class='item-six-one'><span>{{item.grqch!=''&&item.grqch?item.grqch:'/'}}</span></div>
              <div class='item-six-one width-two'>
                <span>{{houseData.yd_f.zhlist[0].hlist[0].jzmj!=''&&houseData.yd_f.zhlist[0].hlist[0].jzmj?houseData.yd_f.zhlist[0].hlist[0].jzmj:'/'}}m<sup>2</sup></span>
            </div>
              <div class='item-six-one width-two'>
                <span v-if="item.dyfs=='1'">一般抵押</span>
                <span v-else-if="item.dyfs=='2'">最高额抵押</span>
                <span v-else>{{item.dyfs?item.dyfs:'/'}}</span>
             </div>
              <div class='item-six-one width-two'>
                <span>{{houseData.businessinfo.dyq_djyy!=''&&houseData.businessinfo.dyq_djyy?houseData.businessinfo.dyq_djyy:'/'}}</span>
              </div>
              <div class='item-six-one width-two'><span>{{item.cjjg!=''&&item.cjjg?item.cjjg:'/'}}</span></div>
              <div class='item-six-one width-two'><span>{{item.qlqsrq}}至{{item.qljsrq}}</span></div>
              <div class='item-six-one width-two' style='border-right:0px'>
                <span>{{houseData.businessinfo.dyq_djsj!=''&&houseData.businessinfo.dyq_djsj!=null?houseData.businessinfo.dyq_djsj:'/'}}</span>
              </div>
            </div>
            <div class='item-box-six' style='border-top:0px' v-if='taquanArr.length==0' >
              <div class='item-six-one'><span>/</span></div>
              <div class='item-six-one'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two'><span>/</span></div>
              <div class='item-six-one width-two' style='border-right:0px'><span>/</span></div>
            </div>
          </div>


          <div class='info-third' style='margin-top:30px'>
            <div class='info-first'>
              <div class='first-left'>查封信息</div>
            </div>
            <div class='item-box-seven'>
              <div class='item-seven-box'>限制权人</div>
              <div class='item-seven-box'>查封期限</div>
              <div class='item-seven-box'>查封文号</div>
              <div class='item-seven-box'>查封时间</div>
              <div class='item-seven-box' style='border-right:0px'>备注</div>
            </div>
            <div class='item-box-nine' style='border-top:0px' v-for='item in xzquanArr' :key='item.grqch' >
              <div class='item-seven-box'><span>{{item.cfjg}}</span></div>
              <div class='item-seven-box'><span>{{item.qlqsrq}}至{{item.qljsrq}}</span></div>
              <div class='item-seven-box'>
                <spaN>{{item.cfwh}}</span>
                </div>
              <div class='item-seven-box'>
                <span>
                  {{houseData.businessinfo.xzq_djsj&&houseData.businessinfo.xzq_djsj!=''?houseData.businessinfo.xzq_djsj:'/'}}
              </span>
              
              </div>
              <div class='item-seven-box' style='border-right:0px'>
                <span> {{houseData.businessinfo.xzq_djyy&&houseData.businessinfo.xzq_djyy!=''?houseData.businessinfo.xzq_djyy:'/'}}</span>
              </div>
            </div>
            <div class='item-box-seven' style='border-top:0px' v-if='xzquanArr.length==0'>
              <div class='item-seven-box'>/</div>
              <div class='item-seven-box'>/</div>
              <div class='item-seven-box'>/</div>
              <div class='item-seven-box'>/</div>
              <div class='item-seven-box' style='border-right:0px'></div>
            </div>
          </div>

          <div class='info-third' style='margin-top:30px'>
            <div class='info-first'>
              <div class='first-left'>锁定情况</div>
            </div>
            <div class='item-box-seven'>
              <div class='item-seven-boxt'>锁定人</div>
              <div class='item-seven-boxt'>锁定原因</div>
              <div class='item-seven-boxt' style='border-right:0px'>登记时间</div>
            </div>
            <div class='item-box-nine' style='border-top:0px' v-for='item in xzxx' :key='item.YWH'>
              <div class='item-seven-boxtt'><span>{{item.XZRQC}}</span></div>
              <div class='item-seven-boxtt'><span>{{item.DJYY}}</span></div>
              <div class='item-seven-boxtt' style='border-right:0px'><span>{{item.DJSJ}}</span></div>
            </div>
            <div class='item-box-seven' style='border-top:0px' v-if='xzxx.length<1'>
              <div class='item-seven-boxt'>/</div>
              <div class='item-seven-boxt'>/</div>
              <div class='item-seven-boxt' style='border-right:0px'>/</div>
            </div>
          </div>

           <div  class='info-third' style='margin-top:30px;padding-bottom:50px'>
             <div v-if="versionType.indexOf('盐城')>=0&&!dfq" class='text-info'>
               免责声明<br>
               1. 本次查询范围为市区主城区范围(含亭湖区、盐都区、盐城经济技术开发区、盐南高新区)，查询数据结果来源为盐城市区不动产登记系统<br>
               2. 查询结果不含无身份证号或者已出售、已注销的房屋登记信息，请申请人核实查询结果，如信息有误请及时在APP上反馈错误信息或
               至盐城不动产登记中心现场复核，如电子查询结果与纸质档案不一致的，以纸质档案为准<br>
               3. 请妥善保管查询结果证明，如涉及国家机密、个人隐私或商业机密，查询人负保管
               责任；因保管不善、信息泄露或不正当使用产生的一切法律责任，均由查询人自行承担
             </div>
             <div v-if="versionType.indexOf('盐城')>=0&&dfq" class='text-info'>
               免责声明<br>
               1. 本次查询范围为大丰区范围，查询数据结果来源为大丰区不动产登记系统<br>
               2. 查询结果不含无身份证号或者已出售、已注销的房屋登记信息，请申请人核实查询结果，如信息有误请及时在APP上反馈错误信息或
               至大丰区不动产登记中心现场复核，如电子查询结果与纸质档案不一致的，以纸质档案为准<br>
               3. 请妥善保管查询结果证明，如涉及国家机密、个人隐私或商业机密，查询人负保管
               责任；因保管不善、信息泄露或不正当使用产生的一切法律责任，均由查询人自行承担
             </div>
             <div class='text-info' style='text-align:right;margin-top:40px'>
               {{nowDate}}
             </div>
           </div>
      </div>
    </div>
</template>

<script>
import html2Canvas from 'html2canvas';
import JsPDF from 'jspdf';
export default {
    name:'housedetailesu',
    data(){
        return{
			html2Canvas,
			JsPDF,
            houseData: {},
            loadshow:false,
            listData:{},
            isShowtaquan:true,
            taquanArr:[],
            xzquanArr:[],

            isShowTq:true,
            isShowCf:true,

            searchId:'',
            nowDate:"",

            mianji:'',

            xzxx:[],
			grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
            versionType: window.baseConfig.versionType,
            dfq:false,
        }
    },
    mounted(){
      let isdfq = localStorage.getItem('panduandfq')
      if(isdfq=='true'){
          this.dfq = true
      }else{
          this.dfq = false
      }
       //获取列表页存下的参数
       this.listData = JSON.parse(sessionStorage.getItem('houseInfoSu')) 
       this.listData.czlx='ck'
       this.listData.ywxh='15991'
	     this.$loading.show()
       this.$http.post("/myhouse/business/house/info", this.listData)
        .then((res) => {
        this.$loading.show()
        this.houseData = res;
        if(this.houseData.yd_f.zhlist[0].hlist[0].mjdw=='平方米'){
        }else if(this.houseData.yd_f.zhlist[0].hlist[0].mjdw=='亩'){
           this.houseData.yd_f.zhlist[0].hlist[0].jzmj = this.houseData.yd_f.zhlist[0].hlist[0].jzmj * 666.6666
        }else if(this.houseData.yd_f.zhlist[0].hlist[0].mjdw=='公顷'){
          this.houseData.yd_f.zhlist[0].hlist[0].jzmj = this.houseData.yd_f.zhlist[0].hlist[0].jzmj * 10000
        }
      
        //以下判断是否有抵押权,判断情况为，如果抵押人中有与所有权不相同的人，则视为存在抵押情况
        try{ 
        this.houseData.yd_ql.syq.forEach(item=>{
            let a = false
            this.houseData.yd_ql.dyq.forEach(itemt=>{
              if(item.grqch==itemt.grqch){
                  a = true
                }
            })
            if(!a){
                this.taquanArr = this.houseData.yd_ql.dyq
            }
        })
        }catch(e){
              this.taquanArr = []
        }
         //以下判断为是否拥有查封信息，如果限制权中有与所有权不相同的人，则视为存在查封信息
        try{ 
        this.houseData.yd_ql.syq.forEach(item=>{
            let b = false
            this.houseData.yd_ql.xzq.forEach(itemt=>{
              if(item.grqch==itemt.grqch){
                  b = true
                }
            })
            if(!b){
                this.xzquanArr = this.houseData.yd_ql.xzq
                
            }
        })
        }catch(e){
              this.xzquanArr = []
        }
         
        try{
          if(this.houseData.businessinfo.xzxx.length>0){
            this.xzxx = this.houseData.businessinfo.xzxx
            this.xzxx.forEach((item,index)=>{
              this.xzxx[index].DJSJ = item.DJSJ.substring(0,10)
            })
          }
        }catch(e){
          this.xzxx = []
        }
       
         //初始化时间
         this.dateFn()
         this.initSearchId()
		 this.$loading.show()
     if(this.versionType.indexOf('盐城')>=0){
       this.toGetPdf();
     }
		 
         this.$loading.hide()
      });
    },
    methods:{
        obsever(obj){
          let obje = obj
            for(let key in obje){
                if(obje[key]==null||obje[key]==''){
                    obje[key] = '/'
                }
            }
          return obje
        },
		toGetPdf(download = true) {
		  this.$loading.show()
		  this.$nextTick(() => {
			setTimeout(() => { 
			  window.scrollTo(0, 0);     //这行代码很重要，它让页面的滚动条跳到了最上方如果点击打印按钮的时候,滚动条没有在最上方,打印内容会是不完整的,体验也会差
			  let title ="不动产登簿查询记录"
			  //download：false为不下载，这里调用了刚刚引用的全局函数，.then得到的值是base64位的pdf文件
			  this.getPdf(title, download).then((res) => {
					console.log("准备上传");
					this.UploadPdf(res);
				});
			 }, 100);
		  }); 
		},
		getPdf(reportName, isDownload = true) {
			return new Promise((resolve, reject) => {
				let title = reportName
				html2Canvas(document.querySelector('#pdfDom'), {
				  allowTaint: true,
				  taintTest: false,
				  useCORS: true,
				  dpi: window.devicePixelRatio * 6, //将分辨率提高到特定的DPI 提高四倍
				  scale: 6, //按比例增加分辨率
				  height: document.getElementById('pdfDom').scrollHeight,
				  windowHeight: document.getElementById('pdfDom').scrollHeight
				}).then(function (canvas) {
				  let contentWidth = canvas.width
				  let contentHeight = canvas.height
				  let pageHeight = contentWidth / 592.28 * 841.89
				  let leftHeight = contentHeight
				  let position = 0
				  let imgWidth = 595.28
				  let imgHeight = 592.28 / contentWidth * contentHeight
				  let pageData = canvas.toDataURL('image/jpeg', 1.0)
				  let PDF = new JsPDF('', 'pt', 'a4')
				  if (leftHeight < pageHeight) {
					PDF.addImage(pageData, 'JPEG', 0, 0, imgWidth, imgHeight)
				  } else {
					while (leftHeight > 0) {
					  PDF.addImage(pageData, 'JPEG', 0, position, imgWidth, imgHeight)
					  leftHeight -= pageHeight
					  position -= 841.89
					  if (leftHeight > 0) {
						PDF.addPage()
					  }
					}
				  }
				  //不下载，获取base64文件即可
				  //PDF.save(title + '.pdf')
				   // 删除本地存储的base64字段
				  let pdfData = PDF.output('datauristring')//获取base64Pdf
				  resolve(pdfData)
				})
			})
		},
		//上传pdf接口
		async UploadPdf(res) {
		 //res拿到base64的pdf
		  let pdfBase64Str = res;
		  let subs_Base64Str =pdfBase64Str.split(",")[1];
		  let title ="不动产登簿查询记录"
		  var myfile = this.dataURLtoFile(pdfBase64Str, title + ".pdf");//调用一下下面的转文件流函数
		  var formdata = new FormData();
		  formdata.append("file", myfile); // 文件对象
		  
		  await this.$http.post('/export/getbdcdbcx',{
		    pdfbase64:subs_Base64Str,
			grqch:this.grInfo.grqch,
			zjhm:this.grInfo.zjhm,
		    formdata:formdata
		  }).then(res=>{
			  console.log("上传pdf接口", res);
			  this.$loading.hide()
		    this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/file/downloadpdf?id=${res.wjxh}`) })
		  })
		},
		/*
		将base64转换为文件,接收2个参数，第一是base64，第二个是文件名字
		最后返回文件对象
		*/
	   dataURLtoFile(dataurl, filename) {
		  var arr = dataurl.split(","),
			mime = arr[0].match(/:(.*?);/)[1],
			bstr = atob(arr[1]),
			n = bstr.length,
			u8arr = new Uint8Array(n);
		  while (n--) {
			u8arr[n] = bstr.charCodeAt(n);
		  }
		  return new File([u8arr], filename, { type: mime });
		},
        //初始化查询编号
        initSearchId(){
			this.$loading.show()
            let now = new Date()
            var year = now.getFullYear();
            let month = now.getMonth();//得到月份
            let date = now.getDate();//得到日期
            let hour = now.getHours();//得到小时
            let minu = now.getMinutes();//得到分钟
            var sec = now.getSeconds();//得到秒
             month = month + 1;
            if (month < 10) month = "0" + month;
            if (date < 10) date = "0" + date;
            if (hour < 10) hour = "0" + hour;
            if (minu < 10) minu = "0" + minu;

             this.searchId = year +  month + date+  hour  + minu ;
             this.nowDate = year+'年'+month+'月'+date+"日"+hour+'时'+minu+'分'+sec+'秒'
        },
        //初始化日期格式
        dateFn(){
          this.$loading.show()
          if(this.houseData.yd_ql.syq[0].qlqsrq!=''&&this.houseData.yd_ql.syq[0].qlqsrq){
            this.houseData.yd_ql.syq[0].qlqsrq =  this.houseData.yd_ql.syq[0].qlqsrq.substring(0,10)
          }else{
            this.houseData.yd_ql.syq[0].qlqsrq ='/'
          }

          if(this.houseData.yd_ql.syq[0].qljsrq!=''&&this.houseData.yd_ql.syq[0].qljsrq){
            this.houseData.yd_ql.syq[0].qljsrq =  this.houseData.yd_ql.syq[0].qljsrq.substring(0,10)
          }else{
            this.houseData.yd_ql.syq[0].qljsrq ='/'
          }

          if(this.taquanArr.length>0){
              this.taquanArr.forEach((item,index)=>{
                  if(item.qlqsrq!=''&&item.qlqsrq ){
                      this.taquanArr[index].qlqsrq = this.taquanArr[index].qlqsrq.substring(0,10)
                  }else{
                       this.taquanArr[index].qlqsrq ='/'
                  }
 
                  if(item.qljsrq!=''&&item.qljsrq){
                      this.taquanArr[index].qljsrq = this.taquanArr[index].qljsrq.substring(0,10)
                  }else{
                       this.taquanArr[index].qljsrq ='/'
                  }
              })
          }
          if(this.xzquanArr.length>0){
             this.xzquanArr.forEach((item,index)=>{
                  if(item.qlqsrq!=''&&item.qlqsrq ){
                      this.xzquanArr[index].qlqsrq = this.xzquanArr[index].qlqsrq.substring(0,10)
                  }else{
                       this.xzquanArr[index].qlqsrq ='/'
                  }
 
                  if(item.qljsrq!=''&&item.qljsrq){
                      this.xzquanArr[index].qljsrq = this.xzquanArr[index].qljsrq.substring(0,10)
                  }else{
                       this.xzquanArr[index].qljsrq ='/'
                  }
              })
          }
        },
    },

    
}
</script>

<style lang="scss" scoped>
.content{
    height:100%;
    width:100%;
    overflow-x: auto;
    .table{
        width:800px;
        margin-left:auto;
        margin-right:auto;
        padding-top:20px;
        .title{
            width:100%;
            height:60px;
            font-size:20px;
            text-align:center;
            line-height:60px;
            font-weight:bold;
            margin-bottom:20px;
        }
        
    }
}

//表格前标题样式
.info-first{
            height:30px;
            width:100%;
            line-height:30px;
            .first-left{
                float:left;
                height:30px;
                 line-height:30px;
                 text-align:left;
                 font-weight:bold;
                 font-size:18px;
                 padding-left:5px;
            }
            .first-right{
                float:right;
                height:30px;
                 line-height:30px;
                 text-align:right;
                  font-weight:bold;
                 font-size:18px;
                 padding-right:5px;
            }
        }


//第一个表格的样式

.item{
            width:100%;
            border:1px solid #000;
            height:22px;
            .item-box-one{
                width:25%;
                height:20px;
                border-right:1px solid #000;
                text-align:center;
                font-size:16px;
                line-height:20px;
                font-weight:bold;
                float:left;
            }
            .item-box-twot{
                width:65%;
                height:20px;
                padding-left:5px;
                text-align:left;
                font-size:16px;
                line-height:20px;
                padding-left:5px;
                float:left;
            }
        }

.item-two{
            width:100%;
            border-bottom:1px solid #000;
            border-left:1px solid #000;
            border-right:1px solid #000;
            height:40px;
            .item-box-one{
                width:25%;
                height:40px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:40px;
                font-weight:bold;
                float:left;
            }
            .item-box-two{
                width:25%;
                height:40px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                  float:left;
                text-align:left;
                padding-left:5px;
                word-wrap:break-word;
                  box-sizing:border-box;
            }
            .item-box-three{
                width:25%;
                height:40px;
                text-align:center;
                font-size:14px;
                line-height:40px;
                float:left;
                text-align:left;
                box-sizing:border-box;
                padding-left:5px;
            }
        }
.item-three-two{
    display:flex;
    width:100%;
    border-bottom:1px solid #000;
    border-left:1px solid #000;
    border-right:1px solid #000;
    .item-box-one{
                width:25%;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:40px;
                font-weight:bold;
                float:left;
            }
            .item-box-two{
                width:25%;
                
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                float:left;
                text-align:left;
                padding-left:5px;
                word-wrap:break-word;

            }
}
.item-three{
            width:100%;
            border-bottom:1px solid #000;
            border-left:1px solid #000;
            border-right:1px solid #000;
            height:20px;
            .item-box-one{
                width:25%;
                height:20px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                font-weight:bold;
                float:left;
            }
            .item-box-two{
                width:25%;
                height:20px;
                border-right:1px solid #000;
                text-align:center;
                font-size:14px;
                line-height:20px;
                float:left;
                text-align:left;
                padding-left:5px;
                word-wrap:break-word;

            }
            .item-box-three{
                width:25%;
                height:20px;
                text-align:center;
                font-size:14px;
                line-height:20px;
                float:left;
                text-align:left;
                box-sizing:border-box;
                padding-left:5px;
            }
        }
//第二个表格样式
.item-box-four{
     width:100%;
     border:1px solid #000;
     height:22px;
     box-sizing:border-box;
     .item-four-one{
         width:22.5%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
         font-weight:bold;
         height:20px;
         line-height:20px;
         border-right:1px solid #000;
     }
     .item-four-two{
         width:10%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
         font-weight:bold;
         height:20px;
         line-height:20px;
         border-right:1px solid #000;
     }
     .item-box-twot{
                width:65%;
                height:20px;
                padding-left:5px;
                text-align:center;
                font-size:16px;
                line-height:20px;
                padding-left:5px;
                float:left;
            }
}
.item-box-five{
     width:100%;
     border-bottom:1px solid #000;
     border-left:1px solid #000;
     border-right:1px solid #000;
     display: flex;
     .item-four-one{
         width:22.5%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
         display: flex;
         justify-content: center;
         align-items: center;
         
         line-height:20px;
         border-right:1px solid #000;
     }
     .item-four-two{
         width:10%;
         box-sizing:border-box;
         float:left;
         font-size:14px;
         text-align:center;
          display: flex;
         justify-content: center;
         align-items: center;
     
         line-height:20px;
         border-right:1px solid #000;
     }
}


//第三个表格样式
.item-box-six{
    height:82px;
    width:100%;
    border:1px solid #000;
    .item-six-one{
        float:left;
        height:80px;
        display:flex;
        justify-content:center;
        align-items:center;
        width:17%;
        border-right:1px solid #000;
        box-sizing:border-box;
        .font-style{
              font-weight:bold;
        }
    span{
       word-wrap:break-word;
       width:100%;
       text-align:center;
       line-height:20px;
       vertical-align:top;
       padding-left:2px;
       padding-right:2px;
      
    }
    }
    .width-two{
        width:11%;
    }
}

//第四个表格样式
.item-box-seven{
    height:22px;
     width:100%;
    border:1px solid #000;
    .item-seven-box{
        width:20%;
         float:left;
        height:20px;
        font-size:14px;
        line-height:20px;
        text-align:center;
        border-right:1px solid #000;
        box-sizing:border-box;
         word-wrap:break-word;
    }
    .item-seven-boxt{
         width:33%;
         float:left;
        height:20px;
        font-size:14px;
        line-height:20px;
        text-align:center;
        border-right:1px solid #000;
        box-sizing:border-box;
         word-wrap:break-word;
    }
    .text-info{
        line-height:20px;
        font-size:14px;

    }
}

.item-box-nine{
    display: flex;
    width:100%;
    border:1px solid #000;
    .item-seven-box{
        width:20%;
        float:left;
        display: flex;
        font-size:14px;
        border-right:1px solid #000;
        box-sizing:border-box;
        justify-content: center;
        align-items: center;
         
         span{
             line-height:20px;
             text-align:center;
              word-wrap:break-word;
              display: inline-block;
              width: 100%;
         }
    }
    .item-seven-boxtt{
      width:33%;
        float:left;
        display: flex;
        font-size:14px;
        border-right:1px solid #000;
        box-sizing:border-box;
        justify-content: center;
        align-items: center;
       
         span{
             line-height:20px;
             text-align:center;
              word-wrap:break-word;
              display: inline-block;
              width: 100%;
         }
    }
    .item-seven-boxt{
         width:33%;
         float:left;
        font-size:14px;
        line-height:20px;
        text-align:center;
        border-right:1px solid #000;
        box-sizing:border-box;
         word-wrap:break-word;
         span{
             line-height:20px;
             text-align:center;
              word-wrap:break-word;
              display: inline-block;
              width: 100%;
         }
    }
    .text-info{
        line-height:20px;
        font-size:14px;

    }
}
</style>